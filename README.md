# LingoBuddies

Learning modules for adults and children.

## Modules

- **Petit Français** (`french-kids/`): an interactive French course for kids aged 6 to 9. Open `french-kids/petit-francais.html`. Unit 1 (greetings, numbers 1 to 10, colours, family, animals), Unit 2 (body, food, clothes, weather, numbers 11 to 20), Unit 3 (school, toys, home, days of the week, transport), Unit 4 (town, jobs, zoo animals, the restaurant, where things are) and Unit 5 (actions, feelings, telling the time, seasons, the beach) each have five lessons and a review party with a certificate. Every lesson also has a short picture story (the 📖 Story step) starring Pierre the rabbit and Lou the cat: each page is read in French, then in English, and the story ends with a picture question. A Slow / Normal / Fast bar, always on screen, sets the speed of all speech and songs by changing the playback rate of the same clips (`SPEEDS`, saved as `pf-speed`), so no extra audio is needed. Stories live in `STORIES` in the page; `[shown text|i]` marks lesson word `i` so it is coloured and can be tapped. Every other story word needs its English in `GLOSS`. Lessons live in the `LESSONS` list in the page (`unit: 2` to `unit: 5` marks the later units) and each unit's party in `UNITS`. Every word has pre-recorded audio in two voices (`audio/` girl, `audio/boy/` boy); Pierre speaks in the chosen one. Lou's own story lines (`"lou"` in `talk`) always use her cartoon voice from `audio/lou/` (`--who lou --lou "Lou - cartoon"`), and those pages are played line by line. All clips, French and English, use ElevenLabs voices (Lucie for the girl, Hugo for the boy, lifted 3 semitones with `--boy-lift 3` so he sounds younger) and are made with `make_audio_elevenlabs.py` (the voice ids are at the top of the script): for new lines run it with `--new --lang fr --only "…"`, then `--new --lang en`. `make_audio_piper.py`, `make_audio_google.py`, `make_audio_en.py` and `make_audio.py` are older or alternative versions.

Units open one at a time: a unit unlocks when every lesson quiz in the unit before it is done (at least one star) and that unit's big quiz at the review party is passed (6 of 8). The review party opens once its five lessons are done. Progress is kept in the browser (`pf-stars`, `pf-passed`); grown-ups can open everything from “For the grown-up” on the home page (`pf-unlock-all`).

The site is static: no build step. The root `index.html` opens the French module.

## Install on a phone (offline app)

The site is a Progressive Web App. On Android (Chrome) tap **Get the app** or *Install app* in the menu; on iPhone/iPad (Safari) tap Share, then **Add to Home Screen**. Once opened, every page, icon and audio clip is saved on the device, so lessons work with no internet.

- `manifest.webmanifest` and `icons/` (source art in `icons/icon.svg`) describe the app.
- `sw.js` is the service worker that caches everything. **After adding or changing a page, icon or audio clip, run `python3 tools/update_sw.py`** to refresh its file list and version, so installed apps pick up the change.
- `vercel.json` stops browsers caching `sw.js`, so updates reach phones quickly.

Fonts are served from `fonts/` (Fredoka and Nunito, SIL Open Font License), so the site makes no request to other companies. The privacy policy is `privacy.html`.

## Android app (Google Play)

`android/` wraps the same pages in a small native app, `com.lingobuddies.petitfrancais`. The build copies the pages, fonts, icons and audio into the app, so it needs no internet and asks for no permissions. It uses no libraries. Links to other sites do nothing, and the certificate prints through Android's print service.

To make a new version:

1. Raise `versionCode` (and `versionName`) in `android/app/build.gradle`.
2. Copy `keystore.properties` and `upload-key.jks` (kept outside this public repository) into `android/` and `android/app/`. Both are ignored by git.
3. With JDK 17 or later, Gradle 8.14 and the Android 36 SDK, run `gradle bundleRelease` in `android/`.
4. Upload `android/app/build/outputs/bundle/release/app-release.aab` in Play Console.
