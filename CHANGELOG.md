# Changelog

## 1.4.1

- Fixed: after Undo or deleting a clip during smooth playback, the removed audio kept playing until the song was rendered again. It now stops at once.

## 1.4

- Share over your own Wi-Fi: run `node wifi/server.mjs` on a computer and everyone on the network can collaborate and use the community, with no accounts, no Supabase and no internet service
- The app no longer waits for the MP3 library before it starts, so it opens promptly on a Wi-Fi without internet

## 1.3

- No end to the song: the timeline grows as you scroll or play, and playback carries on until you stop it
- Better sound: recorded drum kits, instruments re-recorded in stereo at higher quality, and recorded instruments as the everyday sounds in the demo, loops and new tracks

## 1.2

- Pitch editor: see each sung note, drag it to another pitch, move it by cents, snap to the key or even out its wobble
- Audio to MIDI hears chords, using Basic Pitch (ships with the app)
- Video: use your own footage from a file or the camera, with the song under it; square, tall or wide

## 1.1.1

- Smooth playback, on by default: the song is rendered first and played as one recording, so a slow device cannot stutter. **Settings > Playback** switches back to live.
- Long songs render several times faster, which also speeds up export

## 1.1

- 128 recorded instruments (FluidR3 GM), 20 of them bundled
- AI stem splitter (Demucs) next to the quick split
- AI melody and drums in SongStarter (Magenta)
- Describe a sound by meaning, with a multilingual language model
- Microphone test, and an About screen with version and credits
- AutoMix knows the recorded instrument families

## 0.7

First version in this repository.
