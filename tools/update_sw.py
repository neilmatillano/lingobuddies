#!/usr/bin/env python3
"""Refresh the offline file list and version in sw.js.

Run from the repo root after adding or changing any page, icon or audio clip:
    python3 tools/update_sw.py
The version is a hash of every cached file, so phones pick up the new files on their next visit.
"""
import hashlib, json, pathlib, re

ROOT = pathlib.Path(__file__).resolve().parent.parent
PATTERNS = ["index.html", "privacy.html", "fonts/*.woff2", "manifest.webmanifest", "icons/*", "french-kids/*.html", "french-kids/*.js",
            "french-kids/audio/*.mp3", "french-kids/audio/boy/*.mp3", "french-kids/audio/lou/*.mp3",
            "french-kids/audio/en/*.mp3", "french-kids/audio/en/boy/*.mp3"]

files = sorted({p for pat in PATTERNS for p in ROOT.glob(pat) if p.is_file()})
h = hashlib.sha256()
for p in files:
    h.update(str(p.relative_to(ROOT)).encode()); h.update(p.read_bytes())
version = h.hexdigest()[:10]
urls = ["/" + str(p.relative_to(ROOT)) for p in files]

sw = ROOT / "sw.js"
src = sw.read_text()
src = re.sub(r'const VERSION = ".*?";', f'const VERSION = "{version}";', src)
src = re.sub(r"const PRECACHE = \[.*?\];", "const PRECACHE = " + json.dumps(urls, indent=0).replace("\n", "") + ";", src, flags=re.S)
sw.write_text(src)
print(f"sw.js: {len(urls)} files, version {version}")
