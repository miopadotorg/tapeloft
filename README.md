# Tapeloft

Version 1.3. See [CHANGELOG.md](CHANGELOG.md).

A multitrack music studio that runs in the browser: an original alternative to online studios such as BandLab. It is a static site with no build step and no server code.

## Run it

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000. Microphone recording needs `localhost` or HTTPS.

## Put it online

It is a folder of static files, so any static host with https works. With GitHub Pages: in the repository open **Settings > Pages**, choose **Deploy from a branch**, then `main` and `/ (root)`.

## Test it on your phone

Open the hosted address, then **Settings > Test microphone**. It records four seconds through the same path as a real take, shows the level and plays it back. Then record a take over a beat with headphones on, and adjust **Recording delay fix** if it lands late. Automated tests only use a simulated microphone.

## Layouts

- **Desktop:** header, control row, timeline with a panel under it, a sound library on the right and a tab bar.
- **Phone (820px and narrower):** header, timeline with icon-only track heads, panels and the library as full sheets, and a transport bar at the bottom.

## What it does

- **Studio:** multitrack timeline with drum, sampler, instrument and audio tracks; move, trim, split, duplicate, merge and loop clips; volume, pan and filter automation
- **Instruments:** 128 recorded instruments (General MIDI), 57 synths and 11 drum kits, a 16-pad sampler, a drum step grid with patterns A to H and swing, a piano roll, computer keyboard and MIDI
- **Recording:** microphone takes; with the loop on, every pass is kept and you pick the best bar from each
- **Audio tools:** gain, normalize, reverse, transpose, time stretch, fades and denoise
- **Voice:** AutoPitch styles, a note-by-note pitch editor (one voice at a time), voice changer, harmonizer (as new tracks), voice cleaner, audio to MIDI (single lines or chords) and a voice trainer
- **Mixing:** 14 effects including de-esser, noise gate and One Knob; 30 presets and your own; a preset maker that reads a short description; mixer and AutoMix
- **Mastering:** 10 presets, intensity, three-band EQ, reference matching and A/B
- **Ideas:** SongStarter and 24 ready-made beats in eight styles, loops, one-shots, a live looper, tuner and metronome
- **Splitter:** vocals, drums, bass and the rest, by AI model or a quick split, with mute, solo, speed, pitch, loop and download
- **Publish:** cover art, share, a video (of the cover art, or of your own footage from a file or the camera), and a release package (WAV, 3000 px cover, details) for a distributor
- Export to MP3, WAV or a project file. Import audio, MIDI and project files.

Songs are saved in the browser. Clearing site data deletes them, so export a project file to keep a copy.

### AI tools

Three tools can use trained models. They run in the browser on your own device; no audio or text is sent anywhere. Each downloads only when you first choose it.

| Tool | Model | Download | Without it |
| --- | --- | --- | --- |
| Splitter | Hybrid Transformer Demucs | about 172 MB, plus runtime | Quick split: seconds, but much more bleed |
| SongStarter | Magenta: melody over chords, and drums | about 20 MB | Musical rules |
| Describe a sound | Multilingual sentence model, chooses among 20 sounds | about 135 MB | Keywords (English and Indonesian) |

- The splitter is slow without a graphics card. In testing, on a 4-core computer, it took about four times the length of the song. A phone is slower still and may run out of memory.
- In testing with parts whose true sound was known, the AI splitter left 10 to 18 dB less bleed than the quick split. That was on synthesized parts and one spoken voice, not on commercial songs.
- The AI SongStarter writes the melody and drum groove. Chords and bass line still come from rules.
- Audio to MIDI's chord mode uses Basic Pitch, a small model that ships with the app, so there is nothing to download. It can add or miss notes, more so with drums or several instruments at once.
- The voice tools, AutoMix and mastering are signal processing, not AI.

### Recorded instruments and drums

20 common instruments and all the drum machine kits ship with the app (`samples/`, about 11 MB), rendered from the FluidR3 soundfont by `tools/build-samples.py`. The other 108 instruments download from GitHub, at lower quality, the first time they are used, and a synth stands in until they arrive. The kendang kit is synthesized.

This is a free general-purpose soundfont. It does not match the large commercial libraries of studios such as BandLab.

### Playback

**Smooth** playback is the default: the song is rendered to audio first, then played as one recording, so a slow device cannot stutter. The first play after a change waits for that (a few seconds; longer for long songs on a phone), and a change made while playing is heard a moment later. **Settings > Playback > Live** makes every sound as it plays instead. Songs over 8 minutes always play live.

If playback still crackles, set **Audio buffer** to Large. Phones use it by default.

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

## Credits

- Recorded instruments and drum kits: FluidR3 GM soundfont by Frank Wen. The files in `samples/` are under its MIT licence (see `samples/LICENSE.txt`); the instruments downloaded on demand come from [midi-js-soundfonts](https://github.com/gleitz/midi-js-soundfonts), [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/).
- AI splitter: [Demucs](https://github.com/facebookresearch/demucs) (MIT), with code from [demucs-web](https://github.com/timcsy/demucs-web) (MIT) in `js/ai/demucs/`, run by [ONNX Runtime](https://onnxruntime.ai) (MIT).
- Chords from audio: [Basic Pitch](https://github.com/spotify/basic-pitch-ts) and [TensorFlow.js](https://github.com/tensorflow/tfjs) (both Apache 2.0), in `js/ai/basic-pitch/`, rebuilt with `tools/build-basic-pitch.sh`.
- AI SongStarter: [Magenta](https://github.com/magenta/magenta-js) (Apache 2.0).
- Describe a sound: [Transformers.js](https://github.com/huggingface/transformers.js) with [paraphrase-multilingual-MiniLM-L12-v2](https://huggingface.co/sentence-transformers/paraphrase-multilingual-MiniLM-L12-v2) (Apache 2.0).

MP3 export loads [lamejs](https://github.com/zhuker/lamejs) from cdnjs, so it needs a connection.

## Test

With Playwright and its Chromium installed:

```bash
node tests/smoke.mjs
```

```bash
node tests/features.mjs
```

`tests/ai.mjs` runs the three AI tools with their real models. It downloads a few hundred megabytes.

```bash
node tests/ai.mjs
```

`tests/collab.mjs` and `tests/community.mjs` run two browsers against a local Supabase (`supabase start`, with anonymous sign-ins on and the migrations applied). They need `SUPABASE_URL`, `SUPABASE_KEY` and `SUPABASE_LIB`, the path to `supabase.js` from the `@supabase/supabase-js` package.

## License

Tapeloft is free software under the [GNU Affero General Public License](LICENSE), version 3 or (at your option) any later version (AGPL-3.0-or-later). If you change it and let people use your version over a network, you must offer them its source code.
