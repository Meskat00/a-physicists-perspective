# Data sources

These two files hold all the question data. Pages do **not** load them.

- `olympiads-data.full.js` — Olympiads page (BdPhO flip cards, written problems, chapter lists)
- `flip-data.full.js` — Game, Tutor and custom timed exam (SSC / HSC / Admission / Medical MCQs)

Edit these, then rebuild the small files the site actually serves:

```
node tools/split-data.js
```

That rewrites `olympiads-data.js`, `olympiads-data/`, `flip-data.js` and `flip-data/`.
Never edit those by hand: they are overwritten on the next run.
The site-check workflow runs `node tools/split-data.js --check` and fails if you
forgot to rebuild.
