# Remakes every French clip of Petit Français with Piper voices (free, runs offline).
#   girl = fr_FR-upmc-medium speaker 0 (Jessica), boy = speaker 1 (Pierre) -> audio/<id>.mp3 and audio/boy/<id>.mp3
# The voices are left at their natural pitch: pitching them up like the Kokoro clips made them harder to
# understand (Whisper check, Dec 2026). --girl-pitch / --boy-pitch shift them up with ffmpeg rubberband.
# The French lines are found in petit-francais.html: every string whose clip id matches a file in audio/.
#
# Single words and two-word lines said on their own come out rushed and clipped, so, as in make_audio.py,
# each one is said after a lead-in ("Voici : un.", "Voici : le coq.") and cut out at the pause.
#
# Setup (HuggingFace is blocked here, so the voices come from the sherpa-onnx GitHub releases):
#   pip install piper-tts
#   curl -sL https://github.com/k2-fsa/sherpa-onnx/releases/download/tts-models/vits-piper-fr_FR-upmc-medium.tar.bz2 | tar xj
# Run from french-kids/:
#   python3 make_audio_piper.py --models /path/to/unpacked/voices [--only "un" "deux"] [--out audio]
# Don't use fr_FR-gilles-low: its phoneme map has no nasal mark, so "un", "bon", "maman" lose their nasal vowels.
import argparse, os, re, subprocess
import numpy as np
from piper_tts import PiperVoice, SynthesisConfig

ap = argparse.ArgumentParser()
ap.add_argument('--models', default='.')
# voice name, or name:speaker for voices with several speakers
ap.add_argument('--girl', default='fr_FR-upmc-medium:0')
ap.add_argument('--boy', default='fr_FR-upmc-medium:1')
ap.add_argument('--slow', type=float, default=1.1, help='length scale, 1.0 = normal speed')
ap.add_argument('--girl-pitch', type=float, default=0, help='semitones up')
ap.add_argument('--boy-pitch', type=float, default=0, help='semitones up')
ap.add_argument('--leadin', default='Voici :')
ap.add_argument('--only', nargs='*')
ap.add_argument('--out', default='audio')
a = ap.parse_args()

def clean(t): return re.sub(r'\s+', ' ', t.replace('…', '')).strip()
def clip_id(t):  # same djb2-xor hash as clipId() in the page (French text is all in the BMP)
    h = 5381
    for ch in clean(t): h = ((h * 33) ^ ord(ch)) & 0xFFFFFFFF
    return format(h, 'x')

html = open('petit-francais.html', encoding='utf-8').read()
have = {f[:-4] for f in os.listdir('audio') if f.endswith('.mp3')}
found = {m.replace('\\"', '"') for m in re.findall(r'"((?:[^"\\\n]|\\.)*)"', html)}
# story lines mark lesson words as [shown text|index]; the clip is of the line without the marks
found |= {re.sub(r'\[([^\]|]+)\|\d+\]', r'\1', t) for t in found}
lines = sorted({clean(t) for t in found if clip_id(t) in have} | {clean(t) for t in a.only or []})
if a.only: lines = [t for t in lines if t in map(clean, a.only)]
print(f'{len(lines)} French lines')

def say(voice, sid, text):
    cfg = SynthesisConfig(speaker_id=sid, length_scale=a.slow)
    return np.concatenate([c.audio_float_array for c in voice.synthesize(text, syn_config=cfg)])

def frames_db(s, hop):
    return np.array([20 * np.log10(np.sqrt(np.mean(s[i:i + hop] ** 2)) + 1e-7) for i in range(0, len(s) - hop, hop)])

def single_word(voice, sid, word, sr):
    """Say `word` after the lead-in and return only the word, cut at the quietest point between them."""
    hop = int(sr * 0.01)
    d = frames_db(say(voice, sid, a.leadin), hop); lead_end = len(d) - 1
    while lead_end > 0 and d[lead_end] < -45: lead_end -= 1
    s = say(voice, sid, f'{a.leadin} {word}'); d = frames_db(s, hop)
    end = len(d) - 1
    while end > 0 and d[end] < -50: end -= 1
    lo, hi = max(lead_end - 25, 0), max(min(lead_end + 25, end - 22), lead_end - 24)
    cut = lo + int(np.argmin(d[lo:hi]))
    w = s[cut * hop:(end + 4) * hop].astype(np.float32).copy()
    f = int(sr * 0.004); w[:f] *= np.linspace(0, 1, f); w[-f * 5:] *= np.linspace(1, 0, f * 5)
    return w

for who, spec, semis in (('girl', a.girl, a.girl_pitch), ('boy', a.boy, a.boy_pitch)):
    name, _, sid = spec.partition(':')
    sid = int(sid) if sid else None
    d = os.path.join(a.models, f'vits-piper-{name}')
    voice = PiperVoice.load(f'{d}/{name}.onnx', config_path=f'{d}/{name}.onnx.json')
    sr = voice.config.sample_rate
    outdir = os.path.join(a.out, 'boy' if who == 'boy' else '')
    os.makedirs(outdir, exist_ok=True)
    for text in lines:
        t = text if re.search(r'[.!?]$', text) else text + '.'
        s = single_word(voice, sid, t, sr) if len(text.split()) <= 2 else say(voice, sid, t)
        pad = np.zeros(int(sr * 0.08), dtype=np.float32)
        pcm = (np.clip(np.concatenate([pad, s, pad]), -1, 1) * 32767).astype('<i2').tobytes()
        out = os.path.join(outdir, clip_id(text) + '.mp3')
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 's16le', '-ar', str(sr), '-ac', '1', '-i', '-',
                        *(['-af', f'rubberband=pitch={2 ** (semis / 12):.5f}'] if semis else []), '-ar', '24000', '-b:a', '48k', out],
                       input=pcm, check=True)
        print(who, out, '<-', text)
print('done')
