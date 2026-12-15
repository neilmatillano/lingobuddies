# Remakes every French clip of Petit Français with Google Cloud Text-to-Speech (Chirp 3 HD voices).
#   girl -> audio/<id>.mp3, boy -> audio/boy/<id>.mp3 (same file names the page already uses)
# The French lines are found in petit-francais.html: every string whose clip id matches a file in audio/.
# English instructions (audio/en/) are not touched; they still come from make_audio_en.py.
#
# Needs a Google Cloud API key with the Text-to-Speech API enabled, in GOOGLE_TTS_API_KEY
# (or added to texttospeech.googleapis.com requests as a network secret).
#   python3 make_audio_google.py --list                 # show the French voices on offer
#   python3 make_audio_google.py                        # remake all clips
#   python3 make_audio_google.py --only "un" "deux"     # remake some clips
#   python3 make_audio_google.py --girl fr-FR-Chirp3-HD-Aoede --boy fr-FR-Chirp3-HD-Charon --pitch 2
# --pitch shifts both voices up by that many semitones with ffmpeg rubberband (0 = natural voice).
import argparse, base64, json, os, re, subprocess, sys, tempfile, urllib.request

API = 'https://texttospeech.googleapis.com/v1/'
ap = argparse.ArgumentParser()
ap.add_argument('--girl', default='fr-FR-Chirp3-HD-Leda')
ap.add_argument('--boy', default='fr-FR-Chirp3-HD-Puck')
ap.add_argument('--rate', type=float, default=0.9, help='speaking rate, 1.0 = normal')
ap.add_argument('--pitch', type=float, default=0, help='semitones up, applied after synthesis')
ap.add_argument('--only', nargs='*', help='French lines to remake (default: all)')
ap.add_argument('--list', action='store_true')
a = ap.parse_args()
key = os.environ.get('GOOGLE_TTS_API_KEY')  # may be unset when a network secret adds the key

def call(path, body=None):
    req = urllib.request.Request(API + path, data=json.dumps(body).encode() if body else None,
                                 headers={'Content-Type': 'application/json', **({'X-Goog-Api-Key': key} if key else {})})
    return json.load(urllib.request.urlopen(req, timeout=60))

if a.list:
    for v in call('voices?languageCode=fr-FR')['voices']:
        print(v['name'], v['ssmlGender'])
    sys.exit()

def clean(t): return re.sub(r'\s+', ' ', t.replace('…', '')).strip()
def clip_id(t):  # same djb2-xor hash as clipId() in the page (French text is all in the BMP)
    h = 5381
    for ch in clean(t): h = ((h * 33) ^ ord(ch)) & 0xFFFFFFFF
    return format(h, 'x')

html = open('petit-francais.html', encoding='utf-8').read()
have = {f[:-4] for f in os.listdir('audio') if f.endswith('.mp3')}
found = {m.replace('\\"', '"') for m in re.findall(r'"((?:[^"\\\n]|\\.)*)"', html)}
lines = sorted({t for t in found if clip_id(t) in have} | set(a.only or []))
if a.only: lines = [t for t in lines if t in a.only]
print(f'{len(lines)} French lines')

for who, voice in (('girl', a.girl), ('boy', a.boy)):
    os.makedirs(f'audio/{"boy/" if who == "boy" else ""}', exist_ok=True)
    for text in lines:
        say = clean(text)
        if not re.search(r'[.!?]$', say): say += '.'
        r = call('text:synthesize', {'input': {'text': say},
                                     'voice': {'languageCode': 'fr-FR', 'name': voice},
                                     'audioConfig': {'audioEncoding': 'MP3', 'speakingRate': a.rate,
                                                     'sampleRateHertz': 24000}})
        out = f'audio/{"boy/" if who == "boy" else ""}{clip_id(text)}.mp3'
        mp3 = base64.b64decode(r['audioContent'])
        if a.pitch:
            with tempfile.NamedTemporaryFile(suffix='.mp3') as tmp:
                tmp.write(mp3); tmp.flush()
                subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', tmp.name, '-af',
                                f'rubberband=pitch={2 ** (a.pitch / 12):.5f}:formant=preserved',
                                '-ac', '1', '-b:a', '64k', out], check=True)
        else:
            open(out, 'wb').write(mp3)
        print(who, out, text)
print('done')
