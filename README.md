# Study Kit

A study website for six subjects: Linguistics, Global Cultures, Extensive Reading, Composition, Public Speaking and French.
Notes you can cover, flashcards, quizzes, drills, matching games and timed past papers, in a pink notebook style.

Live site: https://gtafanwrld.github.io/study-kit/

## How it's built

- `src/` holds the content, styles and app code; `original.html` is the first version, whose content and study engines are reused word for word.
- `node build.js` writes `docs/` (the site GitHub Pages serves) and `site/index.html` (a version without sign-in).
- Sign-in and syncing use Firebase (Google or email and password). `src/sync.js` does the syncing; progress works without an account too and then stays in the browser.
- `firestore.rules` lets each person read and write only their own progress. Deploy it with `firebase deploy --only firestore:rules`.
- `node serve.js` previews locally: `/web/` is the GitHub version. Add `?emu` and run `firebase emulators:start --only auth,firestore` to test sign-in without touching real accounts.
- `node check.js` checks the quiz, drill and exam content.
