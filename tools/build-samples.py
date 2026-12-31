#!/usr/bin/env python3
"""Rebuild samples/: the recorded instruments and drum kits that ship with the app.

They are rendered from the FluidR3 GM soundfont (by Frank Wen, MIT licence). It needs fluidsynth,
ffmpeg and the soundfont (on Ubuntu: apt install fluidsynth fluid-soundfont-gm ffmpeg).
"""
import array
import base64
import json
import pathlib
import subprocess
import tempfile
import wave

SOUNDFONT = '/usr/share/sounds/sf2/FluidR3_GM.sf2'
RATE = 44100
# name: (General MIDI program, lowest note, highest note, whether a held note keeps sounding)
INSTRUMENTS = {
    'acoustic_grand_piano': (0, 24, 96, False), 'electric_piano_1': (4, 36, 90, False),
    'drawbar_organ': (16, 36, 90, True), 'acoustic_guitar_nylon': (24, 39, 84, False),
    'acoustic_guitar_steel': (25, 39, 84, False), 'electric_guitar_clean': (27, 39, 84, False),
    'distortion_guitar': (30, 39, 84, False), 'acoustic_bass': (32, 27, 60, False),
    'electric_bass_finger': (33, 27, 60, False), 'violin': (40, 54, 96, True), 'cello': (42, 36, 75, True),
    'string_ensemble_1': (48, 36, 90, True), 'choir_aahs': (52, 48, 81, True), 'trumpet': (56, 54, 84, True),
    'alto_sax': (65, 48, 81, True), 'flute': (73, 60, 96, True), 'pan_flute': (75, 60, 93, True),
    'vibraphone': (11, 51, 90, False), 'marimba': (12, 45, 96, False), 'steel_drums': (114, 51, 87, False),
}
# name: General MIDI drum kit program
KITS = {'standard': 0, 'room': 8, 'power': 16, 'electronic': 24, 'tr808': 25, 'jazz': 32, 'brush': 40}
# One per lane of the drum machine: (drum note, seconds to keep)
LANES = [(36, 1.2), (38, 1.2), (39, 1.0), (42, 0.5), (46, 1.4), (45, 1.4), (50, 1.4), (82, 0.5), (49, 3.0)]


def varlen(n):
    out = [n & 0x7f]
    while n > 0x7f:
        n >>= 7
        out.insert(0, 0x80 | (n & 0x7f))
    return bytes(out)


def render(work, channel, program, notes, hold, slot):
    """Play `notes` one after another, `slot` seconds apart, and return the samples (stereo, 16 bit)."""
    second = 960  # ticks, at 120 beats a minute and 480 ticks a beat
    events = bytearray(b'\x00\xff\x51\x03\x07\xa1\x20' + bytes([0, 0xc0 | channel, program]))
    wait = 0
    for note in notes:
        events += varlen(wait) + bytes([0x90 | channel, note, 100])
        events += varlen(int(hold * second)) + bytes([0x80 | channel, note, 0])
        wait = int((slot - hold) * second)
    events += varlen(wait) + b'\xff\x2f\x00'
    midi = work / 'song.mid'
    midi.write_bytes(b'MThd\x00\x00\x00\x06\x00\x00\x00\x01\x01\xe0MTrk' + len(events).to_bytes(4, 'big') + events)
    out = work / 'song.wav'
    subprocess.run(['fluidsynth', '-ni', '-q', '-R', '0', '-C', '0', '-g', '0.5', '-r', str(RATE), '-F', out, SOUNDFONT, midi], check=True, stdout=subprocess.DEVNULL)
    with wave.open(str(out)) as f:
        return array.array('h', f.readframes(f.getnframes()))


def encode(work, data, start, seconds, quality):
    """One note as MP3, with the silence after it cut off and the very end faded."""
    part = data[int(start * RATE) * 2:int((start + seconds) * RATE) * 2]
    last = len(part) - 2
    while last > RATE and abs(part[last]) < 40 and abs(part[last + 1]) < 40:
        last -= 2
    part = part[:last + 2]
    fade = min(len(part) // 2, int(0.12 * RATE))
    for i in range(fade):
        at = len(part) - 2 * fade + 2 * i
        gain = 1 - i / fade
        part[at] = int(part[at] * gain)
        part[at + 1] = int(part[at + 1] * gain)
    source, target = work / 'note.wav', work / 'note.mp3'
    with wave.open(str(source), 'wb') as f:
        f.setnchannels(2)
        f.setsampwidth(2)
        f.setframerate(RATE)
        f.writeframes(part.tobytes())
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', source, '-c:a', 'libmp3lame', '-q:a', str(quality), target], check=True)
    return base64.b64encode(target.read_bytes()).decode()


def write(path, title, notes):
    path.write_text(
        f'// {title}, from the FluidR3 GM soundfont by Frank Wen, MIT licence. See LICENSE.txt. Built by tools/build-samples.py.\n'
        f'export default {json.dumps(notes, separators=(",", ":"))};\n')
    print(path.name, len(notes), path.stat().st_size // 1024, 'KB')


def main():
    out = pathlib.Path(__file__).resolve().parent.parent / 'samples'
    (out / 'kits').mkdir(exist_ok=True)
    with tempfile.TemporaryDirectory() as name:
        work = pathlib.Path(name)
        for instrument, (program, low, high, held) in INSTRUMENTS.items():
            keys = [m for m in range(low, high + 1) if m % 3 == 0]
            # A held note is looped by the app after 2.8 seconds; the others ring out.
            hold, seconds, slot = (3.4, 3.1, 5.0) if held else (4.4, 4.4, 7.0)
            data = render(work, 0, program, keys, hold, slot)
            write(out / f'{instrument}.js', f'"{instrument}"', {m: encode(work, data, i * slot, seconds, 6) for i, m in enumerate(keys)})
        for kit, program in KITS.items():
            data = render(work, 9, program, [note for note, _ in LANES], 0.3, 5.0)
            write(out / 'kits' / f'{kit}.js', f'The {kit} drum kit', {lane: encode(work, data, lane * 5.0, seconds, 3) for lane, (_, seconds) in enumerate(LANES)})
    (out / 'LICENSE.txt').write_text(
        'The files that name the Versilian Community Sample Library in their first line are in the public domain\n'
        '(CC0 1.0): https://github.com/sgossner/VCSL\n\n'
        'All the others in this folder are rendered from the FluidR3 GM soundfont.\n\n'
        'Copyright (c) 2000-2002, 2008 Frank Wen\n\n'
        'Permission is hereby granted, free of charge, to any person obtaining a copy of this software and\n'
        'associated documentation files (the "Software"), to deal in the Software without restriction, including\n'
        'without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell\n'
        'copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the\n'
        'following conditions:\n\n'
        'The above copyright notice and this permission notice shall be included in all copies or substantial\n'
        'portions of the Software.\n\n'
        'THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT\n'
        'LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO\n'
        'EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER\n'
        'IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR\n'
        'THE USE OR OTHER DEALINGS IN THE SOFTWARE.\n')


if __name__ == '__main__':
    main()
