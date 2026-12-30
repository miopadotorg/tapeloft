-- Tapeloft collaboration: shared songs, their members, an ordered log of changes, chat and recordings.
-- Run this once in the Supabase SQL editor, or with `supabase db push`.

create table public.songs (
  id uuid primary key default gen_random_uuid(),
  owner uuid not null references auth.users on delete cascade,
  head bigint not null default 0,          -- number of the latest change
  snapshot jsonb not null,                 -- the song as it was after change `snapshot_seq`
  snapshot_seq bigint not null default 0,
  created_at timestamptz not null default now()
);

create table public.song_invites (
  song_id uuid primary key references public.songs on delete cascade,
  code text not null unique default replace(gen_random_uuid()::text, '-', '')
);

create table public.song_members (
  song_id uuid not null references public.songs on delete cascade,
  user_id uuid not null references auth.users on delete cascade,
  role text not null check (role in ('owner', 'editor')),
  name text not null check (char_length(name) between 1 and 40),
  joined_at timestamptz not null default now(),
  primary key (song_id, user_id)
);

create table public.song_ops (
  song_id uuid not null references public.songs on delete cascade,
  seq bigint not null,
  batch_id text not null,
  user_id uuid not null,
  ops jsonb not null,
  created_at timestamptz not null default now(),
  primary key (song_id, seq),
  unique (song_id, batch_id)
);

create table public.song_messages (
  id bigint generated always as identity primary key,
  song_id uuid not null references public.songs on delete cascade,
  user_id uuid not null default auth.uid(),
  name text not null default '',
  body text not null check (char_length(body) between 1 and 1000),
  created_at timestamptz not null default now()
);
create index song_messages_song on public.song_messages (song_id, id desc);

-- Membership checks run with the function owner's rights, so policies do not recurse.
create function public.is_song_member(p_song uuid) returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.song_members where song_id = p_song and user_id = (select auth.uid()));
$$;

create function public.is_song_owner(p_song uuid) returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.songs where id = p_song and owner = (select auth.uid()));
$$;

-- Text to uuid, or null, for ids taken from storage paths and channel names.
create function public.song_uuid(p_text text) returns uuid
language sql immutable set search_path = '' as $$
  select case when p_text ~ '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$' then p_text::uuid end;
$$;

alter table public.songs enable row level security;
alter table public.song_invites enable row level security;
alter table public.song_members enable row level security;
alter table public.song_ops enable row level security;
alter table public.song_messages enable row level security;

revoke all on public.songs, public.song_invites, public.song_members, public.song_ops, public.song_messages from anon, authenticated;
grant select, delete on public.songs to authenticated;
grant select on public.song_invites, public.song_ops to authenticated;
grant select, delete on public.song_members to authenticated;
grant select on public.song_messages to authenticated;
grant insert (song_id, body) on public.song_messages to authenticated;

create policy "members read songs" on public.songs for select to authenticated using (public.is_song_member(id) or owner = (select auth.uid()));
create policy "owner deletes song" on public.songs for delete to authenticated using (owner = (select auth.uid()));
create policy "members read invite" on public.song_invites for select to authenticated using (public.is_song_member(song_id));
create policy "members read members" on public.song_members for select to authenticated using (public.is_song_member(song_id));
create policy "leave or remove" on public.song_members for delete to authenticated using (
  (user_id = (select auth.uid()) and role <> 'owner') or (public.is_song_owner(song_id) and user_id <> (select auth.uid()))
);
create policy "members read changes" on public.song_ops for select to authenticated using (public.is_song_member(song_id));
create policy "members read chat" on public.song_messages for select to authenticated using (public.is_song_member(song_id));
create policy "members write chat" on public.song_messages for insert to authenticated with check (public.is_song_member(song_id));

-- A message always carries its real author and their member name.
create function public.sign_message() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  new.user_id := auth.uid();
  new.name := coalesce((select name from public.song_members where song_id = new.song_id and user_id = new.user_id), 'Someone');
  return new;
end $$;
create trigger sign_message before insert on public.song_messages for each row execute function public.sign_message();

create function public.create_song(p_snapshot jsonb, p_name text) returns table (song_id uuid, code text)
language plpgsql security definer set search_path = '' as $$
declare
  v_user uuid := auth.uid();
  v_song uuid;
begin
  if v_user is null then raise exception 'Sign in first' using errcode = '42501'; end if;
  if pg_column_size(p_snapshot) > 4000000 then raise exception 'This song is too large to share' using errcode = '22023'; end if;
  if (select count(*) from public.songs s where s.owner = v_user) >= 50 then
    raise exception 'You already share 50 songs. Stop sharing one first.' using errcode = '22023';
  end if;
  insert into public.songs (owner, snapshot) values (v_user, p_snapshot) returning id into v_song;
  insert into public.song_members (song_id, user_id, role, name) values (v_song, v_user, 'owner', p_name);
  return query insert into public.song_invites as i (song_id) values (v_song) returning i.song_id, i.code;
end $$;

create function public.join_song(p_code text, p_name text) returns uuid
language plpgsql security definer set search_path = '' as $$
declare
  v_user uuid := auth.uid();
  v_song uuid;
begin
  if v_user is null then raise exception 'Sign in first' using errcode = '42501'; end if;
  select i.song_id into v_song from public.song_invites i where i.code = p_code;
  if v_song is null then raise exception 'That invite link no longer works' using errcode = '22023'; end if;
  insert into public.song_members (song_id, user_id, role, name) values (v_song, v_user, 'editor', p_name)
    on conflict (song_id, user_id) do update set name = excluded.name;
  return v_song;
end $$;

-- Adds one change to a song and returns its number. The row lock puts everyone's changes in one order,
-- and a repeated batch id (a retry) is not added twice.
create function public.push_ops(p_song uuid, p_batch text, p_ops jsonb) returns bigint
language plpgsql security definer set search_path = '' as $$
declare
  v_seq bigint;
begin
  if not public.is_song_member(p_song) then raise exception 'You are not a member of this song' using errcode = '42501'; end if;
  if jsonb_typeof(p_ops) <> 'array' or pg_column_size(p_ops) > 800000 then
    raise exception 'That change is too large to share' using errcode = '22023';
  end if;
  perform 1 from public.songs where id = p_song for update;
  select seq into v_seq from public.song_ops where song_id = p_song and batch_id = p_batch;
  if v_seq is not null then return v_seq; end if;
  update public.songs set head = head + 1 where id = p_song returning head into v_seq;
  insert into public.song_ops (song_id, seq, batch_id, user_id, ops) values (p_song, v_seq, p_batch, auth.uid(), p_ops);
  return v_seq;
end $$;

-- A member stores the song as of change `p_seq`, so that people joining later replay less.
create function public.save_snapshot(p_song uuid, p_seq bigint, p_snapshot jsonb) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if not public.is_song_member(p_song) then raise exception 'You are not a member of this song' using errcode = '42501'; end if;
  if pg_column_size(p_snapshot) > 4000000 then return; end if;
  update public.songs set snapshot = p_snapshot, snapshot_seq = p_seq where id = p_song and p_seq > snapshot_seq and p_seq <= head;
end $$;

-- The owner can replace the invite link, so the old one stops working.
create function public.new_invite(p_song uuid) returns text
language plpgsql security definer set search_path = '' as $$
declare
  v_code text;
begin
  if not public.is_song_owner(p_song) then raise exception 'Only the owner can do that' using errcode = '42501'; end if;
  update public.song_invites set code = replace(gen_random_uuid()::text, '-', '') where song_id = p_song returning code into v_code;
  return v_code;
end $$;

revoke execute on function public.create_song(jsonb, text), public.join_song(text, text), public.push_ops(uuid, text, jsonb),
  public.save_snapshot(uuid, bigint, jsonb), public.new_invite(uuid), public.is_song_member(uuid), public.is_song_owner(uuid) from public, anon;
grant execute on function public.create_song(jsonb, text), public.join_song(text, text), public.push_ops(uuid, text, jsonb),
  public.save_snapshot(uuid, bigint, jsonb), public.new_invite(uuid), public.is_song_member(uuid), public.is_song_owner(uuid) to authenticated;

-- Live updates.
alter publication supabase_realtime add table public.song_ops, public.song_messages;

-- Who is online: a private channel per song, "song:<id>".
create policy "members see who is online" on realtime.messages for select to authenticated using (
  realtime.messages.extension = 'presence' and public.is_song_member(public.song_uuid(split_part((select realtime.topic()), ':', 2)))
);
create policy "members show they are online" on realtime.messages for insert to authenticated with check (
  realtime.messages.extension = 'presence' and public.is_song_member(public.song_uuid(split_part((select realtime.topic()), ':', 2)))
);

-- Recordings, stored as takes/<song id>/<audio id>.wav
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
  values ('takes', 'takes', false, 52428800, array['audio/wav'])
  on conflict (id) do nothing;

create policy "members read takes" on storage.objects for select to authenticated using (
  bucket_id = 'takes' and public.is_song_member(public.song_uuid((storage.foldername(name))[1]))
);
create policy "members add takes" on storage.objects for insert to authenticated with check (
  bucket_id = 'takes' and public.is_song_member(public.song_uuid((storage.foldername(name))[1]))
);
create policy "owner removes takes" on storage.objects for delete to authenticated using (
  bucket_id = 'takes' and public.is_song_owner(public.song_uuid((storage.foldername(name))[1]))
);
