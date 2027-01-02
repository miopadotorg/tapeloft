# Tapeloft

Version 2.1. See [CHANGELOG.md](CHANGELOG.md).

A multitrack music studio that runs in the browser: an original alternative to online studios such as BandLab. It is a static site with no build step. An optional small server shares it over your Wi-Fi.

## Run it

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000. Microphone recording needs `localhost` or HTTPS.

## Put it online

It is a folder of static files, so any static host with https works. With GitHub Pages: in the repository open **Settings > Pages**, choose **Deploy from a branch**, then `main` and `/ (root)`.

## Test it on your phone

Open the hosted address, then **Settings > Test microphone**. It records four seconds through the same path as a real take, shows the level and plays it back. Then record a take over a beat with headphones on, and use **Settings > Measure it for me** if it lands late. Automated tests only use a simulated microphone.

## Layouts

- **Desktop:** header, control row, timeline with a panel under it, a sound library on the right and a tab bar.
- **Phone (820px and narrower, or a short touch screen):** header, timeline with short track heads, panels and the library as full sheets, and a transport bar at the bottom. Held sideways, an open panel takes the whole space.

## What it does

- **Studio:** multitrack timeline with drum, sampler, instrument and audio tracks; move, trim, split, duplicate, merge and loop clips; volume, pan and filter automation
- **Instruments:** 171 recorded instruments, 88 synths (15 of them Indonesian) and 15 drum kits, an arpeggiator, a 16-pad sampler, a drum step grid with patterns A to H and swing, a piano roll with quantize and humanize, computer keyboard and MIDI
- **Recording:** microphone takes; with the loop on, every pass is kept and you pick the best bar from each
- **Audio tools:** gain, normalize, reverse, transpose, time stretch, fades and denoise
- **Autotune:** a switch on the voice page with Soft, Medium and Hard, in the song's key. It never changes the recording, can be heard in your headphones while you sing, and can find the key for you
- **Voice:** 17 AutoPitch styles (duets, choirs and effects), a note-by-note pitch editor (one voice at a time), voice changer, harmonizer (as new tracks), voice cleaner, audio to MIDI (single lines or chords) and a voice trainer
- **Mixing:** 14 effects including de-esser, noise gate and One Knob; 30 presets and your own; a preset maker that reads a short description; mixer and AutoMix
- **Mastering:** 11 presets, intensity, three-band EQ, reference matching and A/B
- **Ideas:** SongStarter and 24 ready-made beats in eight styles, loops, one-shots, a live looper, tuner and metronome
- **Splitter:** a song or the sound of a video into 2 to 9 parts (lead and backing vocals, kick, snare, cymbals, bass, guitar, piano, the rest), with mute, solo, speed, pitch, loop and download. It can also work by itself: one tap or every import goes straight to tracks, with the tempo, bars and key found, and if you like with every part written as notes
- **Video files:** MP4, MOV and WebM import as sound only; the picture is never loaded from an ordinary MP4 or MOV
- **Publish:** cover art, share, a video (of the cover art, or of your own footage from a file or the camera), and a release package (WAV, 3000 px cover, details) for a distributor
- Export to MP3, WAV or a project file. Import audio, MIDI and project files.
- **Keeping songs:** backups, a history of each song, and a bin for deleted ones
- **Offline:** installs as an app, and works without internet

### Keeping your songs safe

Songs are saved in the browser. Clearing the site's data deletes them, and a browser may do that by itself when space runs low (Safari after a week without a visit, unless Tapeloft is installed). So keep a copy outside it, under **Songs > Backup**:

- **Back up all songs** makes one zip with every song, its recordings (as WAV) and your effect presets. Opening it adds what is missing. A song that is different here comes in as a copy.
- **Choose a folder** (Chrome and Edge) writes each song that changed there, at most every ten minutes and when you leave the page. In a folder that Google Drive, Dropbox or OneDrive keeps online, that is a copy online too. The browser may ask again after a restart; Backup then shows **Resume**.
- Other browsers cannot write to a folder, so Tapeloft reminds you once a week when there is something new.

**Songs > History** has earlier versions of the open song: one when you open it and one every ten minutes of work. All of the last day are kept, then one a day, then one a week, 60 at most; ones you name stay. They are in the browser too and not in a backup.

### Offline

The hosted site stores itself on the device on the first visit (about 1 MB) and then opens without internet. Instruments stay once used; **Settings > Install and offline** gets all that ship with the app (30 MB) and the models of the fast splitter, beat finder and audio to MIDI (44 MB). Inviting people, the community and first-time downloads need internet.

- On iPhone and iPad an installed app keeps its own songs, apart from Safari's. Back up in Safari first, then open that file in the app.
- It needs https. The copy inside claude.ai, a copy on `localhost` and the Wi-Fi computer are not stored this way.
- **After changing any file, run `node tools/build-offline.mjs`.** It lists every file with its hash in `sw-files.js`. A file that does not match is refused, so without this people keep the version they have. `js/config.js` is the exception.

### Voice timing

Recordings arrive late, by an amount that differs per device and is large with Bluetooth. **Settings > Measure it for me** plays eight clicks, finds them in the recording and sets **Recording delay fix**. Measured through a sound server with Firefox, and through made-up rooms in Chromium and Firefox, takes then land within 1 ms of the beat. Real phones and Bluetooth headphones have not been measured.

### AI tools

These tools use trained models. They run in the browser on your own device; no audio or text is sent anywhere. A model that is downloaded is only fetched when you first choose it.

| Tool | Model | Download | Without it |
| --- | --- | --- | --- |
| Splitter, Fast | Spleeter, four parts | comes with the app (40 MB) | Rules: much more bleed |
| Splitter, Best | Hybrid Transformer Demucs | about 172 MB, plus runtime | Fast |
| Splitter with guitar and piano | the six-part Demucs | about 130 MB, plus runtime | not available |
| Beats, bars and tempo | Beat This! (small) | comes with the app (2 MB) | Rules |
| Key | a small table trained for Tapeloft | in the code | none |
| Audio to MIDI, chords | Basic Pitch | comes with the app | one note at a time |
| SongStarter | Magenta: melody over chords, and drums | about 20 MB | Musical rules |
| Describe a sound | Multilingual sentence model, chooses among 20 sounds | about 135 MB | Keywords (English and Indonesian) |

How well they do, measured on real recordings by others (none of them are in the app):

| Splitter, 12 songs from the test part of MUSDB18, 45 s each | Vocals | Drums | Bass | The rest |
| --- | --- | --- | --- | --- |
| Before 1.7 (rules) | 2.3 dB | 3.2 dB | 1.4 dB | 1.2 dB |
| Fast | 8.1 dB | 6.6 dB | 4.7 dB | 4.6 dB |
| Guitar and piano model (first 20 s) | 9.8 dB | 9.3 dB | 8.8 dB | 5.6 dB |

- These are medians of the signal-to-distortion ratio: higher is cleaner, and every 3 dB is half as much of the other parts.
- Fast split a song of 4½ minutes in 68 seconds on a 4-core computer without a graphics card. The guitar and piano model took about four times the length of the song there. The time on graphics cards and phones has not been measured.
- Fast needs up to 1 GB of memory on a phone, more for long songs. An old phone may close the page.
- Lead and backing vocals: on eight real singers with harmonies made from their own voice, the lead came out at 11.8 dB and the backing at 5.9 dB when it was mixed to the sides. Mixed in the middle, backing vocals stay with the lead.
- Tempo and beat, on 182 song clips in ten styles (GTZAN): the tempo was right on 84%, and on 98% counting double and half; the beat was in place on 85% and the first beat of the bar on 73%. For pop, disco and hip-hop the beat was in place on all of them, and the tempo right or double or half. Jazz, classical and blues are harder.
- Key, on 926 songs with known keys, each time tested on songs left out of the training: right on 64%. The version in the app then learned from all 926. It is only set by itself when the app is more than half sure (56% of songs, 78% of those right); otherwise it asks. The right key was among the first two on 79%.
- Written notes are a starting point: expect to correct some. Vocals are followed one voice at a time.
- The AI SongStarter writes the melody and drum groove. Chords and bass line still come from rules.
- Audio to MIDI's chord mode uses Basic Pitch, a small model that ships with the app, so there is nothing to download. It can add or miss notes, more so with drums or several instruments at once.
- The voice tools, AutoMix and mastering are signal processing, not AI.

### Autotune

Autotune is signal processing, not AI. It follows one voice at a time, so choirs, chords and whole songs do not tune well; split a song first and tune its vocals.

| 8 real singers, 20 s each | Median distance from the note, averaged | Within 15 cents |
| --- | --- | --- |
| As sung | 20.6 cents | 39% |
| Soft | 18.1 | 44% |
| Medium | 13.2 | 55% |
| Hard | 3.1 | 76% |

- Measured with [Praat](https://www.fon.hum.uva.nl/praat/), against the nearest of all twelve notes.
- The version you hear while you sing has to guess sooner, so it is rougher (13.4 cents on Hard). The take itself is recorded as sung, and tuned with the better one.
- Hear yourself with wired headphones. Bluetooth adds a delay that makes singing hard, and a speaker would feed back into the microphone.
- The wrong key makes any autotune sound wrong. **Find it for me** listens to the song, and asks when it is not sure.

### Recorded instruments and drums

63 instruments and all the drum machine kits ship with the app (`samples/`, about 31 MB; each is only loaded when used). 20 instruments and seven kits are rendered from the FluidR3 soundfont by `tools/build-samples.py`; 43 instruments and four kits are real recordings from the Versilian Community Sample Library, tuned and trimmed by `tools/build-more-samples.py`. The other 108 instruments download from GitHub, at lower quality, the first time they are used, and a synth stands in until they arrive. The kendang kit and the Indonesian instruments are synthesized.

These are free libraries with one recording for every third note or so, at one loudness. They do not match the large commercial libraries of studios such as BandLab.

### Playback

**Smooth** playback is the default: the song is rendered to audio first, then played as one recording, so a slow device cannot stutter. The first play after a change waits for that (a few seconds; longer for long songs on a phone), and a change made while playing is heard a moment later. **Settings > Playback > Live** makes every sound as it plays instead. Songs over 8 minutes always play live.

If playback still crackles, set **Audio buffer** to Large. Phones use it by default.

## Share with people on your Wi-Fi

1. Open the Tapeloft site on both devices, on the same Wi-Fi.
2. Press **Invite**. Everyone on the Wi-Fi with Tapeloft open is listed.
3. Tap someone. They press **Open**, and you both edit, record and chat in one song.

There is nothing to install and no account.

- **Keep Tapeloft open, with that song, on the device that shares.** Its browser keeps the shared copy. If it is closed or the phone locks, the others keep working, and their changes are sent when it is back.
- **It needs the internet to find people**, though not to share. A web page cannot search a network, so devices meet first. Each asks a STUN server for the internet address it comes from, turns that into the name and key of a room, and leaves an encrypted hello there. After that they connect directly, and only over local addresses.
- What others learn: the STUN servers (Google, Cloudflare) and meeting points (EMQX, HiveMQ, Mosquitto) see that your internet address uses this. Songs, names and chat never go through them. Someone who knows your internet address could work out the room and see that a device is there, but cannot connect from outside your network. Turn off **Show me to people on this Wi-Fi** and nothing is sent.
- The meeting points are free public services meant for testing, with no promise that they stay up. Three are used at once. To use your own, change `NEARBY_MEETING_POINTS` and `NEARBY_STUN` in `js/config.js`; an empty list turns this off.
- **If you do not see each other:** check that both are on the same Wi-Fi (not mobile data) and that no VPN is on. Guest, school and office Wi-Fi often keep devices apart; a phone hotspot works.
- Only people you tap can open the song. Others on the Wi-Fi can see your name and device type.
- The site must be opened over https. The copy inside claude.ai cannot share.

## Share from a computer on your Wi-Fi

This way needs no internet at all, the shared songs stay available while everyone else is away, and it has the community. One computer keeps everything, and the others connect to it.

No account and no Supabase is involved.

1. On a computer (not a phone), install [Node.js](https://nodejs.org) and download Tapeloft.
2. In the Tapeloft folder, run `node wifi/server.mjs`, or double-click `start-wifi.bat` (Windows) or `start-wifi.command` (Mac).
3. On that computer open the `http://localhost:8000/` address it prints. Press **Invite**, **Share this song**, and send the link.
4. Phones and other computers on the same Wi-Fi open the link. The first time, the browser warns about the certificate: choose **Advanced** or **Show details**, then continue.

- The certificate is made by your computer so that the microphone works on the other devices. The warning appears because no company has signed it.
- If other devices cannot connect, allow Node.js through the computer's firewall (on Windows, for private networks). Some guest, school and office Wi-Fi networks block devices from reaching each other.
- Sharing works while the server is running. Everything shared is kept in `wifi/data/` on that computer. Delete that folder to start over.
- **Anyone on the same Wi-Fi who has the address can use the community.** A shared song still needs its invite link. Do not run it on public Wi-Fi.
- If the computer's network address changes, the other devices see it as a new site: they get the warning again and need a new invite link.
- Songs you made at another address (a web host, or the copy inside claude.ai) are not there. Export a project file and import it.
- On a Wi-Fi without internet, downloading AI models and the instruments that do not ship with the app are unavailable.

## Collaboration

Several people can work on one song: invite links, live edits, who is online and on which track, chat, and shared recordings. It works on your Wi-Fi in the two ways above, or over the internet with a [Supabase](https://supabase.com) project.

### Set it up over the internet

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
- The server's rules keep a song, its chat and its recordings from everyone who is not a member.
- Sign-ins are tied to the browser and the address. Clearing site data loses that identity: you would need the link to rejoin, and an owner could no longer manage the song.
- With Supabase, anyone who finds your site can create anonymous users. For a public site, turn on CAPTCHA protection in Supabase (the app would need to send the CAPTCHA token) or keep an eye on usage.

## Community

With a Tapeloft computer on your Wi-Fi or the same Supabase project, **Tools > Community** adds profiles, a feed of published tracks with likes, comments, follows and remixes, direct messages, an opportunities board with submissions, and private cloud songs.

On the Wi-Fi computer it needs no setup, there are no email accounts, and reports are saved in `wifi/data/db.json`.

### Set it up over the internet

1. After the collaboration steps above, run `supabase/migrations/20261231000000_community.sql` once.
2. To open cloud songs on a second device, people add an email under **Profile > Account** and sign in with the emailed code. For that, edit the "Magic Link" email template to include `{{ .Token }}`, and set up your own SMTP server for more than a few emails.

### Before you open it to strangers on the internet

- Published tracks and covers are public to anyone who has their address.
- People can block each other and report posts. Reports land in the `reports` table; **nobody is notified**, so check it in the dashboard and remove posts there.
- An author can post 20 tracks a day. Comments and messages have no rate limit.
- Guests can post. To require an email first, tighten the policies in the migration.
- You are responsible for what people publish on your server, including copyright.

## Not included

Delivery to streaming services and royalty payments, paid plans, paid promotion, and curated industry opportunities. These need companies, contracts and money handling, not just code. The release package is what you hand to a distributor yourself.

## Credits

- Recorded instruments and drum kits: FluidR3 GM soundfont by Frank Wen. The files in `samples/` are under its MIT licence (see `samples/LICENSE.txt`); the instruments downloaded on demand come from [midi-js-soundfonts](https://github.com/gleitz/midi-js-soundfonts), [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/).
- More recorded instruments and kits: [Versilian Community Sample Library](https://github.com/sgossner/VCSL) by Versilian Studios, public domain (CC0).
- Fast splitter: [Spleeter](https://github.com/deezer/spleeter) by Deezer (MIT), converted by `tools/build-splitter.py`. Beats and bars: [Beat This!](https://github.com/CPJKU/beat_this) by the Institute of Computational Perception, JKU Linz (MIT), converted by `tools/build-beats.py`. See `js/ai/fast/LICENSE.txt`.
- Best splitter: [Demucs](https://github.com/facebookresearch/demucs) (MIT), with code from [demucs-web](https://github.com/timcsy/demucs-web) (MIT) in `js/ai/demucs/`; the six-part model exported by [StemSplitio](https://huggingface.co/StemSplitio/htdemucs-6s-onnx) (MIT); run by [ONNX Runtime](https://onnxruntime.ai) (MIT).
- Chords from audio: [Basic Pitch](https://github.com/spotify/basic-pitch-ts) and [TensorFlow.js](https://github.com/tensorflow/tfjs) (both Apache 2.0), in `js/ai/basic-pitch/`, rebuilt with `tools/build-basic-pitch.sh`.
- AI SongStarter: [Magenta](https://github.com/magenta/magenta-js) (Apache 2.0).
- Describe a sound: [Transformers.js](https://github.com/huggingface/transformers.js) with [paraphrase-multilingual-MiniLM-L12-v2](https://huggingface.co/sentence-transformers/paraphrase-multilingual-MiniLM-L12-v2) (Apache 2.0).

MP3 export uses [lamejs](https://github.com/zhuker/lamejs) (LGPL), which ships with the app in `js/vendor/`.

## Test

With Playwright and its Chromium installed:

```bash
node tests/smoke.mjs
```

```bash
node tests/features.mjs
```

`tests/ai.mjs` runs the downloaded AI tools with their real models. It downloads a few hundred megabytes.

```bash
node tests/ai.mjs
```

`tests/playback.mjs` measures the sound that reaches the speakers after recording a voice.

```bash
node tests/playback.mjs
```

`tests/keep.mjs` checks offline use and updates, backups, history, the bin and voice timing. With `songs`, `timing` or `offline` after it, it runs that part only. `REAL_SOUND=1` with `BROWSER=firefox` measures the timing through the computer's own output and microphone.

```bash
node tests/keep.mjs
```

`tests/media.mjs` imports the small videos in `tests/fixtures/` and splits songs by itself.

```bash
node tests/media.mjs
```

`tests/autotune.mjs` checks the tuning of takes and while singing, and the key finder.

```bash
node tests/autotune.mjs
```

`tests/sounds.mjs` plays every instrument and kit, and checks tuning, the arpeggiator, humanize, mastering and AutoPitch.

```bash
node tests/sounds.mjs
```

`tests/nearby.mjs` lets browsers on one pretend Wi-Fi find each other and share a song, with a meeting point and a STUN server that run in the test.

```bash
node tests/nearby.mjs
```

`tests/wifi.mjs` starts the Wi-Fi server and uses it from two addresses, with no setup.

```bash
node tests/wifi.mjs
```

`tests/collab.mjs` and `tests/community.mjs` run two browsers against a local Supabase (`supabase start`, with anonymous sign-ins on and the migrations applied). They need `SUPABASE_URL`, `SUPABASE_KEY` and `SUPABASE_LIB`, the path to `supabase.js` from the `@supabase/supabase-js` package.

Every test runs in Chromium unless told otherwise. Playwright's Firefox and WebKit (Safari's engine) work too, and `PAGE_SCRIPT` runs a script of your own in each page first, such as the protections a browser adds:

```bash
BROWSER=firefox node tests/smoke.mjs
```

```bash
BROWSER=webkit node tests/smoke.mjs
```

## License

Tapeloft is free software under the [GNU Affero General Public License](LICENSE), version 3 or (at your option) any later version (AGPL-3.0-or-later). If you change it and let people use your version over a network, you must offer them its source code.
