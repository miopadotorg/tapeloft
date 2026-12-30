-- Tapeloft community: profiles, published tracks, likes, comments, follows, direct messages,
-- an opportunities board and private cloud songs. Run after the collaboration migration.

create table public.profiles (
  id uuid primary key references auth.users on delete cascade,
  name text not null check (char_length(name) between 1 and 40),
  bio text not null default '' check (char_length(bio) <= 300),
  created_at timestamptz not null default now()
);

create table public.posts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references public.profiles on delete cascade,
  title text not null check (char_length(title) between 1 and 80),
  genre text not null default '' check (char_length(genre) <= 30),
  caption text not null default '' check (char_length(caption) <= 500),
  lyrics text not null default '' check (char_length(lyrics) <= 5000),
  explicit boolean not null default false,
  audio_path text not null,
  cover_path text,
  -- The song's tracks, present only when the author allows remixes.
  project jsonb check (pg_column_size(project) <= 1000000),
  plays bigint not null default 0,
  created_at timestamptz not null default now(),
  -- A post can only point at its author's own files.
  check (audio_path like user_id::text || '/%'),
  check (cover_path is null or cover_path like user_id::text || '/%')
);
create index posts_recent on public.posts (created_at desc);

create table public.likes (
  post_id uuid not null references public.posts on delete cascade,
  user_id uuid not null default auth.uid() references public.profiles on delete cascade,
  primary key (post_id, user_id)
);

create table public.comments (
  id bigint generated always as identity primary key,
  post_id uuid not null references public.posts on delete cascade,
  user_id uuid not null default auth.uid() references public.profiles on delete cascade,
  body text not null check (char_length(body) between 1 and 500),
  created_at timestamptz not null default now()
);

create table public.follows (
  follower uuid not null default auth.uid() references public.profiles on delete cascade,
  followee uuid not null references public.profiles on delete cascade,
  primary key (follower, followee),
  check (follower <> followee)
);

create table public.blocks (
  blocker uuid not null default auth.uid() references public.profiles on delete cascade,
  blocked uuid not null references public.profiles on delete cascade,
  primary key (blocker, blocked)
);

create table public.reports (
  post_id uuid not null references public.posts on delete cascade,
  user_id uuid not null default auth.uid() references public.profiles on delete cascade,
  reason text not null default '' check (char_length(reason) <= 300),
  created_at timestamptz not null default now(),
  primary key (post_id, user_id)
);

create table public.direct_messages (
  id bigint generated always as identity primary key,
  sender uuid not null default auth.uid() references public.profiles on delete cascade,
  recipient uuid not null references public.profiles on delete cascade,
  body text not null check (char_length(body) between 1 and 1000),
  created_at timestamptz not null default now()
);
create index direct_messages_pair on public.direct_messages (recipient, sender, id desc);

create table public.opportunities (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references public.profiles on delete cascade,
  title text not null check (char_length(title) between 1 and 80),
  body text not null check (char_length(body) between 1 and 1000),
  deadline date,
  created_at timestamptz not null default now()
);

create table public.submissions (
  opportunity_id uuid not null references public.opportunities on delete cascade,
  post_id uuid not null references public.posts on delete cascade,
  user_id uuid not null default auth.uid() references public.profiles on delete cascade,
  note text not null default '' check (char_length(note) <= 500),
  created_at timestamptz not null default now(),
  primary key (opportunity_id, post_id)
);

create table public.cloud_songs (
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  id text not null check (char_length(id) <= 80),
  name text not null default '' check (char_length(name) <= 80),
  data jsonb not null check (pg_column_size(data) <= 4000000),
  updated_at timestamptz not null default now(),
  primary key (user_id, id)
);

alter table public.profiles enable row level security;
alter table public.posts enable row level security;
alter table public.likes enable row level security;
alter table public.comments enable row level security;
alter table public.follows enable row level security;
alter table public.blocks enable row level security;
alter table public.reports enable row level security;
alter table public.direct_messages enable row level security;
alter table public.opportunities enable row level security;
alter table public.submissions enable row level security;
alter table public.cloud_songs enable row level security;

revoke all on public.profiles, public.posts, public.likes, public.comments, public.follows, public.blocks,
  public.reports, public.direct_messages, public.opportunities, public.submissions, public.cloud_songs from anon, authenticated;
grant select on public.profiles, public.posts, public.likes, public.comments, public.follows, public.opportunities to authenticated;
grant insert (id, name, bio), update (name, bio) on public.profiles to authenticated;
-- The play count and dates are set by the database, never by the author.
grant insert (title, genre, caption, lyrics, explicit, audio_path, cover_path, project), delete on public.posts to authenticated;
grant insert (post_id), delete on public.likes to authenticated;
grant insert (post_id, body), delete on public.comments to authenticated;
grant insert (followee), delete on public.follows to authenticated;
grant select, insert (blocked), delete on public.blocks to authenticated;
grant insert (post_id, reason) on public.reports to authenticated;
grant select, insert (recipient, body) on public.direct_messages to authenticated;
grant insert (title, body, deadline), delete on public.opportunities to authenticated;
grant select, insert (opportunity_id, post_id, note), delete on public.submissions to authenticated;
grant select, insert (id, name, data, updated_at), update (id, name, data, updated_at), delete on public.cloud_songs to authenticated;

create policy "read profiles" on public.profiles for select to authenticated using (true);
create policy "make own profile" on public.profiles for insert to authenticated with check (id = (select auth.uid()));
create policy "edit own profile" on public.profiles for update to authenticated using (id = (select auth.uid())) with check (id = (select auth.uid()));
create policy "read posts" on public.posts for select to authenticated using (true);
create policy "publish" on public.posts for insert to authenticated with check (user_id = (select auth.uid()));
create policy "delete own post" on public.posts for delete to authenticated using (user_id = (select auth.uid()));
create policy "read likes" on public.likes for select to authenticated using (true);
create policy "like" on public.likes for insert to authenticated with check (user_id = (select auth.uid()));
create policy "unlike" on public.likes for delete to authenticated using (user_id = (select auth.uid()));
create policy "read comments" on public.comments for select to authenticated using (true);
create policy "comment" on public.comments for insert to authenticated with check (
  user_id = (select auth.uid())
  and not exists (select 1 from public.posts p join public.blocks b on b.blocker = p.user_id where p.id = post_id and b.blocked = (select auth.uid()))
);
create policy "remove comment" on public.comments for delete to authenticated using (
  user_id = (select auth.uid()) or exists (select 1 from public.posts p where p.id = post_id and p.user_id = (select auth.uid()))
);
create policy "read follows" on public.follows for select to authenticated using (true);
create policy "follow" on public.follows for insert to authenticated with check (follower = (select auth.uid()));
create policy "unfollow" on public.follows for delete to authenticated using (follower = (select auth.uid()));
create policy "own blocks" on public.blocks for all to authenticated using (blocker = (select auth.uid())) with check (blocker = (select auth.uid()));
create policy "report" on public.reports for insert to authenticated with check (user_id = (select auth.uid()));

-- Whether the person signed in has been blocked by `p_by`. Block lists stay private.
create function public.blocked_by(p_by uuid) returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.blocks where blocker = p_by and blocked = (select auth.uid()));
$$;
create policy "read own messages" on public.direct_messages for select to authenticated using ((select auth.uid()) in (sender, recipient));
create policy "send message" on public.direct_messages for insert to authenticated with check (
  sender = (select auth.uid()) and recipient <> sender and not public.blocked_by(recipient)
);
create policy "read opportunities" on public.opportunities for select to authenticated using (true);
create policy "post opportunity" on public.opportunities for insert to authenticated with check (user_id = (select auth.uid()));
create policy "remove opportunity" on public.opportunities for delete to authenticated using (user_id = (select auth.uid()));
create policy "see submissions" on public.submissions for select to authenticated using (
  user_id = (select auth.uid()) or exists (select 1 from public.opportunities o where o.id = opportunity_id and o.user_id = (select auth.uid()))
);
create policy "submit own track" on public.submissions for insert to authenticated with check (
  user_id = (select auth.uid()) and exists (select 1 from public.posts p where p.id = post_id and p.user_id = (select auth.uid()))
);
create policy "withdraw" on public.submissions for delete to authenticated using (user_id = (select auth.uid()));
create policy "own cloud songs" on public.cloud_songs for all to authenticated using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));

create function public.add_play(p_post uuid) returns void
language sql security definer set search_path = '' as $$
  update public.posts set plays = plays + 1 where id = p_post;
$$;

-- A simple ceiling against someone flooding the feed.
create function public.limit_posts() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  if (select count(*) from public.posts where user_id = new.user_id and created_at > now() - interval '1 day') >= 20 then
    raise exception 'That is 20 posts today. Try again tomorrow.' using errcode = '22023';
  end if;
  return new;
end $$;
create trigger limit_posts before insert on public.posts for each row execute function public.limit_posts();

revoke execute on function public.add_play(uuid), public.blocked_by(uuid) from public, anon;
grant execute on function public.add_play(uuid), public.blocked_by(uuid) to authenticated;

alter publication supabase_realtime add table public.direct_messages;

-- Published audio and covers are public to anyone with the address: posts/<user id>/<file>
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
  values ('posts', 'posts', true, 52428800, array['audio/mpeg', 'audio/wav', 'image/jpeg'])
  on conflict (id) do nothing;
create policy "add own post files" on storage.objects for insert to authenticated with check (
  bucket_id = 'posts' and (storage.foldername(name))[1] = (select auth.uid())::text
);
create policy "see own post files" on storage.objects for select to authenticated using (
  bucket_id = 'posts' and (storage.foldername(name))[1] = (select auth.uid())::text
);
create policy "remove own post files" on storage.objects for delete to authenticated using (
  bucket_id = 'posts' and (storage.foldername(name))[1] = (select auth.uid())::text
);

-- Recordings of cloud songs, private: cloud/<user id>/<audio id>.wav
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
  values ('cloud', 'cloud', false, 52428800, array['audio/wav'])
  on conflict (id) do nothing;
create policy "own cloud audio" on storage.objects for all to authenticated
  using (bucket_id = 'cloud' and (storage.foldername(name))[1] = (select auth.uid())::text)
  with check (bucket_id = 'cloud' and (storage.foldername(name))[1] = (select auth.uid())::text);
