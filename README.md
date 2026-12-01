# LingoBuddies

Learning modules for adults and children.

## Modules

- **Petit Français** (`french-kids/`): an interactive French course for kids aged 6 to 9. Open `french-kids/petit-francais.html`. Every word has pre-recorded audio in two voices (`audio/` girl, `audio/boy/` boy). `make_audio.py` regenerates the clips with Kokoro.

The site is static: no build step. The root `index.html` opens the French module.

## Install on a phone (offline app)

The site is a Progressive Web App. On Android (Chrome) tap **Get the app** or *Install app* in the menu; on iPhone/iPad (Safari) tap Share, then **Add to Home Screen**. Once opened, every page, icon and audio clip is saved on the device, so lessons work with no internet.

- `manifest.webmanifest` and `icons/` (source art in `icons/icon.svg`) describe the app.
- `sw.js` is the service worker that caches everything. **After adding or changing a page, icon or audio clip, run `python3 tools/update_sw.py`** to refresh its file list and version, so installed apps pick up the change.
- `vercel.json` stops browsers caching `sw.js`, so updates reach phones quickly.
