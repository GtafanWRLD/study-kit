// Builds the page from the untouched original plus src/. Run: node build.js
//   site/index.html  the claude.ai artifact (no sign-in)
//   docs/            the web version for GitHub Pages, with sign-in and sync (needs firebase-config.json)
const fs = require("fs");
const { DEFS, HERO } = require("./src/art.js");
const read = f => fs.readFileSync(f, "utf8").replace(/\r\n/g, "\n");
const lines = read("original.html").split("\n");
const at = (re, from = 0) => { const i = lines.findIndex((l, n) => n >= from && re.test(l)); if (i < 0) throw new Error("not found: " + re); return i; };

// old study content, word for word
const dataStart = at(/^const CONSONANTS/), dataEnd = at(/^<\/script>/, dataStart);
const oldData = lines.slice(dataStart, dataEnd).join("\n");
// old study engines, word for word
const eStart = at(/^\/\/ Flashcards\. items/), eEnd = at(/^\/\* -+ views -+ \*\//, eStart);
const engines = lines.slice(eStart, eEnd).join("\n");

const app = read("src/app.js").split("/*ENGINES*/");
if (app.length !== 2) throw new Error("engine slot");
const data = [oldData, read("src/content1.js"), read("src/content2.js"), read("src/content3.js"), "const HERO = " + JSON.stringify(HERO) + ";"].join("\n");

const page = web => `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="#fff1f5">
<title>Study Kit</title>
${web ? WEBHEAD : `<meta name="claude:search" content="A study website for six university subjects: Linguistics, Global Cultures, Extensive Reading, Composition, Public Speaking and French. It has notes you can cover, flashcards, quizzes, drills, matching games, and past papers with a timer and worked answers. It looks like a pink coquette notebook with graph paper, satin bows, pearls and highlighter marks. Also: exam revision app, flashcard deck, quiz site.">`}
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Andika:ital,wght@0,400;0,700;1,400;1,700&family=Borel&family=Caveat:wght@400;700&family=Noto+Sans:wght@400;700&display=swap" rel="stylesheet">
<style>
${read("src/style.css").trim()}
</style>
</head>
<body>
${DEFS}
<header id="topbar" class="topbar"></header>
<div class="shell">
  <aside id="rail" class="rail"></aside>
  <main id="main"></main>
</div>
<nav id="modebar" class="modebar" aria-label="Study modes" hidden></nav>
<div id="sheet" class="sheet" hidden>
  <div id="sheet-backdrop" class="sheet-backdrop"></div>
  <div class="sheet-panel" role="dialog" aria-modal="true" aria-label="Subjects">
    <div class="sheet-head"><b>Subjects</b><button id="sheet-close" class="tb-btn icon" aria-label="Close"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12 M18 6 6 18"/></svg></button></div>
    <div id="sheet-body"></div>
  </div>
</div>
<script>
const BUILD = "${web ? "web" : "artifact"}";
${data}
</script>
<script>
${app[0]}${engines}${app[1].trimEnd()}
</script>
${web ? `<script type="module" src="sync.js?v=${stamp}"></script>
<script type="module" src="tutor.js?v=${stamp}"></script>
` : ""}</body>
</html>
`;
const DESC = "Notes, flashcards, quizzes and past papers for Linguistics, Global Cultures, Extensive Reading, Composition, Public Speaking and French.";
const WEBHEAD = `<meta name="description" content="${DESC}">
<meta property="og:title" content="Study Kit">
<meta property="og:description" content="${DESC}">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ctext y='.9em' font-size='88'%3E%F0%9F%8E%80%3C/text%3E%3C/svg%3E">`;
const stamp = Date.now().toString(36);
// the claude.ai page now only points to the new site: no study content in it, so hiding the card leaves nothing to use
const movedPage = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="#fff1f5">
<title>Study Kit</title>
<meta name="claude:search" content="Study Kit has moved to gtafanwrld.github.io/study-kit, with sign-in. This page only moves progress saved here to the new site.">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Andika:ital,wght@0,400;0,700;1,400;1,700&family=Borel&family=Caveat:wght@400;700&family=Noto+Sans:wght@400;700&display=swap" rel="stylesheet">
<style>
${read("src/style.css").trim()}
.moved-page { box-sizing: border-box; min-height: 100vh; min-height: 100dvh; display: grid; place-items: center; padding: 32px 12px; }
.moved-wrap { position: relative; width: min(440px, 100%); }
.moved-card h1 { margin: 0 0 4px; font: 700 36px/1.1 var(--hand); color: var(--title); text-align: center; }
.moved-page [hidden] { display: none !important; }
</style>
</head>
<body>
${DEFS}
<main class="moved-page"><div class="moved-wrap"><span class="tape" aria-hidden="true"></span>
<div class="acct-card moved-card">
<svg class="moved-bow" viewBox="0 0 200 152" aria-hidden="true"><use href="#bow"/></svg>
<h1>Study Kit has moved</h1>
<p class="acct-sub" id="mv-sub">This page isn't used any more. The new Study Kit has sign-in, so your progress follows you to your phone and laptop.</p>
<a class="btn primary wide" data-move-go href="https://gtafanwrld.github.io/study-kit/" target="_blank" rel="noopener">Open the new Study Kit</a>
<button class="btn wide" type="button" data-move-copy hidden>Copy my progress code</button>
<p class="hint" data-move-note>New address: <span class="nowrap">gtafanwrld.github.io/study-kit</span></p>
</div></div></main>
<script>
${read("src/moved.js").trim()}
</script>
</body>
</html>
`;
fs.mkdirSync("site", { recursive: true });
fs.writeFileSync("site/index.html", movedPage);
fs.writeFileSync("site/full-backup.html", page(false)); // the whole old page, kept locally only, in case it's ever needed again
if (fs.existsSync("firebase-config.json")) {
  const cfg = JSON.parse(read("firebase-config.json"));
  for (const k of ["apiKey", "authDomain", "projectId", "appId"]) if (!cfg[k]) throw new Error("firebase-config.json needs " + k);
  const sync = read("src/sync.js");
  if (!sync.includes("/*FIREBASE_CONFIG*/null")) throw new Error("config slot");
  fs.mkdirSync("docs", { recursive: true });
  fs.writeFileSync("docs/index.html", page(true));
  fs.writeFileSync("docs/sync.js", sync.replace("/*FIREBASE_CONFIG*/null", () => JSON.stringify(cfg)));
  const tutor = read("src/tutor.js");
  if (!tutor.includes("/*FIREBASE_CONFIG*/null")) throw new Error("tutor config slot");
  fs.writeFileSync("docs/tutor.js", tutor.replace("/*FIREBASE_CONFIG*/null", () => JSON.stringify(cfg)));
  fs.writeFileSync("docs/.nojekyll", "");
  console.log("web version written to docs/");
}
for (const [name, html] of [["old page (moved only)", movedPage], ["full page", page(false)]]) {
  const scripts = [...html.matchAll(/<script>\n([\s\S]*?)<\/script>/g)].map(m => m[1]);
  new Function(scripts.join("\n")); // syntax check
  console.log("built", name + ":", html.length, "bytes,", scripts.length, "scripts parse");
}
