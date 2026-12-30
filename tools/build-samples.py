#!/usr/bin/env python3
"""Rebuild samples/*.js: the recorded instruments that ship with the app.

They are every third semitone of the FluidR3 GM soundfont (by Frank Wen, CC BY 3.0), as rendered to
MP3 by https://github.com/gleitz/midi-js-soundfonts at the commit below.
"""
import json
import pathlib
import re
import urllib.request

SOURCE = 'https://raw.githubusercontent.com/gleitz/midi-js-soundfonts/044fab8e1456bfafc5776e86dfd6bb8697149aef/FluidR3_GM/'
# name: (lowest, highest) MIDI note to keep
INSTRUMENTS = {
    'acoustic_grand_piano': (24, 96), 'electric_piano_1': (36, 90), 'drawbar_organ': (36, 90),
    'acoustic_guitar_nylon': (39, 84), 'acoustic_guitar_steel': (39, 84), 'electric_guitar_clean': (39, 84),
    'distortion_guitar': (39, 84), 'acoustic_bass': (27, 60), 'electric_bass_finger': (27, 60),
    'violin': (54, 96), 'cello': (36, 75), 'string_ensemble_1': (36, 90), 'choir_aahs': (48, 81),
    'trumpet': (54, 84), 'alto_sax': (48, 81), 'flute': (60, 96), 'pan_flute': (60, 93),
    'vibraphone': (51, 90), 'marimba': (45, 96), 'steel_drums': (51, 87),
}
STEPS = {'C': 0, 'D': 2, 'E': 4, 'F': 5, 'G': 7, 'A': 9, 'B': 11}


def midi(note):
    match = re.fullmatch(r'([A-G])(b?)(-?\d)', note)
    return 12 * (int(match[3]) + 1) + STEPS[match[1]] - len(match[2])


def main():
    out = pathlib.Path(__file__).resolve().parent.parent / 'samples'
    for name, (low, high) in INSTRUMENTS.items():
        text = urllib.request.urlopen(f'{SOURCE}{name}-mp3.js').read().decode()
        notes = {midi(n): data for n, data in re.findall(r'"([A-G]b?-?\d)": "data:audio/mp3;base64,([^"]+)"', text)}
        kept = {m: notes[m] for m in sorted(notes) if low <= m <= high and m % 3 == 0}
        assert kept, name
        (out / f'{name}.js').write_text(
            f'// FluidR3 GM "{name}" by Frank Wen, CC BY 3.0. See LICENSE.txt. Built by tools/build-samples.py.\n'
            f'export default {json.dumps(kept, separators=(",", ":"))};\n')
        print(name, len(kept), (out / f"{name}.js").stat().st_size // 1024, 'KB')


if __name__ == '__main__':
    main()
