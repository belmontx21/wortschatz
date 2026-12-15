# Wortschatz – Deutsch A2 → C1

A personal German trainer that runs on your iPhone as a home-screen web app. It works offline and stores your progress only on the phone.

- **Trilingual:** German ↔ Español ↔ English. You can switch the interface language in Settings.
- **Spaced repetition (FSRS)**, the same algorithm modern Anki uses.
- **Card types:** Recognise · Produce (type it with its article) · Listen (type what you hear) · Verb forms · Grammar gap-fills · Redemittel (say it out loud).
- **Pronunciation on every word:** audio (iOS German voice, normal and slow), IPA, a respelling for Spanish or English speakers, and automatic notes on tricky sounds.
- **Verbs:** full present-tense table with irregular forms in red, plus Präteritum, Perfekt, and whether they take *sein* or *haben*.
- **Nouns:** colour-coded gender (der/die/das), genitive, plural, valency (*jmd. hilft jmdm.*), synonyms, antonyms and register.

## Course

`data/course/` holds the lessons (Lektionen). Each lesson has a dialogue or text with audio and translations, grammar sections with tables and typical mistakes, thematic vocabulary, and 15–20 exercises of seven types (gap, multiple choice, sentence building, rewriting, error correction, matching, speaking). Lessons are listed in `data/course/index.json`; finished exercises and words flow into the spaced reviews and the daily recap.

## Decks

| File | Content |
|---|---|
| `data/core.json` | A2–B1 core + 60 high-frequency verbs |
| `data/beruf.json` | Work and applications (B1–B2) |
| `data/design.json` | UX/UI and graphic-design vocabulary |
| `data/redemittel.json` | B2–C1 phrases for speaking, writing, emails, critiques and presentations |
| `data/grammar.json` | 19 grammar topics A2 → C1 (Perfekt … Nominalisierung, Funktionsverbgefüge) with 64 drills |

## Put it online (GitHub Pages, free)

1. On github.com, click **New repository**. Name it e.g. `wortschatz` and set it to **Public**. Free GitHub Pages needs a public repo, and that's fine because all the content in it is original.
2. On the new repo page, click **uploading an existing file**. Drag in *everything inside* this folder: `index.html`, `app.js`, `styles.css`, `sw.js`, `manifest.webmanifest`, `README.md`, and the `data/` and `icons/` folders. Then click **Commit changes**.
3. Go to **Settings → Pages**. Under *Source*, choose **Deploy from a branch**, then branch **main** and folder **/ (root)**, and click **Save**.
4. After about a minute your site is live at `https://YOUR-USERNAME.github.io/wortschatz/`.

## Install on your iPhone

1. Open that URL in **Safari** (not Chrome: only Safari can add web apps to the home screen).
2. Tap **Share → Add to Home Screen**.
3. For much better audio, download a German voice: **Settings → Accessibility → Spoken Content → Voices → German**, and pick an *Enhanced* or *Premium* voice (e.g. Anna).
4. Open the app once while online. After that it works offline.

## Your progress

Progress is saved in the phone's browser storage (IndexedDB) for this site only. Use **Settings → Export backup** now and then and save the file to Files or iCloud. **Import backup** restores it, including on a new phone.

## Adding words

Add entries to any `data/*.json` file, or create a new deck and list it in `data/decks.json`. Word format:

```json
{"id":"n-beispiel","de":"Beispiel","pos":"n","art":"das","gen":"des Beispiels","pl":"Beispiele",
 "es":"ejemplo","en":"example","ipa":"ˈbaɪ̯ʃpiːl","rEs":"BAI-shpiil","rEn":"BYE-shpeel",
 "ex":"Ein gutes Beispiel.","exEs":"Un buen ejemplo.","exEn":"A good example.","lvl":"A2","topic":"alltag"}
```

Verbs add `prt` (Präteritum, 3rd person), `pp` (Partizip II) and `aux` (`haben`/`sein`). Optional fields:

- `prs`: `["du-form","er-form"]` for stem changes
- `full`: all 6 present forms for fully irregular verbs
- `sep`: the separable prefix
- `refl`: `true` for reflexive verbs

Other optional fields for any word: `val` (valency or usage), `syn`, `ant`, `reg`, `noteEs`, `noteEn`.

**After any change, bump `VERSION` in `sw.js`** (e.g. `wortschatz-v2`) so your phone downloads the new files.

## Licence and sources

All words, examples, explanations and exercises were written for this app. Grammar topic order is informed by standard CEFR B2/C1 syllabi. No text from textbooks or dictionaries is included, so don't add any to this public repo.
