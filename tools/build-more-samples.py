#!/usr/bin/env python3
"""Rebuild the recorded instruments and kits that come from the Versilian Community Sample Library.

VCSL (https://github.com/sgossner/VCSL) is in the public domain (CC0). Usage:
    git clone --depth 1 --filter=blob:none --no-checkout https://github.com/sgossner/VCSL
    build-more-samples.py VCSL [name ...]
It needs git, ffmpeg, numpy and soundfile. Only the recordings used are fetched.
"""
import base64
import json
import pathlib
import re
import subprocess
import sys
import tempfile

import numpy as np
import soundfile

RATE = 44100
AERO, CHORD, IDIO, MEMB = 'Aerophones/', 'Chordophones/', 'Idiophones/Struck Idiophones/', 'Membranophones/Struck Membranophones/'
EDGE, FREE, REED, ZITHER = AERO + 'Edge-blown Aerophones/', AERO + 'Free Aerophones/', AERO + 'Reed Aerophones/', CHORD + 'Zithers/'
PLUCKED = 'Idiophones/Plucked Idiophones/'
# name: (folder, which files, held, stereo, seconds)
INSTRUMENTS = {
    'concert_grand': (ZITHER + 'Grand Piano, Steinway B/Sus', '_vl3_', False, True, 4.4),
    'studio_grand': (ZITHER + 'Grand Piano, Kawai/Sustains', '_v3_', False, True, 4.4),
    'knight_upright': (ZITHER + 'Upright Piano, Knight/Sustains', '_vl2_', False, True, 4.0),
    'old_upright': (ZITHER + 'Upright Piano, Yamaha/Sustains', '_vl2_', False, True, 4.0),
    'fm_piano': ('Electrophones/TX81Z/FM Piano', '_vl2', False, False, 3.6),
    'fm_clavinet': ('Electrophones/TX81Z/Clavisynth', '_vl2', False, False, 3.0),
    'french_harpsichord': (ZITHER + 'Harpsichord, French/Sustains', '_rr1_', False, True, 3.4),
    'flemish_harpsichord': (ZITHER + 'Harpsichord, Flemish/Sustains/Low', '_rr1', False, True, 3.4),
    'lute_harpsichord': (ZITHER + 'Harpsichord, English/Sustains/Lute', '_rr1', False, True, 2.6),
    'pipe_organ': (EDGE + 'Pipe Organ/Loud', '', True, True, 3.2),
    'soft_pipe_organ': (EDGE + 'Pipe Organ/Quiet', '', True, True, 3.2),
    'renaissance_organ': (EDGE + 'Renaissance Organ/Full', '_rr1', True, True, 3.2),
    'concert_harp': (CHORD + 'Composite Chordophones/Concert Harp', '_mf', False, True, 4.0),
    'folk_harp': (CHORD + 'Composite Chordophones/Folk Harp', '_v2_', False, True, 4.0),
    'strumstick': (CHORD + 'Composite Chordophones/Strumstick/Finger', '_vl2_', False, False, 3.0),
    'dan_tranh': (ZITHER + 'Dan Tranh/Normal', '_f_', False, False, 3.6),
    'dan_tranh_tremolo': (ZITHER + 'Dan Tranh/Tremolo', '', False, False, 4.0),
    'plucked_psaltery': (ZITHER + 'Psaltery, Bowed and Plucked/Pluck', '', False, False, 3.4),
    'bowed_psaltery': (ZITHER + 'Psaltery, Bowed and Plucked/LongBow', '', True, False, 3.2),
    'soprano_recorder': (EDGE + 'Baroque Soprano Recorder/Sustain', '', True, False, 3.2),
    'alto_recorder': (EDGE + 'Baroque Alto Recorder/SusVib', '', True, False, 3.2),
    'tenor_recorder': (EDGE + 'Baroque Tenor Recorder/SusVib', '', True, False, 3.2),
    'bass_recorder': (EDGE + 'Baroque Bass Recorder/SusVib', '', True, False, 3.2),
    'clay_ocarina': (EDGE + 'Ocarina, Typical/Sustains/SusVib', '', True, False, 3.2),
    'blues_harmonica': (FREE + 'Harmonica-Hohner-Special20-F/Sustains/HandVib', '', True, False, 3.2),
    'chromatic_harmonica': (FREE + 'Harmonica-Hohner-Super64/Sustains/Vib', '', True, False, 3.2),
    'saxello': (REED + 'Saxello/Non-Vibrato', '_vl2_', True, False, 3.2),
    'jazz_tenor_sax': (REED + 'Tenor Saxophone/Vibrato', '', True, False, 3.2),
    'kenyan_kalimba': (PLUCKED + 'Kalimba, Kenya', '', False, False, 3.0),
    'tanzanian_kalimba': (PLUCKED + 'Kalimba, Tanzania', '', False, False, 3.0),
    'mbira': (PLUCKED + 'Mbira dzaVadzimu Nyamaropa, Zimbabwe, Low B', '', False, False, 3.2),
    'deep_mbira': (PLUCKED + 'Mbira Mavembe (Gandanga), Zimbabwe, Low G', '', False, False, 3.2),
    'nyunga_nyunga': (PLUCKED + 'Nyunga Nyunga, Mozambique, Low F', '', False, False, 3.0),
    'balafon': (IDIO + 'Balafon/Traditional Mallet', '_vl2_', False, False, 2.0),
    'soft_balafon': (IDIO + 'Balafon/Soft Mallet', '_vl2_', False, False, 2.0),
    'concert_marimba': (IDIO + 'Marimba', '_med_', False, True, 2.6),
    'soft_vibraphone': (IDIO + 'Vibraphone/Soft Mallets', '_v2_', False, True, 4.4),
    'bowed_vibraphone': (IDIO + 'Vibraphone/Bowed', '', False, True, 4.4),
    'concert_xylophone': (IDIO + 'Xylophone/Hard Mallets', '_ff_', False, False, 1.6),
    'orchestra_bells': (IDIO + 'Glockenspiel', '_medium_', False, False, 3.0),
    'hand_chimes': (IDIO + 'Hand Chimes', '', False, True, 4.0),
    'church_bells': (IDIO + 'Tubular Bells 1', '_f+_', False, True, 4.4),
    'wine_glasses': ('Idiophones/Friction Idiophones/Wine Glasses/Sustains/Slow', '', True, False, 3.2),
}
# One recording per lane: kick, snare, clap, closed hat, open hat, low tom, high tom, shaker, crash.
KITS = {
    'hands': [
        'Cajon/Cajon_hit1_f_rr1', 'Cajon/Cajon_hit2_f_rr1', 'Claps/Clap_rr1', 'Shaker, Small/Mid_ShakerHighFaster_Down_rr1',
        'Tambourine 1/Tamb1_Hit_v2_rr1_Mid', MEMB + 'Conga/Conga_HitN_v3_rr1_Sum', MEMB + 'Bongos/BongoH_Hit1_v3_rr1_Mid',
        'Shaker, Large/LShaker_Shake1D_rr2_Mid', 'Suspended Cymbal 1/susCymb1_hit_stick_f1'],
    'latin': [
        MEMB + 'Conga/Conga_HitFM_v2_rr1_Sum', MEMB + 'Bongos/BongoL_Hit1_v3_rr1_Mid', 'Claves/Claves1_Hit_v3_rr1_Mid',
        'Cowbells/Cowbell1_Muted_v3_rr1_Mid', 'Cowbells/Cowbell1_Normal_v3_rr1_Mid', MEMB + 'Conga/Conga_HitN_v3_rr1_Sum',
        MEMB + 'Conga/Quinto_HitN_v3_rr1_Sum', 'Shaker, Small/Mid_ShakerLowFaster_Down_rr1', 'Agogo Bells/Agogo_High_v3_rr1_Mid'],
    'darbuka': [
        MEMB + 'Darbuka/Darbuka_1_hit_vl2_rr1', MEMB + 'Darbuka/Darbuka_2_hit_vl2_rr1', 'Claps/SoloClap_vl3',
        'Tambourine 1/Tamb1_Hit_v1_rr1_Mid', 'Tambourine 1/Tamb1_Shake_rr1_Mid', MEMB + 'Frame Drum/HDrumL_Hit_v3_rr1_Sum',
        MEMB + 'Darbuka/Darbuka_4_hit_vl2_rr1', 'Shaker, Small/Mid_ShakerHighFaster_Up_rr1', 'Finger Cymbals/Fing_Cymb'],
    'orchestra': [
        MEMB + 'Bass Drum 1/BDrumNew_hit_v5_rr1_Sum', MEMB + 'Snare Drum, Modern 1/Snare2_HitSN_v5_rr1_Mid', 'Woodblock/wood_click_f_rr1',
        'Hi-Hat Cymbal/HiHat_HitC_v3_rr1_Mid', 'Hi-Hat Cymbal/HiHat_HitO_rr1_Mid', MEMB + 'Tom 2/Stick/TomL_HitS_v4_rr1_Mid',
        MEMB + 'Tom 1/Stick/TomH_HitS_v4_rr1_Mid', 'Sleigh Bells/Sleighbells_Hit_rr1_Mid', 'Clash Cymbals 1/cymbal_crash1_ff2'],
}
SECONDS = [1.4, 1.2, 1.0, 0.6, 1.4, 1.6, 1.4, 0.6, 3.0]
# The note heard in a tubular bell is not among its partials, so it cannot be measured like the others.
BELLS = {'church_bells'}
STEPS = {'C': 0, 'D': 2, 'E': 4, 'F': 5, 'G': 7, 'A': 9, 'B': 11}


def named(path):
    m = re.search(r'(?:^|_)([A-G])(#?)(-?\d)(?=_|\.|$)', path.rsplit('/', 1)[1][:-4] + '_')
    return 12 * (int(m[3]) + 1) + STEPS[m[1]] + bool(m[2]) if m else None


def read(path):
    x, rate = soundfile.read(path, always_2d=True)
    if x.shape[1] == 1:
        x = np.repeat(x, 2, 1)
    x = x[:, :2]
    loud = np.abs(x).max(1)
    start = int(np.argmax(loud > loud.max() * 0.02))
    return x[max(0, start - int(0.003 * rate)):], rate


def pitch(x, rate, near, struck=False):
    """The note number of a recording, looking around `near` and the octaves beside it."""
    part = x.mean(1)[int(0.08 * rate):int(1.1 * rate)]
    size = 1 << 18
    spectrum = np.abs(np.fft.rfft(part * np.hanning(len(part)), size))
    if struck:
        # The overtones of bars and tines are not multiples of the note, so only the note itself counts.
        from_, to = (int(440 * 2 ** ((near + side * 0.75 - 69) / 12) * size / rate) for side in (-1, 1))
        i = from_ + int(np.argmax(spectrum[from_:to + 1]))
        return 69 + 12 * np.log2(i * rate / size / 440)
    best = (-1, near)
    for octave in (-12, 0, 12, 24):
        for cents in range(-60, 61, 4):
            note = near + octave + cents / 100
            hz = 440 * 2 ** ((note - 69) / 12)
            score = 0
            for k in range(1, 7):
                i = int(k * hz * size / rate)
                if i + 3 < len(spectrum):
                    score += np.sqrt(spectrum[i - 2:i + 4].max()) * 0.8 ** (k - 1)
            # What lies halfway between belongs to a sound an octave lower.
            for k in range(1, 6, 2):
                i = int(k * hz / 2 * size / rate)
                if i + 3 < len(spectrum):
                    score -= 0.5 * np.sqrt(spectrum[max(0, i - 2):i + 4].max())
            best = max(best, (score, note))
    return best[1]


def mp3(work, x, rate, quality, stereo):
    source, target = work / 'a.wav', work / 'a.mp3'
    soundfile.write(source, x if stereo else x.mean(1), int(rate))
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', source, '-ar', str(RATE), '-c:a', 'libmp3lame', '-q:a', str(quality), target], check=True)
    return base64.b64encode(target.read_bytes()).decode()


def cut(x, rate, seconds):
    x = x[:int(seconds * rate)]
    x = x - x.mean(0)
    fade = min(len(x) // 2, int(0.15 * rate))
    x[-fade:] *= np.linspace(1, 0, fade)[:, None]
    return 0.9 * x / np.abs(x).max()


def longer(x, rate, seconds):
    """A held note that is too short: go on with its middle, blended in."""
    need, fade = int(seconds * rate), int(0.25 * rate)
    tail = np.abs(x).max(1)
    last = len(x) - int(np.argmax(tail[::-1] > tail.max() * 0.3)) - int(0.1 * rate)
    x = x[:last]
    middle = x[int(0.4 * rate):]
    while len(x) < need and len(middle) > 2 * fade:
        t = np.linspace(0, np.pi / 2, fade)[:, None]
        x = np.concatenate([x[:-fade], x[-fade:] * np.cos(t) + middle[:fade] * np.sin(t), middle[fade:]])
    return x


def main():
    library = pathlib.Path(sys.argv[1]).resolve()
    only = sys.argv[2:]
    out = pathlib.Path(__file__).resolve().parent.parent / 'samples'
    git = ['git', '-C', str(library), '-c', 'gc.auto=0']
    files = [f for f in subprocess.run(git + ['-c', 'core.quotePath=false', 'ls-tree', '-r', '--name-only', 'HEAD'], check=True, capture_output=True, text=True).stdout.split('\n') if f.lower().endswith('.wav')]
    chosen = {}
    for name, (folder, which, *_) in INSTRUMENTS.items():
        notes = {}
        for f in files:
            if f.rsplit('/', 1)[0] == folder and re.search(which, f.rsplit('/', 1)[1]) and named(f) is not None:
                notes.setdefault(named(f), f)
        chosen[name] = notes
    kits = {name: [(p if p.startswith(MEMB) else IDIO + p) + '.wav' for p in lanes] for name, lanes in KITS.items()}
    # Keep about one note in three, or every other one where the folder is sparse.
    for name, notes in chosen.items():
        keep, last = {}, -99
        for n in sorted(notes):
            if n - last >= 3 or n == max(notes):
                keep[n] = notes[n]
                last = n
        chosen[name] = keep
    if only:
        chosen = {k: v for k, v in chosen.items() if k in only}
        kits = {k: v for k, v in kits.items() if k in only}
    wanted = [f for notes in chosen.values() for f in notes.values()] + [f for lanes in kits.values() for f in lanes]
    missing = [f for f in wanted if f not in files]
    assert not missing, missing
    subprocess.run(git + ['checkout', 'HEAD', '--', *sorted(set(wanted))], check=True)
    credit = 'from the Versilian Community Sample Library, public domain (CC0). Built by tools/build-more-samples.py.'
    with tempfile.TemporaryDirectory() as folder:
        work = pathlib.Path(folder)
        for name, notes in chosen.items():
            _, _, held, stereo, seconds = INSTRUMENTS[name]
            sounds = {n: read(library / f) for n, f in notes.items()}
            heard = {n: pitch(x, rate, n) for n, (x, rate) in sounds.items()}
            # Folders count octaves differently, but each in one way.
            octave = 12 if name in BELLS else 12 * round(float(np.median([heard[n] - n for n in heard])) / 12)
            result, off = {}, []
            for n, (x, rate) in sounds.items():
                note = n + octave
                cents = 0 if name in BELLS else pitch(x, rate, note, 'Idiophones/' in INSTRUMENTS[name][0]) - note
                cents -= 12 * round(cents / 12)
                off.append(round(100 * cents))
                if held and len(x) < seconds * rate:
                    x = longer(x, rate, seconds)
                # Playing it at another rate puts it in tune.
                if 21 <= note <= 108:
                    result[note] = mp3(work, cut(x, rate, seconds), rate * 2 ** (-cents / 12), 6 if stereo else 5, stereo)
            path = out / f'{name}.js'
            path.write_text(f'// "{name}", {credit}\nexport default {json.dumps(result, separators=(",", ":"))};\n')
            print(name, 'octave', octave, 'notes', min(result), '-', max(result), len(result), 'cents off', off, path.stat().st_size // 1024, 'KB', flush=True)
        for name, lanes in kits.items():
            result = {}
            for lane, f in enumerate(lanes):
                x, rate = read(library / f)
                result[lane] = mp3(work, cut(x, rate, SECONDS[lane]), rate, 4, True)
            path = out / 'kits' / f'{name}.js'
            path.write_text(f'// The {name} drum kit, {credit}\nexport default {json.dumps(result, separators=(",", ":"))};\n')
            print(name, 'kit', path.stat().st_size // 1024, 'KB')


if __name__ == '__main__':
    main()
