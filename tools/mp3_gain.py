#!/usr/bin/env python3
"""Make clips as loud as the rest (about -21 dB on average) without re-encoding, by changing the gain field
inside each MP3 frame (1.5 dB steps, never past the clipping point). Needs ffmpeg to measure.
    python3 tools/mp3_gain.py french-kids/audio/*.mp3 french-kids/audio/en/*.mp3
"""
import re, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
TARGET, PEAK = -21, -1
RATES = [0, 32, 40, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 256, 320]

def measure(path):
    log = subprocess.run(['ffmpeg', '-i', path, '-af', 'volumedetect', '-f', 'null', '-'], stderr=subprocess.PIPE, text=True).stderr
    return [float(re.search(k + r'_volume: (-?[\d.]+)', log).group(1)) for k in ('mean', 'max')]

def add_gain(data, steps):
    d, i = bytearray(data), 0
    if d[:3] == b'ID3': i = 10 + (d[6] << 21 | d[7] << 14 | d[8] << 7 | d[9])
    while i + 4 <= len(d):
        if d[i] != 0xFF or d[i + 1] & 0xFE != 0xFA: # MPEG-1 Layer III only
            if d[i:i + 3] == b'TAG': break
            raise ValueError(f'unexpected data at byte {i}')
        if not d[i + 1] & 1: raise ValueError('CRC-protected frames are not supported')
        rate, hz = RATES[d[i + 2] >> 4], [44100, 48000, 32000][d[i + 2] >> 2 & 3]
        size, ch = 144000 * rate // hz + (d[i + 2] >> 1 & 1), 1 if d[i + 3] >> 6 == 3 else 2
        side = i + 4
        if not any(t in d[side:side + 40] for t in (b'Xing', b'Info')):
            for n in range(2 * ch):
                bit = (18 if ch == 1 else 20) + 59 * n + 21
                at, sh = side + bit // 8, 8 - bit % 8
                word = d[at] << 8 | d[at + 1]
                g = word >> sh & 255
                if g: word = word & ~(255 << sh) | min(255, max(1, g + steps)) << sh
                d[at], d[at + 1] = word >> 8, word & 255
        i += size
    return bytes(d)

def fix(path):
    mean, peak = measure(path)
    steps = int(min(TARGET - mean, PEAK - peak) / 1.505)
    if steps <= 0: return 0
    data = open(path, 'rb').read()
    open(path, 'wb').write(add_gain(data, steps))
    return 1

if __name__ == '__main__':
    with ThreadPoolExecutor(4) as pool: print(sum(pool.map(fix, sys.argv[1:])), 'of', len(sys.argv) - 1, 'clips made louder')
