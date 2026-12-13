# Genki I study desk

A personal study site for working through Genki I (3rd ed.): guided lessons, drills with instant grading, a voiced practice dialogue for every lesson (words light up as they're spoken, with kana, romaji and English), audio for every vocabulary word, a study pet that grows with XP, and a separate profile for each person using the same device.

It is plain HTML and JavaScript with no build step, so any static host works.

## Files

- `index.html` – the app
- `data.js` – vocabulary, kanji, grammar notes and drill questions
- `guide1.js`, `guide2.js` – the step-by-step lessons
- `dialogues.js` – the practice dialogues (original, written for this site)
- `audio/` – 913 audio clips, packed into one MP3 file per lesson plus an index (`index.js`), generated with Microsoft Edge neural text-to-speech voices (Nanami and Keita)

## Put it on GitHub Pages (free)

1. Create a new repository on github.com, for example `genki-study`.
2. Upload every file and the `audio` folder from this folder (drag them onto the repository page, or use `git push`).
3. In the repository go to **Settings → Pages**, set **Source** to *Deploy from a branch*, pick `main` and `/ (root)`, and save.
4. After a minute the site is at `https://<your-username>.github.io/genki-study/`.

## Claude features off claude.ai

Translation grading, writing feedback, the workbook checker and "Ask your teacher" need Claude. On your own site, open **⚙ Settings** and paste an Anthropic API key from platform.claude.com. The key is kept in that browser only.

Progress is stored per browser and per site. Use **⚙ Settings → Export progress / Import progress** to move it.

## Syncing between phones

Profiles sync through a free Firebase Firestore project (see `FIREBASE-SETUP.md`). In **⚙ Settings → Sync between phones**, tap **Start syncing** on one phone and open the invite link on the others. Anyone with the family code can read and change that family's progress, so keep it private.

## Copyright note

The textbook, its dialogues and its official audio belong to The Japan Times. This site contains no textbook text or audio: the dialogues and explanations are original, and the grammar order follows the book. On a free GitHub account, Pages only works for public repositories, so anyone with the link can open the site.
