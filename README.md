# Tapeloft

A multitrack music studio that runs in the browser: an original alternative to online studios such as BandLab. It is a static site with no build step and no server code.

## Run it

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000. Microphone recording needs `localhost` or HTTPS.

## Layouts

- **Desktop:** header, control row, timeline with a panel under it, a sound library on the right and a tab bar.
- **Phone (820px and narrower):** header, timeline with icon-only track heads, panels and the library as full sheets, and a transport bar at the bottom.

## What it does

- **Studio:** multitrack timeline with drum, sampler, instrument and audio tracks; move, trim, split, duplicate, merge and loop clips; volume, pan and filter automation
- **Instruments:** 57 synthesized instruments and 11 drum kits, a 16-pad sampler, a drum step grid with patterns A to H and swing, a piano roll, computer keyboard and MIDI
- **Recording:** microphone takes; with the loop on, every pass is kept and you pick the best bar from each
- **Audio tools:** gain, normalize, reverse, transpose, time stretch, fades and denoise
- **Voice:** AutoPitch styles, voice changer, harmonizer (as new tracks), voice cleaner, audio to MIDI (one note at a time) and a voice trainer
- **Mixing:** 14 effects including de-esser, noise gate and One Knob; 30 presets and your own; a preset maker that reads a short description; mixer and AutoMix
- **Mastering:** 10 presets, intensity, three-band EQ, reference matching and A/B
- **Ideas:** SongStarter and 24 ready-made beats in eight styles, loops, one-shots, a live looper, tuner and metronome
- **Splitter:** vocals, drums, bass and the rest, with mute, solo, speed, pitch, loop and download
- **Publish:** cover art, share, a video of the cover and waveform, and a release package (WAV, 3000 px cover, details) for a distributor
- Export to MP3, WAV or a project file. Import audio, MIDI and project files.

Songs are saved in the browser. Clearing site data deletes them, so export a project file to keep a copy.

### What these tools are, and are not

Everything is signal processing and musical rules written for this app. There is no trained AI model and no recorded instrument library. So the splitter lets some sound bleed between stems, especially on dense commercial mixes, instruments sound synthetic, and the preset maker only knows the words in `js/presetmaker.js`. Voice effects work best on one clean voice.

Heavy jobs (splitting, stretching) run in the page. A few minutes of audio can take a while, more on a phone.

If playback crackles, open **Settings** and set **Audio buffer** to Large. Phones use it by default.

## Collaboration

With a [Supabase](https://supabase.com) project, several people can work on one song: invite links, live edits, who is online and on which track, chat, and shared recordings. Without one, everything else works as before.

### Set it up

1. Create a Supabase project.
2. In the SQL editor, run `supabase/migrations/20261230000000_collaboration.sql` once.
3. Under Authentication, turn on **Allow anonymous sign-ins**. People only type a name.
4. Put the project URL and the publishable (or anon) key in `js/config.js`. Never put a secret or `service_role` key there.
5. Host the folder on a static web host, open it, press **Invite**, then **Share this song** and send the link.

Invite links point at the address you opened the app from, so a link made on `localhost` only works on your own computer. The copy inside claude.ai cannot connect to Supabase.

### How it behaves

- Changes to different things merge, including two people adding notes to one pattern. If two change the same setting, or type in the lyrics at once, the later one wins.
- Undo takes back your own changes only.
- Playback, the loop region and the metronome are yours alone. This is not a way to play together in time.
- Edits made offline are sent when you reconnect.
- A recording over 50 MB is not shared.

### Who can get in

- Anyone with the invite link can join as an editor, and editors can change or delete anything in the song. The owner can replace the link, remove people or stop sharing.
- Database rules keep a song, its chat and its recordings from everyone who is not a member.
- Sign-ins are tied to the browser. Clearing site data loses that identity: you would need the link to rejoin, and an owner could no longer manage the song.
- Anyone who finds your site can create anonymous users. For a public site, turn on CAPTCHA protection in Supabase (the app would need to send the CAPTCHA token) or keep an eye on usage.

## Community

With the same Supabase project, **Tools > Community** adds profiles, a feed of published tracks with likes, comments, follows and remixes, direct messages, an opportunities board with submissions, and private cloud songs.

### Set it up

1. After the collaboration steps above, run `supabase/migrations/20261231000000_community.sql` once.
2. To open cloud songs on a second device, people add an email under **Profile > Account** and sign in with the emailed code. For that, edit the "Magic Link" email template to include `{{ .Token }}`, and set up your own SMTP server for more than a few emails.

### Before you open it to strangers

- Published tracks and covers are public to anyone who has their address.
- People can block each other and report posts. Reports land in the `reports` table; **nobody is notified**, so check it in the dashboard and remove posts there.
- An author can post 20 tracks a day. Comments and messages have no rate limit.
- Guests can post. To require an email first, tighten the policies in the migration.
- You are responsible for what people publish on your server, including copyright.

## Not included

Delivery to streaming services and royalty payments, paid plans, paid promotion, and curated industry opportunities. These need companies, contracts and money handling, not just code. The release package is what you hand to a distributor yourself.

MP3 export loads [lamejs](https://github.com/zhuker/lamejs) from cdnjs, so it needs a connection.

## Test

With Playwright and its Chromium installed:

```bash
node tests/smoke.mjs
```

```bash
node tests/features.mjs
```

`tests/collab.mjs` and `tests/community.mjs` run two browsers against a local Supabase (`supabase start`, with anonymous sign-ins on and the migrations applied). They need `SUPABASE_URL`, `SUPABASE_KEY` and `SUPABASE_LIB`, the path to `supabase.js` from the `@supabase/supabase-js` package.

## License

Tapeloft is free software under the [GNU Affero General Public License](LICENSE), version 3 or (at your option) any later version (AGPL-3.0-or-later). If you change it and let people use your version over a network, you must offer them its source code.
