# Remakes the clips of Petit Français with ElevenLabs voices, under the same file names, so the page needs no change:
#   French:  girl -> audio/<id>.mp3     boy -> audio/boy/<id>.mp3
#   English: audio/en/<id>.mp3, one voice (Pierre's instructions, story pages, questions)
# The French lines are every string in petit-francais.html whose clip id already has a file in audio/
# (story marks like [Bonjour|0] removed); the English lines are SAY_EN plus the en:/ask: lines of STORIES,
# found the same way as make_audio_en.py does.
#
# ElevenLabs' multilingual voices speak French and English, so by default each voice reads both languages:
# the boy who says "Bonjour !" is the same boy who explains the game in English.
#
# Needs your own ElevenLabs API key in ELEVENLABS_API_KEY (or added to api.elevenlabs.io requests as a
# network secret). Voices are given by name or voice id; a Voice Library voice must first be added to
# "My Voices" on elevenlabs.io so that the key can use it.
#   python3 make_audio_elevenlabs.py --list                                  # voices this key can use
#   python3 make_audio_elevenlabs.py --girl "Name" --boy "Name" --samples    # a few test clips in samples/
#   python3 make_audio_elevenlabs.py --girl "Name" --boy "Name"              # remake everything
#   python3 make_audio_elevenlabs.py ... --lang fr --who boy --only "un" "deux"
#   python3 make_audio_elevenlabs.py ... --count                             # characters it would use, no calls
# Voices since 31 December 2026 (ids: Lucie KmqhNPEmmOndTBOPk4mJ, Léa wfDtV888aGZ8ogLCfmeT, Lou OLIUQjYlATcHg1iggoYn):
#   girl button = Léa (audio/), boy button and Pierre's own lines = Lucie (audio/boy/), all English = Pierre = Lucie (audio/en/),
#   Lou's story lines = her cartoon voice (audio/lou/). For new lines:
#   python3 make_audio_elevenlabs.py --new --lang fr --girl wfDtV888aGZ8ogLCfmeT --boy KmqhNPEmmOndTBOPk4mJ
#   python3 make_audio_elevenlabs.py --new --lang en --girl-en KmqhNPEmmOndTBOPk4mJ --who girl --model eleven_flash_v2_5
#   python3 make_audio_elevenlabs.py --new --who lou --lou OLIUQjYlATcHg1iggoYn
# Every clip costs credits (about one per character with eleven_multilingual_v2; Flash/Turbo models cost less).
import argparse, json, os, re, subprocess, sys, time, urllib.error, urllib.parse, urllib.request
from concurrent.futures import ThreadPoolExecutor

API = 'https://api.elevenlabs.io/v1/'
ap = argparse.ArgumentParser()
ap.add_argument('--girl', help='voice name or id for the girl (French, and English unless --girl-en)')
ap.add_argument('--boy', help='voice name or id for the boy (French, and English unless --boy-en)')
ap.add_argument('--lou', help='voice name or id for Lou the cat (story lines only)')
ap.add_argument('--girl-en'); ap.add_argument('--boy-en')
ap.add_argument('--model', default='eleven_multilingual_v2', help='or eleven_v3, eleven_flash_v2_5 (cheaper)')
ap.add_argument('--speed', type=float, default=0.9, help='1.0 = normal; a bit slower suits learners')
ap.add_argument('--stability', type=float, default=0.6)
ap.add_argument('--similarity', type=float, default=0.75)
ap.add_argument('--style', type=float, default=0.2)
ap.add_argument('--boy-lift', type=float, default=0, help='raise the boy voice by this many semitones so it sounds younger (needs ffmpeg)')
ap.add_argument('--workers', type=int, default=1, help='clips made at the same time (Starter plan allows a few)')
ap.add_argument('--lang', choices=['fr', 'en', 'all'], default='all')
ap.add_argument('--who', choices=['girl', 'boy', 'both', 'lou'], default='both', help='lou = only the story lines Lou says, into audio/lou/')
ap.add_argument('--only', nargs='*', help='lines to remake (default: all)')
ap.add_argument('--new', action='store_true', help='skip clips that already exist in --out')
ap.add_argument('--samples', action='store_true', help='make a few test clips in samples/ instead of the real files')
ap.add_argument('--out', default='audio')
ap.add_argument('--count', action='store_true', help='print how many characters a run would use, then stop')
ap.add_argument('--list', action='store_true')
a = ap.parse_args()
key = os.environ.get('ELEVENLABS_API_KEY')  # may be unset when a network secret adds the key

def call(path, body=None, raw=False):
    req = urllib.request.Request(API + path, data=json.dumps(body).encode() if body is not None else None,
                                 headers={'Content-Type': 'application/json', **({'xi-api-key': key} if key else {})})
    for attempt in range(5):
        try:
            with urllib.request.urlopen(req, timeout=120) as r:
                return r.read() if raw else json.load(r)
        except urllib.error.HTTPError as e:
            msg = e.read().decode('utf-8', 'replace')[:300]
            if e.code in (429, 500, 502, 503) and attempt < 4:
                time.sleep(2 ** attempt * 2); continue
            sys.exit(f'ElevenLabs said {e.code}: {msg}')

if a.list:
    for v in call('voices')['voices']:
        labels = ', '.join(f'{k}: {x}' for k, x in (v.get('labels') or {}).items())
        print(f"{v['voice_id']}  {v['name']}  ({labels})")
    sys.exit()

def clean(t): return re.sub(r'\s+', ' ', t.replace('…', '')).strip()
def clip_id(t):  # same djb2-xor hash over UTF-16 code units as clipId() in the page
    h = 5381
    for ch in clean(t):
        o = ord(ch)
        for unit in ([o] if o < 0x10000 else [0xD800 + ((o - 0x10000) >> 10), 0xDC00 + ((o - 0x10000) & 0x3FF)]):
            h = ((h * 33) ^ unit) & 0xFFFFFFFF
    return format(h, 'x')

html = open('petit-francais.html', encoding='utf-8').read()
have = {f[:-4] for f in os.listdir('audio') if f.endswith('.mp3')}
found = {m.replace('\\"', '"') for m in re.findall(r'"((?:[^"\\\n]|\\.)*)"', html)}
found |= {re.sub(r'\[([^\]|]+)\|\d+\]', r'\1', t) for t in found}
french = sorted({clean(t) for t in found if clip_id(t) in have})
block = re.search(r'const SAY_EN = \{(.*?)\n\};', html, re.S).group(1)
english = [m.replace('\\"', '"') for m in re.findall(r'^\s*\w+:\s*"((?:[^"\\]|\\.)*)"', block, re.M)]
stories = re.search(r'const STORIES = \{(.*?)\n\};', html, re.S).group(1)
# a page's en: is the last thing before its " }" (talk: may sit between fr: and en:); a story's title en: is not
english += [m.replace('\\"', '"') for m in re.findall(r'\b(?:en(?=: "(?:[^"\\]|\\.)*" \})|ask): "((?:[^"\\]|\\.)*)"', stories)]
english = list(dict.fromkeys(clean(t) for t in english))

# what each character says on a story page where Pierre or Lou talks (the page is then played line by line)
talk = [(w, clean(re.sub(r'\[([^\]|]+)\|\d+\]', r'\1', t))) for m in re.findall(r'talk: (\[\[.*?\]\]), en:', stories) if '"lou"' in m or '"pierre"' in m
        for w, t in re.findall(r'\["(\w*)", "([^"]*)"\]', m)]
if a.who == 'lou':
    a.lang = 'fr'; french = [t for w, t in talk if w == 'lou']
else: french = sorted({*french, *(t for w, t in talk if w not in ('lou', 'pierre'))})
pierre = {t for w, t in talk if w == 'pierre'}  # needed in Pierre's voice only

if a.only:
    want = set(map(clean, a.only))
    french = [t for t in french if t in want] + [t for t in want if t not in french and t not in english and a.lang == 'fr']
    english = [t for t in english if t in want]
if a.samples:
    pick = ['un', 'deux', 'Bonjour !', 'Merci !', 'Je m\'appelle Pierre.', 'le chat']
    french = [t for t in french if t.lower().rstrip(' !.') in {p.lower().rstrip(' !.') for p in pick}][:5] \
        + [t for t in french if t.startswith('Pierre ')][:1]
    english = english[:2]
    a.out = 'samples'
jobs = [('fr', t) for t in french + sorted(pierre - set(french) if a.who in ('boy', 'both') else []) if a.lang in ('fr', 'all')] + [('en', t) for t in english if a.lang in ('en', 'all')]
whos = ['girl', 'boy'] if a.who == 'both' else [a.who]
print(f'{len(jobs)} lines x {len(whos)} voices = {len(jobs) * len(whos)} clips, '
      f'{sum(len(t) for _, t in jobs) * len(whos)} characters')
if a.count: sys.exit()

voices = None
def voice_id(spec):
    global voices
    if re.fullmatch(r'[A-Za-z0-9]{20}', spec): return spec
    voices = voices or call('voices')['voices']
    hits = [v for v in voices if v['name'].lower() == spec.lower()] or \
           [v for v in voices if v['name'].lower().startswith(spec.lower())]
    if not hits: sys.exit(f'No voice called "{spec}" on this key. Run --list, or add it to My Voices first.')
    return hits[0]['voice_id']

pick = {('fr', 'lou'): a.lou, ('fr', 'girl'): a.girl, ('fr', 'boy'): a.boy,
        ('en', 'girl'): a.girl_en or a.girl, ('en', 'boy'): a.boy_en or a.boy}
for (lang, who), spec in pick.items():
    if who in whos and any(l == lang for l, _ in jobs) and not spec:
        sys.exit(f'Give --{who} (the voice name or id from --list).')
ids = {k: voice_id(v) for k, v in pick.items() if v}

def lift(mp3, semitones):
    k = 2 ** (semitones / 12)  # play faster (higher, smaller voice), then stretch back to the original length
    tone = f'asetrate=44100*{k:.5f},aresample=44100,atempo={1 / k:.5f}'
    log = subprocess.run(['ffmpeg', '-i', '-', '-af', tone + ',volumedetect', '-f', 'null', '-'], input=mp3, stderr=subprocess.PIPE).stderr
    gain = max(-9, min(9, -21 - float(re.search(rb'mean_volume: (-?[\d.]+)', log).group(1))))  # same loudness for every clip
    return subprocess.run(['ffmpeg', '-v', 'error', '-i', '-', '-af', f'{tone},volume={gain:.2f}dB,alimiter=limit=0.89:level=false',
                           '-ac', '1', '-b:a', '64k', '-f', 'mp3', '-'], input=mp3, stdout=subprocess.PIPE, check=True).stdout

def make(job):
    lang, text = job
    for who in whos:
        if who == 'boy' and lang == 'en' or who == 'girl' and lang == 'fr' and text in pierre and text not in french: continue
        out = os.path.join(a.out, 'en' if lang == 'en' else '', who if who != 'girl' else '', clip_id(text) + '.mp3')
        if a.new and os.path.exists(out): continue
        os.makedirs(os.path.dirname(out), exist_ok=True)
        say = text if re.search(r'[.!?]$', text) else text + '.'
        body = {'text': say, 'model_id': a.model,
                'voice_settings': {'stability': a.stability, 'similarity_boost': a.similarity, 'style': a.style,
                                   'use_speaker_boost': True, 'speed': a.speed}}
        if a.model != 'eleven_multilingual_v2': body['language_code'] = lang
        if lang == 'fr' and len(text.split()) <= 2:
            # a lone word can come out rushed or in the wrong accent; context text shapes it without being spoken
            body['previous_text'] = 'Écoute bien et répète après moi. Voici :'
        up = a.boy_lift if who == 'boy' else 0
        mp3 = lift(call(f'text-to-speech/{ids[(lang, who)]}?output_format=mp3_44100_128', body, raw=True), up)
        open(out, 'wb').write(mp3)
        print(f'{who} {out} <- {text}\n', end='')
with ThreadPoolExecutor(a.workers) as pool: list(pool.map(make, jobs))
print('done')
