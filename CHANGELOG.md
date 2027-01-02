# Changelog

## 2.1

- **Works offline.** After the first visit the Tapeloft site opens and works without internet: recording, mixing and export, with the instruments you have used. **Settings > Install and offline** installs it as an app, and gets all instruments and the splitter for offline use
- **Updates when you say so.** A new version is fetched in the background, checked, and used when you press **Use it now**
- **Backup.** One file holds every song, recording and effect preset. Opening it never replaces a song you have. In Chrome and Edge, choose a folder and every song is written there as you work; elsewhere you are reminded once a week
- **History.** Tapeloft keeps earlier versions of each song by itself. Go back to one (Undo takes you back), open it as a copy, or name one to keep it
- **Deleted songs** can be put back for 30 days
- **Voice timing.** Eight clicks measure how late this device records, and your voice lands on the beat from then on. Each microphone and pair of headphones is remembered
- MP3 export no longer needs internet

Fixed on the way:

- Takes landed 12 ms behind the beat on every device, from the delay of the song's own mastering
- In Firefox, the song could start while the microphone was still being switched on, and the first seconds were recorded unevenly
- A project file keeps what a pitch-edited voice was made from, so its notes can still be edited
- Recordings are no longer kept in memory twice

## 2.0

- **New look**, closer to the studios people come from: a rounder typeface (Lexend), blue-black panels, clips in full colour, sliders in the colour of their track, mute and solo at the edge of each track, and a ruler with beats and a red loop
- Effects have white knobs. Reverb, Chorus, Phaser, Widener and One Knob have a line to drag up and down, and Overdrive and Tremolo are painted like stomp boxes
- The sound library is a one-line list with instrument, tempo and key
- Zoom and snap are at the end of the ruler, and stay on smaller windows
- The typeface ships with the app, so nothing is asked from Google Fonts
- **Tested in Firefox, in Safari's engine, and with DuckDuckGo's page protections**, as well as in Chromium

Fixed on the way:

- Recorded drums and instruments no longer come in 25 ms late where the browser keeps the padding of an MP3, as Safari's engine does. Imported MP3s line up too
- In Firefox, sound taken from a phone video started 23 ms early
- When the sound takes a few seconds to start, as it can in Firefox, the app waits instead of stopping
- In Firefox, drums were softer than in other browsers
- In Firefox, a muted microphone is now reported as silent, instead of "Nothing was recorded"
- Trying many recorded instruments quickly takes far less memory
- A video is only called ready when it has a picture, and its title is no longer drawn twice

## 1.9

- **See who is on your Wi-Fi.** Open the Tapeloft site on two devices on the same Wi-Fi and they show up under **Invite**. Tap a name, they press **Open**, and you edit, record and chat in one song. Nothing to install, no link to send
- The song goes straight from device to device. The one who shares keeps the shared copy, and sharing goes on after a reload
- A green number on **Invite** shows how many people are near. You can change your name or hide yourself there
- The Wi-Fi computer (`wifi/server.mjs`) has the same list, with no internet needed
- Fixed: joining a song again after leaving it no longer replaces the copy you kept

## 1.8.2

- Autotune says **Tuning your voice…** with a percentage while a long recording is being tuned, instead of playing it untuned without a word
- Fixed: on phones, the **+** in Sounds > Loops was out of place, and names were cut off with room to spare
- Fixed: at 320 px wide, the page was 2 px too wide with a voice track's panel open

## 1.8.1

- Fixed: adding a loop to a new song left the empty **Pattern** box under it. The same went for the looper, paste, duplicate, and dragging a clip over an empty pattern
- Fixed: the looper's **Add to song** made a second Drums track next to an empty one

## 1.8

- **Autotune**: a switch on the voice page, with Soft, Medium and Hard. It tunes to the song's key, works before or after you record, and never changes the recording, so you can turn it off or change it at any time
- **Hear it while I sing** plays your tuned voice in your headphones during recording
- **Find it for me** works out the song's key, and asks when it is not sure
- **Tune > Autotune** has Strength and Slide time. The older AutoPitch is still there for duets, choirs and effects

## 1.7.1

Fixed:

- **Make a beat** on a new song added a second Drums track instead of using the empty one
- **Humanize** moved notes further off with every press, until some hits no longer showed in the drum grid. Each press now gives another variation around the original, and every hit that plays shows in its nearest step
- **Humanize** switched off most of the swing for the notes it moved. Humanized notes now swing like the others
- **Write one for me** wrote four-beat bars in every song. It now writes four whole bars in 2/4 to 7/4

## 1.7

Splitter:

- **Fast** is now a trained model that comes with the app. It works offline, on phones and in the copy inside claude.ai, and leaves far less of the parts in each other. The old way is only used where the model cannot run
- **+ Guitar, piano** and **Everything** (9 parts) with a second downloaded model
- Bars line up, not just beats: a trained model finds the first beat of the bar, and 3/4 songs. It says so when a song's tempo moves
- Finds the key. When it is not sure it asks, with the two likeliest as buttons
- **Also write the notes** turns every part into an instrument or drum track you can edit

New:

- 43 more recorded instruments: grand and upright pianos, harps, harpsichords, pipe organs, recorders, harmonicas, saxophones, kalimbas and mbiras, balafon, đàn tranh, bells
- 31 more synths, 15 of them Indonesian: saron, peking, demung, gendèr, slenthem, gangsa, bonang, kenong, gong ageng, angklung, kolintang, jegog, sasando, kacapi, rebab
- 4 more drum kits: cajon and hands, Latin percussion, darbuka, orchestra. Their pads show what they really are
- **Arpeggiator** with seven patterns, speed, octaves, note length and swing, for playing and for clips
- **Humanize** in the piano roll and drum grid
- 9 more AutoPitch styles, and a **Spatial** mastering preset that widens the stereo

Fixed:

- Every recorded instrument you tried stayed in memory until the page was closed
- Drum hits recorded slightly off the grid did not show in the drum grid

## 1.6

- MP4, MOV and WebM videos import as sound only, everywhere a sound can be chosen
- **Split a song** in New track, and **Split into parts** on a clip, put the parts of a song on tracks by themselves and find its tempo. **Split every song I import** does so for each import
- Splitter: 2, 4 or 7 parts, with lead and backing vocals, kick, snare and cymbals. Parts the song does not have are left out, and silent stretches can be cut
- The quick split is the first choice on phones, and can take over while the AI model is working
- Tempos can have one decimal

## 1.5

- Three buttons at the top of the main screen: **Record voice**, **Play instrument**, **Make a beat**
- Instrument and drum panels say what to do, have their own Record button, and **Write one for me** writes a beat, chords, bass line or melody
- The red button asks what you want to record when the keys or pads are not on screen
- Fixed small screens: mixer and sound library names, the note editor held sideways, bigger switches and Fx buttons, the add button no longer covering the drop box
- Coming from BandLab: **Songs > Coming from BandLab?** makes a new song from the tracks you downloaded, one track per file, with the tempo you give
- Fixed: silent playback. A quiet microphone is turned up, a song that has played to its end goes back to the start, sound starts afresh after the microphone was used (Safari), and an older version of the song is never played in place of the new one
- Pressing play when nothing can be heard says why: muted, solo, empty loop, nothing after the playhead
- The voice page shows the microphone level while recording, warns when it hears nothing, and has **Hear it** and **Record again**
- New voice tracks start with the Clean vocal effects
- Fixed: voice recordings go on a **Vocals** track. They used to go on one called Audio, or on top of a beat you had imported
- Fixed: importing several audio files at once stacked them all on one track

## 1.4.2

Phone:

- Held sideways, an open panel now takes the whole space, with slimmer bars; this includes wide phones, which used to get the desktop layout
- Track names on the timeline, names under the header icons, larger switches and buttons
- The note editor's toolbar wraps, the settings choices fit, and the octave is spelled out

Fixed:

- Normalize measured the whole recording instead of the trimmed part
- A new song made while a 3/4 song was open started with a 3-beat clip
- The looper dropped notes outside 4/4
- Deleting a song left its recordings in browser storage
- The piano roll could not show notes outside C1 to C7, and did not shade notes outside the song key
- The tempo box could show a tempo the song was not using
- MIDI files without a tempo were reported as "0 bpm"
- The two swing sliders had different ranges
- Splitting or trimming could leave a fade longer than its clip
- Snap "Bar" went blank after changing the beats per bar
- Reverse kept the old takes, which could bring the unreversed audio back
- The Play button could show the wrong state, and a pending Play could start underneath another screen
- A pad recording kept the microphone open after leaving the pads
- Enter did not save an effects preset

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
