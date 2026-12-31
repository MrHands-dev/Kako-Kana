# Kakō kana trainer

Learn to read, hear and write hiragana and katakana: stroke-by-stroke writing checks, audio, spaced repetition, word practice and speed rounds. It is a static web app built for Safari on iPhone, iPad and Mac, with no build step, account or tracking.

## Install

- **iPhone or iPad:** open the site in Safari, tap Share, then Add to Home Screen.
- **Mac (Sonoma or later):** open the site in Safari, choose File, then Add to Dock.

Once loaded, it works offline. Progress is saved on the device. The installed app and the Safari tab keep separate progress; move it with Settings → Copy backup and Restore.

## Run locally

    python3 -m http.server 8000

Then open http://localhost:8000.

## Publish on GitHub Pages

Settings → Pages → Deploy from a branch → `main`, `/ (root)`.

## Credits

- Stroke data: [KanjiVG](https://kanjivg.tagaini.net) by Ulrich Apel, CC BY-SA 3.0, adapted (`data.v2.json`)
- Brush rendering: [perfect-freehand](https://github.com/steveruizok/perfect-freehand) by Steve Ruiz, MIT
- Voice: [VOICEVOX](https://voicevox.hiroshiba.jp):波音リツ. If you reuse the audio, keep this credit and follow the [voice terms](http://canon-voice.com/kiyaku.html)
- Fonts: Klee One and BIZ UDPGothic, SIL Open Font License (`licenses/`)
