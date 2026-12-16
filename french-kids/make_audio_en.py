# Makes Pierre's spoken instructions (English, from SAY_EN in petit-francais.html), the English of every
# story page and story question (en: and ask: in STORIES), and any extra
# French lines given on the command line, in the girl and boy voices the app already uses.
#   English: girl = af_heart, boy = am_puck  -> audio/en/<id>.mp3 and audio/en/boy/<id>.mp3
#   French:  girl = ff_siwis, boy = 0.45 ff_siwis + 0.55 im_nicola -> audio/<id>.mp3 and audio/boy/<id>.mp3
# Both are pitched up with ffmpeg rubberband (girl +2.5, boy +3 semitones) to match the existing clips.
# Run from french-kids/ with kokoro.onnx and voices.bin from github.com/thewh1teagle/kokoro-onnx releases:
#   python3 make_audio_en.py [--model kokoro.onnx --voices voices.bin] [--new] ["Essaie encore !" ...]
# --new only makes clips that don't exist yet.
import argparse, os, re, subprocess, tempfile, wave
import numpy as np
from kokoro_onnx import Kokoro

ap = argparse.ArgumentParser()
ap.add_argument('--model', default='kokoro.onnx'); ap.add_argument('--voices', default='voices.bin')
ap.add_argument('--new', action='store_true', help='skip clips that already exist')
ap.add_argument('french', nargs='*')
a = ap.parse_args()
k = Kokoro(a.model, a.voices)

def clean(t): return re.sub(r'\s+', ' ', t.replace('…', '')).strip()
def clip_id(t):  # same djb2-xor hash as clipId() in the page
    h = 5381
    for ch in clean(t).encode('utf-16-le').decode('utf-16-le'):
        for unit in ([ord(ch)] if ord(ch) < 0x10000 else [0xD800 + ((ord(ch) - 0x10000) >> 10), 0xDC00 + ((ord(ch) - 0x10000) & 0x3FF)]):
            h = ((h * 33) ^ unit) & 0xFFFFFFFF
    return format(h, 'x')

html = open('petit-francais.html', encoding='utf-8').read()
block = re.search(r'const SAY_EN = \{(.*?)\n\};', html, re.S).group(1)
english = [m.replace('\\"', '"') for m in re.findall(r'^\s*\w+:\s*"((?:[^"\\]|\\.)*)"', block, re.M)]
stories = re.search(r'const STORIES = \{(.*?)\n\};', html, re.S).group(1)
english += [m.replace('\\"', '"') for m in re.findall(r'(?:\bfr: "(?:[^"\\]|\\.)*", en|\bask): "((?:[^"\\]|\\.)*)"', stories)]
english = list(dict.fromkeys(clean(t) for t in english))

VOICES = {
    'en': {'girl': (k.get_voice_style('af_heart'), 'en-us', 2.5), 'boy': (k.get_voice_style('am_puck'), 'en-us', 3)},
    'fr': {'girl': (k.get_voice_style('ff_siwis'), 'fr-fr', 2.5),
           'boy': (0.45 * k.get_voice_style('ff_siwis') + 0.55 * k.get_voice_style('im_nicola'), 'fr-fr', 3)},
}
jobs = [('en', t) for t in english] + [('fr', t) for t in a.french]
for lang, text in jobs:
    for who, (style, code, semis) in VOICES[lang].items():
        out = os.path.join('audio', 'en' if lang == 'en' else '', 'boy' if who == 'boy' else '', clip_id(text) + '.mp3')
        os.makedirs(os.path.dirname(out), exist_ok=True)
        if a.new and os.path.exists(out): continue
        s, sr = k.create(text, voice=style, speed=0.95 if lang == 'en' else 0.9, lang=code)
        pad = np.zeros(int(sr * 0.08), dtype=np.float32)
        pcm = (np.clip(np.concatenate([pad, s.astype(np.float32), pad]), -1, 1) * 32767).astype('<i2')
        with tempfile.NamedTemporaryFile(suffix='.wav') as tmp:
            with wave.open(tmp.name, 'wb') as w:
                w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes(pcm.tobytes())
            subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', tmp.name, '-af', f'rubberband=pitch={2 ** (semis / 12):.5f}',
                            '-ac', '1', '-ar', '24000', '-b:a', '48k', out], check=True)
        print(out, '<-', text)
