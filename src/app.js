(() => {
"use strict";

/* ---------- helpers ---------- */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
const shuffle = a => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
const pct = (a, b) => b ? Math.round(100 * a / b) : 0;
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const strip = s => { const d = document.createElement("div"); d.innerHTML = s; return d.textContent.replace(/\s+/g, " ").trim(); };
const plain = s => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
const flat = s => plain(s).replace(/['’‘ʼ]/g, "");
const isPhone = () => window.matchMedia("(max-width: 860px)").matches;
const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
function revealFeedback(el) { if (el && isPhone()) el.scrollIntoView({ block: "nearest", behavior: reduced() ? "auto" : "smooth" }); }
function topOfPane(root) { if (!isPhone()) return; const r = root.getBoundingClientRect(); if (r.top < 60) window.scrollTo({ top: window.scrollY + r.top - 80, behavior: "auto" }); }
const art = (id, cls = "", fill = "") => `<svg class="${cls}" viewBox="0 0 ${id === "bow" ? "200 152" : "28 25"}" aria-hidden="true"${fill ? ` fill="${fill}"` : ""}><use href="#${id}"/></svg>`;

/* ---------- subjects ---------- */
const byId = (list, id) => list.find(c => c.id === id);
const lingChapters = [ANIMALS_CHAPTER];
CHAPTERS.forEach(c => { lingChapters.push(c); if (c.id === "phonetics") lingChapters.push(byId(LING_NEW, "vowels")); });
lingChapters.push(byId(LING_NEW, "syntax"), byId(LING_NEW, "examskills"));
const SUBJECTS = [
  { id: "ling", title: "Linguistics", blurb: "Phonetics, phonology, morphology and syntax, plus animal communication, word formation and etymology.", chapters: lingChapters },
  { id: "cult", title: "Global Cultures", blurb: "Mesopotamia, Egypt, China, Greece and the Islamic world, with the key ideas for the short questions.", chapters: [...CULT_NEW, ...CULT_CHAPTERS] },
  { id: "read", title: "Extensive Reading", blurb: "Two Tolstoy stories: How Much Land Does a Man Need? and Three Questions.", chapters: READ_CHAPTERS },
  { id: "comp", title: "Composition", blurb: "Building an essay, linking ideas, and arguing a position.", chapters: COMP_CHAPTERS },
  { id: "speak", title: "Public Speaking", blurb: "Informative and argumentative speeches, from outline to delivery.", chapters: SPEAK_CHAPTERS },
  { id: "fr", title: "Français", blurb: "L'équilibre intérieur, classes et fonctions, conjugaison, texte argumentatif.", chapters: FR_CHAPTERS }
];
const SUBJ = {}, CH = {}, PAPER = {};
SUBJECTS.forEach(s => { SUBJ[s.id] = s; s.papers = PAPERS.filter(p => p.subject === s.id); s.chapters.forEach((c, i) => { c.n = i + 1; c.subject = s.id; CH[c.id] = c; }); });
PAPERS.forEach(p => { PAPER[p.id] = p; });
const ALL = { id: "all", title: "all subjects", chapters: SUBJECTS.flatMap(s => s.chapters) };

/* ---------- storage (best effort) ---------- */
// Each key also keeps the time it last changed, so two devices can be merged key by key.
const store = (() => {
  const KEY = "ling-study-kit-v1", TKEY = KEY + ":t"; let mem = {}, times = {}, ok = false; const subs = [];
  try { mem = JSON.parse(localStorage.getItem(KEY)) || {}; times = JSON.parse(localStorage.getItem(TKEY)) || {}; ok = true; } catch (e) { ok = false; }
  const save = () => { if (ok) { try { localStorage.setItem(KEY, JSON.stringify(mem)); localStorage.setItem(TKEY, JSON.stringify(times)); } catch (e) {} } };
  return {
    get: (k, d) => (k in mem && mem[k] !== undefined ? mem[k] : d),
    set: (k, v) => { if (v === undefined) delete mem[k]; else mem[k] = v; times[k] = Date.now(); save(); subs.forEach(f => f(k)); },
    persistent: () => ok,
    dump: () => JSON.parse(JSON.stringify({ data: mem, t: times })),
    replace: ({ data, t }) => { mem = JSON.parse(JSON.stringify(data || {})); times = JSON.parse(JSON.stringify(t || {})); save(); },
    onSet: f => subs.push(f)
  };
})();

/* a bow sticker for every day she practises */
const dayKey = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
document.addEventListener("click", e => {
  if (!e.target.closest(".opt, .mitem.def, .fc-actions .btn, .grade .btn, #ccheck, #tcheck, .pcheck")) return;
  const days = store.get("days", []), t = dayKey(new Date());
  if (!days.includes(t)) store.set("days", [...days, t].slice(-60));
}, true);


/* ---------- moving progress: merging two copies, and the code that carries it between sites ---------- */
/* ---------- merging two copies of progress ---------- */
const BEST = /^(q|d|m|pb):/;                // best scores and finished matches only go up
const RANK = { k: 3, g: 3, p: 2, a: 1, m: 1 }; // known / got it beats learning / missed
function better(a, b) {
  if (a === undefined) return b; if (b === undefined) return a;
  if (typeof a === "number" && typeof b === "number") return Math.max(a, b);
  if (typeof a === "string" && typeof b === "string" && (RANK[a] || RANK[b])) return (RANK[a] || 0) >= (RANK[b] || 0) ? a : b;
  const sa = JSON.stringify(a), sb = JSON.stringify(b);
  return sa.length !== sb.length ? (sa.length > sb.length ? a : b) : (sa >= sb ? a : b);
}
function merge(L, R) {
  const data = {}, t = {};
  const keys = new Set([...Object.keys(L.data), ...Object.keys(L.t), ...Object.keys(R.data), ...Object.keys(R.t)]);
  for (const k of keys) {
    const a = L.data[k], b = R.data[k], ta = L.t[k] || 0, tb = R.t[k] || 0; let v;
    if (k === "days") v = [...new Set([...(Array.isArray(a) ? a : []), ...(Array.isArray(b) ? b : [])])].sort().slice(-60);
    else if (BEST.test(k) && a !== undefined && b !== undefined) v = typeof a === "number" && typeof b === "number" ? Math.max(a, b) : a === true || b === true ? true : better(a, b);
    else if (ta !== tb) v = ta > tb ? a : b;   // the newer change wins, a reset included
    else v = better(a, b);
    if (v !== undefined && !(k === "days" && !v.length)) data[k] = v;
    if (Math.max(ta, tb)) t[k] = Math.max(ta, tb);
  }
  return { data, t };
}
const canon = o => JSON.stringify(o, (k, v) => v && typeof v === "object" && !Array.isArray(v) ? Object.keys(v).sort().reduce((r, x) => (r[x] = v[x], r), {}) : v);
let toastTimer = null;
function toast(msg) {
  let t = $(".toast"); if (!t) { t = document.createElement("div"); t.className = "toast"; t.setAttribute("role", "status"); document.body.append(t); }
  t.textContent = msg; requestAnimationFrame(() => t.classList.add("show"));
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove("show"), 4600);
}
const NEW_SITE = "https://gtafanwrld.github.io/study-kit/";
const toB64 = u8 => { let s = ""; for (let i = 0; i < u8.length; i += 0x8000) s += String.fromCharCode.apply(null, u8.subarray(i, i + 0x8000)); return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""); };
const fromB64 = s => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/")), c => c.charCodeAt(0));
const squeeze = async (u8, how) => new Uint8Array(await new Response(new Blob([u8]).stream().pipeThrough(how)).arrayBuffer());
const realProgress = data => Object.keys(data).filter(k => k !== "last" && k !== "lastSubject" && k !== "days").length;
async function packProgress() {
  const u8 = new TextEncoder().encode(JSON.stringify(store.dump().data));
  return typeof CompressionStream === "function" ? "z." + toB64(await squeeze(u8, new CompressionStream("deflate-raw"))) : "j." + toB64(u8);
}
async function importCode(code) {
  code = String(code).replace(/\s+/g, "").replace(/^.*#import=/, "");
  let u8 = fromB64(code.slice(2));
  if (code.startsWith("z.")) u8 = await squeeze(u8, new DecompressionStream("deflate-raw")); else if (!code.startsWith("j.")) throw new Error("not a progress code");
  const data = JSON.parse(new TextDecoder().decode(u8));
  if (!data || typeof data !== "object" || Array.isArray(data)) throw new Error("not a progress code");
  store.replace(merge(store.dump(), { data, t: {} })); // what this device already has stays; the old site fills the gaps
  document.dispatchEvent(new Event("sk:imported"));
  window.StudyKit.reload();
  toast(document.body.dataset.sync && document.body.dataset.sync !== "off" ? "Your progress from the old site is here, and it's saving to your account." : "Your progress from the old site is here. Sign in to keep it on all your devices.");
  return realProgress(data);
}

// buttons that carry this browser's progress to the new site (old page only)
function wireMove(root) {
  const go = $$("[data-move-go]", root); if (!go.length) return;
  packProgress().then(code => {
    go.forEach(el => { el.href = NEW_SITE + "#import=" + code; el.removeAttribute("aria-disabled"); });
    $$("[data-move-copy]", root).forEach(b => b.onclick = () => {
      const note = $("[data-move-note]", b.closest("section, .acct-card"));
      const done = () => { b.textContent = "Copied!"; note.innerHTML = "Now open the new site, tap <b>Sign in</b>, then <b>Used the old Study Kit? Bring your progress</b>, and paste."; };
      const show = () => { note.innerHTML = `Copy all of this code, then paste it on the new site (<b>Sign in</b>, then <b>Used the old Study Kit? Bring your progress</b>):<textarea class="move-code" readonly rows="3">${code}</textarea>`; const t = $(".move-code", note); t.focus(); t.select(); };
      try { navigator.clipboard.writeText(code).then(done, show); } catch (e) { show(); }
    });
  }).catch(() => {});
}
// the old page only points to the new site: claude.ai can't redirect on its own, so this screen can't be closed
function movedScreen() {
  const has = realProgress(store.dump().data) > 0, d = document.createElement("dialog");
  d.className = "acct-dlg"; d.setAttribute("aria-labelledby", "mv-title");
  d.innerHTML = `<span class="tape" aria-hidden="true"></span><div class="acct-card moved-card">${art("bow", "moved-bow")}<h2 id="mv-title">Study Kit has moved</h2>
    <p class="acct-sub">This page isn't used any more. The new Study Kit has sign-in, so your progress follows you to your phone and laptop.${has ? " Tap below and your hearts, scores and answers come with you." : ""}</p>
    <a class="btn primary wide" data-move-go ${has ? 'aria-disabled="true"' : ""} href="${NEW_SITE}" target="_blank" rel="noopener">${has ? "Move my progress to the new site" : "Open the new Study Kit"}</a>
    ${has ? `<button class="btn wide" type="button" data-move-copy>Copy my progress code</button>` : ""}
    <p class="hint" data-move-note>New address: <span class="nowrap">gtafanwrld.github.io/study-kit</span></p></div>`;
  document.body.append(d);
  d.addEventListener("cancel", e => e.preventDefault());
  d.addEventListener("close", () => { if (!d.open) d.showModal(); }); // Escape can still close it in some browsers
  $("[data-move-go]", d).addEventListener("click", () => { $("[data-move-note]", d).innerHTML = "The new site opened in a new tab. Sign in there to keep your progress on every device. You can close this page."; });
  wireMove(d);
  d.showModal();
}

/* ---------- progress ---------- */
function chapterStats(c) {
  const known = c.cards.filter((_, i) => store.get(`c:${c.id}:${i}`) === "k").length;
  const quiz = store.get(`q:${c.id}`, null);
  const dBest = c.drills.map((_, i) => store.get(`d:${c.id}:${i}`, null)).filter(v => v !== null);
  const drill = dBest.length ? Math.round(dBest.reduce((a, b) => a + b, 0) / c.drills.length) : null;
  const examGot = c.exam.filter((_, i) => store.get(`e:${c.id}:${i}`) === "g").length;
  const parts = [known / c.cards.length, (quiz || 0) / 100, (drill || 0) / 100, examGot / c.exam.length];
  return { known, quiz, drill, examGot, overall: Math.round(100 * parts.reduce((a, b) => a + b, 0) / parts.length) };
}
function subjectStats(s) {
  const st = s.chapters.map(chapterStats);
  return { overall: Math.round(st.reduce((a, b) => a + b.overall, 0) / st.length), known: st.reduce((a, b) => a + b.known, 0) };
}
function totals(s) {
  return s.chapters.reduce((t, c) => ({ cards: t.cards + c.cards.length, quiz: t.quiz + c.quiz.length, drill: t.drill + c.drills.reduce((a, d) => a + (d.items ? d.items.length : 12), 0), exam: t.exam + c.exam.length }), { cards: 0, quiz: 0, drill: 0, exam: 0 });
}
const hearts = p => `<span class="hearts">${[0, 1, 2, 3, 4].map(i => art("heart", "", p >= i * 20 + 10 ? "#d93f74" : "#fbd3df")).join("")}<b>${p}%</b></span>`;

/* ---------- keyboard ---------- */
let keyHandler = null;
document.addEventListener("keydown", e => {
  if (e.key === "Escape" && !$("#sheet").hidden) { closeSheet(); return; }
  if (!keyHandler) return;
  const t = e.target;
  if (t && (t.tagName === "TEXTAREA" || t.tagName === "INPUT")) return;
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  keyHandler(e);
});

/*ENGINES*/

/* Type-the-answer drill. items: [prompt, "answer|other answer", why] */
const PRONOUN = /^(je |j'|tu |il |elle |on |nous |vous |ils |elles )/;
const tidy = (s, fr) => { let t = s.toLowerCase().replace(/[’`]/g, "'").replace(/[.,;!?]+$/g, "").replace(/\s+/g, " ").trim().normalize("NFC"); return fr ? t.replace(PRONOUN, "").trim() : t; };
const ACCENTS = ["é", "è", "ê", "à", "â", "ç", "î", "ï", "ô", "û", "ù", "œ"];
function insertAt(input, text) { const a = input.selectionStart ?? input.value.length, b = input.selectionEnd ?? a; input.value = input.value.slice(0, a) + text + input.value.slice(b); input.focus(); input.setSelectionRange(a + text.length, a + text.length); input.dispatchEvent(new Event("input", { bubbles: true })); }
function TypeDrill(root, drill, opts = {}) {
  let items, i, score, answered, missed;
  const first = it => it[1].split("|").join(" / ");
  function start(list) { items = list; i = 0; score = 0; answered = false; missed = []; render(); }
  function render() {
    if (i >= items.length) return renderEnd();
    root.innerHTML = `
      <p class="intro">${drill.intro}</p>
      <div class="qhead"><span>${i + 1} / ${items.length}</span><span>${score} correct</span></div>
      <div class="bar"><span style="width:${pct(i, items.length)}%"></span></div>
      <div class="prompt">${items[i][0]}</div>
      <form class="typebox"><label class="sr" for="tans">Your answer</label><input id="tans" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="${drill.fr ? "Ta réponse" : "Type your answer"}"><button class="btn primary" id="tcheck">Check</button></form>
      ${drill.fr ? `<div class="keys" aria-label="Accents">${ACCENTS.map(a => `<button type="button">${a}</button>`).join("")}</div>` : ""}
      <div class="feedback" id="tfb" aria-live="polite"></div>`;
    const input = $("#tans", root);
    $("form", root).onsubmit = e => { e.preventDefault(); if (answered) next(); else check(); };
    $$(".keys button", root).forEach(b => b.onclick = () => insertAt(input, b.textContent));
    if (i > 0 || !isPhone()) input.focus({ preventScroll: true });
  }
  function check() {
    const input = $("#tans", root), typed = tidy(input.value, drill.fr);
    if (!typed) { input.focus(); return; }
    answered = true;
    const it = items[i], good = it[1].split("|"), right = good.includes(typed);
    const accent = !right && good.some(g => plain(g) === plain(typed));
    if (right) score++; else missed.push(it);
    input.readOnly = true;
    $(".keys", root)?.remove(); $("#tcheck", root).hidden = true;
    $("#tfb", root).innerHTML = `<p class="${right ? "ok" : "no"}">${right ? "Correct." : accent ? `Almost, check the accents: ${first(it)}` : `Answer: ${first(it)}`}${it[2] ? ` <span class="why-inline">${it[2]}</span>` : ""}</p><button class="btn primary" id="tnext">Next <kbd>Enter</kbd></button>`;
    $(".qhead span:last-child", root).textContent = `${score} correct`;
    $("#tnext", root).onclick = next; $("#tnext", root).focus({ preventScroll: true }); revealFeedback($("#tfb", root));
  }
  function next() { i++; answered = false; render(); topOfPane(root); }
  function renderEnd() {
    const p = pct(score, items.length);
    if (opts.key && items.length === drill.items.length) { const best = store.get(opts.key, 0); if (p >= best) store.set(opts.key, p); if (opts.onChange) opts.onChange(); }
    root.innerHTML = `<div class="done-box"><div class="bigscore ${p >= 80 ? "good" : p >= 50 ? "warn" : "bad"}">${p}%</div><h3>${score} of ${items.length}</h3>
      ${missed.length ? `<div class="missed"><h4>Write these out once each</h4>${missed.map(it => `<div class="miss"><div>${it[0]}</div><div class="ans">${first(it)}</div>${it[2] ? `<div>${it[2]}</div>` : ""}</div>`).join("")}</div>` : `<p>No mistakes.</p>`}
      <div class="row">${missed.length ? `<button class="btn primary" id="tretry">Retry the ${missed.length} I missed</button>` : ""}<button class="btn" id="tagain">Run the full drill again</button></div></div>`;
    const r = $("#tretry", root); if (r) r.onclick = () => start(shuffle(missed));
    $("#tagain", root).onclick = () => start(shuffle(drill.items));
  }
  start(shuffle(drill.items));
  return null;
}

/* Whole exam paper: typed answers, worked answers, points and a timer */
let ticking = null;
function suggest(typed, key) {
  if (!typed.trim()) return false;
  if (key[0] === "=") return tidy(typed, true) === key.slice(1);
  const t = plain(typed).replace(/unvoiced/g, "voiceless"), parts = t.split(/[^a-z]+/).filter(Boolean);
  return key.split(" ").every(k => k.split("/").some(a => { const w = plain(a); return parts.some(p => p.startsWith(w)) || (parts.length >= 3 && t.includes(w)); }));
}
function Paper(root, p) {
  const K = "pp:" + p.id, st = { a: {}, m: {}, pick: {}, shown: {}, ...store.get(K, {}) };
  const save = () => store.set(K, st);
  const T = p.fr
    ? { check: "Vérifier mes réponses", show: "Voir la réponse", right: "Juste", wrong: "Faux", pts: "points", mine: "Tes points", pick: "Choisis une question", your: "Ta réponse", so: "pour l'instant", start: "Lancer le chrono", pause: "Pause", up: "Temps écoulé", blank: "pas de réponse" }
    : { check: "Check my answers", show: "Show the worked answer", right: "Right", wrong: "Wrong", pts: "points", mine: "Your points", pick: "Choose one question", your: "Your answer", so: "so far", start: "Start the timer", pause: "Pause", up: "Time is up", blank: "no answer" };
  const num = n => String(Math.round(n * 100) / 100);
  const units = () => p.sections.flatMap((s, si) => (s.choose ? [st.pick[si]] : s.items.map((_, i) => i)).flatMap(ii => { if (ii === undefined) return [null]; const it = s.items[ii]; return it.rows ? it.rows.map((_, r) => `${si}-${ii}-${r}`) : [`${si}-${ii}`]; }));
  const score = () => units().reduce((a, k) => a + (k && st.m[k] || 0), 0);

  root.innerHTML = `
    ${p.text ? `<article class="reading">${p.text}</article>` : ""}
    <div class="paperbar"><span><b id="clock"></b></span><span><b id="pscore"></b></span><button class="btn sm" id="pgo"></button></div>
    ${p.sections.map((s, si) => `<h2 class="psec">${s.title}<small>${num(s.pts)} ${T.pts}</small></h2>${s.choose ? `<p class="hint">${T.pick}</p><div class="pickq" id="pick-${si}"></div>` : ""}<div class="exam" id="sec-${si}">${s.choose ? "" : s.items.map((_, ii) => `<article class="eq" id="pi-${si}-${ii}"></article>`).join("")}</div>`).join("")}
    <div id="pend"></div>
    <div class="row"><button class="btn" id="preset">Clear this paper and start again</button></div>`;

  function item(si, ii) {
    const it = p.sections[si].items[ii], id = `${si}-${ii}`, el = $(`#pi-${id}`, root), shown = st.shown[id];
    if (it.rows) {
      el.innerHTML = `<div class="eq-q">${it.q}</div>${it.rows.map(([lab, ans, key], r) => {
        const k = `${id}-${r}`, set = /^\[.+,.+\]$/.test(lab) ? lab.slice(1, -1).split(",").map(x => x.trim()) : null, ok = st.m[k] > 0;
        return `<div class="prow"><label for="in-${k}"${/^\[/.test(lab) ? ' class="ipa"' : ""}>${lab}</label><input id="in-${k}" data-k="${k}" value="${esc(st.a[k] || "")}" autocomplete="off" autocapitalize="off" spellcheck="false" ${shown ? "readonly" : ""}>
        ${set && !shown ? `<div class="keys ipa" aria-label="Insert a sound">${set.map(x => `<button type="button" data-for="${k}">${x}</button>`).join("")}</div>` : ""}
        ${shown ? `<div class="ans"><span class="ipa">${ans}</span><button class="btn sm ${ok ? "good" : "bad"}" data-flip="${k}" aria-pressed="${ok}">${ok ? T.right : T.wrong} · ${num(ok ? it.each : 0)}</button></div>` : ""}</div>`; }).join("")}
        ${shown ? `<p class="hint">${p.fr ? "La correction automatique compare des mots-clés. Touche « Juste » ou « Faux » pour la changer." : "Marked automatically from key words. Tap Right or Wrong to change it."}</p>` : `<div class="row"><button class="btn primary pcheck">${T.check}</button></div>`}`;
      $$("input", el).forEach(x => x.oninput = () => { st.a[x.dataset.k] = x.value; save(); });
      $$(".keys button", el).forEach(b => b.onclick = () => { const x = $(`#in-${b.dataset.for}`, el); insertAt(x, (x.value && !/\s$/.test(x.value) ? " " : "") + b.textContent); });
      $$("[data-flip]", el).forEach(b => b.onclick = () => { const k = b.dataset.flip; st.m[k] = st.m[k] > 0 ? 0 : it.each; save(); item(si, ii); tally(); });
    } else {
      const step = it.pts > 6 ? 1 : .5;
      el.innerHTML = `<div class="eq-q">${it.q} <span class="marks">(${num(it.pts)} ${T.pts})</span></div>
        <template class="tutor-ref">${it.a}</template><label class="sr" for="in-${id}">${T.your}</label><textarea id="in-${id}" rows="${it.lines || (it.pts >= 8 ? 10 : it.pts >= 3 ? 5 : 2)}" placeholder="${T.your}">${esc(st.a[id] || "")}</textarea>
        ${shown ? `<div class="model">${it.a}</div><div class="grade"><span>${T.mine}</span><span class="step"><button aria-label="Less" data-d="-1">−</button><b aria-live="polite">${num(st.m[id] || 0)} / ${num(it.pts)}</b><button aria-label="More" data-d="1">+</button></span></div>` : `<div class="row"><button class="btn primary pcheck">${T.show}</button></div>`}`;
      $("textarea", el).oninput = e => { st.a[id] = e.target.value; save(); };
      el.dataset.pts = it.pts;
      el._tutor = pts => { st.shown[id] = true; st.m[id] = Math.max(0, Math.min(it.pts, Math.round(pts / step) * step)); save(); item(si, ii); tally(); };
      $$(".step button", el).forEach(b => b.onclick = () => { st.m[id] = Math.max(0, Math.min(it.pts, (st.m[id] || 0) + step * b.dataset.d)); save(); $(".step b", el).textContent = `${num(st.m[id])} / ${num(it.pts)}`; tally(); });
    }
    const c = $(".pcheck", el);
    if (c) c.onclick = () => { st.shown[id] = true; if (it.rows) it.rows.forEach((row, r) => { const k = `${id}-${r}`; st.m[k] = suggest(st.a[k] || "", row[2]) ? it.each : 0; }); else st.m[id] = st.m[id] || 0; save(); item(si, ii); tally(); };
  }
  function picker(si) {
    $(`#pick-${si}`, root).innerHTML = p.sections[si].items.map((it, ii) => `<button class="opt ${st.pick[si] === ii ? "on" : ""}" data-i="${ii}" aria-pressed="${st.pick[si] === ii}">${it.q}</button>`).join("");
    $$(`#pick-${si} .opt`, root).forEach(b => b.onclick = () => { st.pick[si] = +b.dataset.i; save(); picker(si); tally(); });
    const ii = st.pick[si];
    $(`#sec-${si}`, root).innerHTML = ii === undefined ? "" : `<article class="eq" id="pi-${si}-${ii}"></article>`;
    if (ii !== undefined) item(si, ii);
  }
  function tally() {
    const all = units(), s = score(), done = all.every(k => k && k in st.m);
    $("#pscore", root).textContent = `${num(s)} / ${p.total}`;
    if (done) store.set("pb:" + p.id, Math.max(s, store.get("pb:" + p.id, 0)));
    const g = s / p.total, box = $("#pend", root);
    const html = done ? `<div class="done-box"><div class="bigscore ${g >= .7 ? "good" : g >= .5 ? "warn" : "bad"}">${num(s)} / ${p.total}</div><h3>${p.fr ? "Copie terminée" : "Paper finished"}</h3><p>${g >= .7 ? (p.fr ? "Très bien. Relis seulement ce que tu as manqué." : "Lovely work. Go back over the points you lost.") : (p.fr ? "Revois les chapitres où tu as perdu des points, puis recommence." : "Revisit the chapters where you lost points, then take it again.")}</p></div>` : "";
    if (box.dataset.h !== html) { box.dataset.h = html; box.innerHTML = html; }
  }
  p.sections.forEach((s, si) => s.choose ? picker(si) : s.items.forEach((_, ii) => item(si, ii)));
  tally();

  let left = p.time * 60, end = 0;
  const show = () => { $("#clock", root).textContent = left <= 0 ? T.up : left >= 3600 ? `${Math.floor(left / 3600)}:${String(Math.floor(left / 60) % 60).padStart(2, "0")}:${String(left % 60).padStart(2, "0")}` : `${Math.floor(left / 60)}:${String(left % 60).padStart(2, "0")}`; $("#pgo", root).textContent = ticking ? T.pause : T.start; $("#pgo", root).hidden = left <= 0; };
  $("#pgo", root).onclick = () => {
    if (ticking) { clearInterval(ticking); ticking = null; }
    else { end = Date.now() + left * 1000; ticking = setInterval(() => { left = Math.max(0, Math.round((end - Date.now()) / 1000)); if (!left) { clearInterval(ticking); ticking = null; } show(); }, 500); }
    show();
  };
  show();
  $("#preset", root).onclick = e => { const b = e.target; if (!b.dataset.armed) { b.dataset.armed = "1"; b.textContent = "Tap again to clear every answer"; b.classList.add("danger"); return; } store.set(K, undefined); route(); };
}

/* ---------- chrome ---------- */
const MODES = [["notes", "Notes", "Notes"], ["cards", "Flashcards", "Cards"], ["quiz", "Quiz", "Quiz"], ["drills", "Drills", "Drills"], ["match", "Match", "Match"], ["exam", "Exam practice", "Exam"]];
const ICONS = {
  notes: '<path d="M6 4h9l3 3v13H6z M9 10h6 M9 14h6"/>',
  cards: '<path d="M4 7h12v13H4z M8 4h12v13"/>',
  quiz: '<circle cx="12" cy="12" r="9"/><path d="M9.500 9.500a2.500 2.500 0 1 1 3.500 2.300c-.6.3-1 .9-1 1.600V14 M12 17.500v.01"/>',
  drills: '<path d="M13 3 5 14h6l-1 7 8-11h-6z"/>',
  match: '<path d="M9 15 15 9 M10.500 6.500l1-1a4 4 0 0 1 5.700 5.700l-1 1 M13.500 17.500l-1 1a4 4 0 0 1-5.700-5.700l1-1"/>',
  exam: '<path d="M4 20h4L19 9l-4-4L4 16z M13.500 6.500l4 4"/>',
  menu: '<path d="M4 7h16 M4 12h16 M4 17h16"/>', home: '<path d="M4 11 12 4l8 7 M6 10v10h12V10"/>', search: '<circle cx="11" cy="11" r="6.500"/><path d="m16 16 5 5"/>', user: '<circle cx="12" cy="8.500" r="3.800"/><path d="M4.500 20c.8-4 3.800-6 7.500-6s6.700 2 7.500 6"/>',
  ling: '<path d="M4 5h16v11h-9l-4 4v-4H4z M9.300 9.200c1-1 5-1 5 1.300 0 3-5 3.300-5 1.300 0-.8.9-1.300 4.900-1.300"/>',
  cult: '<path d="M3 20 11 5l8 15z M11 5l3 15 M19 20h2 M17 8.500a2 2 0 1 0 .01 0"/>',
  read: '<path d="M12 7c-2-2-5-2.500-8-2v13c3-.5 6 0 8 2 2-2 5-2.500 8-2V5c-3-.5-6 0-8 2z M12 7v13"/>',
  comp: '<path d="M5 19c1-7 5-13 14-14-1 8-6 12-12 12 M5 19 13 11"/>',
  speak: '<path d="M12 3a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3z M6 11a6 6 0 0 0 12 0 M12 17v4 M9 21h6"/>',
  fr: '<path d="M12 3v3 M12 6c-1 6-3 11-6 15 M12 6c1 6 3 11 6 15 M9.800 13h4.400 M8 17h8 M4.500 21h3 M16.500 21h3"/>'
};
const icon = (m, cls = "ico") => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[m]}</svg>`;
const main = $("#main");
const drillPick = {};
let current = { subject: store.get("lastSubject", "ling"), chapter: null, mode: null }, jump = null;
if (!SUBJ[current.subject]) current.subject = "ling";

function navHtml(activeId) {
  return `<nav class="nav" aria-label="Subjects and chapters"><a class="navhome ${activeId === "home" ? "on" : ""}" href="#home">${icon("home")} Home</a>${SUBJECTS.map(s => `
    <details data-s="${s.id}" ${s.id === current.subject ? "open" : ""}><summary><span class="tile">${icon(s.id)}</span>${s.title}</summary>
      <a class="navch ${activeId === s.id ? "on" : ""}" href="#${s.id}"><span class="n">${art("heart", "", "#e26a92")}</span>Overview</a>
      ${s.chapters.map(c => `<a class="navch ${activeId === c.id ? "on" : ""}" href="#${c.id}-${activeId === c.id && current.mode ? current.mode : "notes"}"><span class="n">${c.n}</span><span>${c.title}</span><span class="mini"><span data-ch="${c.id}" style="width:${chapterStats(c).overall}%"></span></span></a>`).join("")}
      <div class="navsub">Exams</div>
      ${s.papers.map(p => `<a class="navch ${activeId === p.id ? "on" : ""}" href="#${p.id}-paper"><span class="n">${icon("exam")}</span><span>${p.title}</span></a>`).join("")}
    </details>`).join("")}</nav>`;
}
// opening one subject closes the others
function wireNav(root) { $$("details", root).forEach(d => d.ontoggle = () => { if (d.open) $$("details", root).forEach(x => { if (x !== d) x.open = false; }); }); }
function refreshNav() { $$("[data-ch]").forEach(el => { el.style.width = chapterStats(CH[el.dataset.ch]).overall + "%"; }); }

function renderChrome(activeId, title, sub) {
  if (activeId === "home") delete main.dataset.s; else main.dataset.s = current.subject;
  $("#rail").innerHTML = `<a class="brand" href="#home">${art("bow")}<span>Study Kit</span></a><div class="acct-slot"></div>${navHtml(activeId)}`;
  wireNav($("#rail"));
  $("#topbar").innerHTML = `<button class="tb-btn" id="openSheet" aria-expanded="false" aria-controls="sheet">${icon("menu")}Menu</button>
    <div class="tb-title">${sub ? `<small>${sub}</small>` : ""}<b>${title}</b></div><a class="tb-btn icon" href="#home" aria-label="Home">${icon("home")}</a>`;
  $("#openSheet").onclick = openSheet;
  const bar = $("#modebar"), c = current.chapter && CH[current.chapter];
  bar.hidden = !c; document.body.classList.toggle("has-modebar", !!c);
  if (c) bar.dataset.s = c.subject;
  bar.innerHTML = c ? MODES.map(([m, , short]) => `<a href="#${c.id}-${m}" class="${m === current.mode ? "on" : ""}" ${m === current.mode ? 'aria-current="page"' : ""}>${icon(m)}<span>${short}</span></a>`).join("") : "";
  $("#sheet-body").innerHTML = `<div class="acct-slot"></div>${navHtml(activeId)}`; wireNav($("#sheet-body"));
}
function openSheet() {
  const sh = $("#sheet"); sh.hidden = false; document.body.classList.add("sheet-open"); $("#openSheet").setAttribute("aria-expanded", "true");
  requestAnimationFrame(() => { sh.classList.add("open"); const on = $("#sheet .navch.on"); if (on) on.scrollIntoView({ block: "center" }); $("#sheet-close").focus({ preventScroll: true }); });
}
function closeSheet() {
  const sh = $("#sheet"); sh.classList.remove("open"); document.body.classList.remove("sheet-open");
  const b = $("#openSheet"); if (b) { b.setAttribute("aria-expanded", "false"); b.focus({ preventScroll: true }); }
  setTimeout(() => { sh.hidden = true; }, reduced() ? 0 : 200);
}
$("#sheet-close").onclick = closeSheet;
$("#sheet-backdrop").onclick = closeSheet;
$("#sheet").addEventListener("click", e => { if (e.target.closest("a")) closeSheet(); });

/* hearts fall for a score of 80% or more */
let opened = 0; // reopening a finished paper is not a new score
new MutationObserver(list => {
  if (reduced() || Date.now() - opened < 500 || !list.some(m => [...m.addedNodes].some(n => n.nodeType === 1 && (n.matches(".bigscore.good") || n.querySelector(".bigscore.good"))))) return;
  for (let i = 0; i < 16; i++) {
    const d = document.createElement("div"); d.className = "falling";
    d.style.cssText = `left:${4 + Math.random() * 90}vw;--dx:${Math.random() * 120 - 60}px;--r:${Math.random() * 300 - 150}deg;animation-delay:${Math.random() * .8}s`;
    d.innerHTML = i % 4 ? art("heart", "", ["#f79dba", "#d93f74", "#ddcdf7"][i % 3]) : art("bow");
    document.body.append(d); setTimeout(() => d.remove(), 3600);
  }
}).observe(main, { childList: true, subtree: true });

/* ---------- views ---------- */
function allCards(s, filter) {
  const out = [];
  s.chapters.forEach(c => c.cards.forEach((cd, i) => { const key = `c:${c.id}:${i}`; if (!filter || filter(key)) out.push({ front: cd[0], back: cd[1], key, label: c.title }); }));
  return out;
}
const paperRow = p => { const b = store.get("pb:" + p.id, null); return `<a class="paper" href="#${p.id}-paper" data-s="${p.subject}"><span class="tile">${icon("exam")}</span><span><h3>${p.title}</h3><small>${SUBJ[p.subject].title} · ${p.kind === "past" ? "real questions" : "new questions"} · ${p.time}&nbsp;min</small></span><span class="best">${b === null ? "" : `${Math.round(b * 100) / 100}/${p.total}`}</span></a>`; };

let index = null;
function search(q) {
  const box = $("#results"), words = flat(q).split(/\s+/).filter(Boolean);
  if (!words.length || flat(q).trim().length < 2) { box.innerHTML = ""; return; }
  index = index || ALL.chapters.flatMap(c => [...c.notes.map(([t, d], i) => ({ c, mode: "notes", i, t: strip(t), d: strip(d) })), ...c.cards.map(([t, d]) => ({ c, mode: "cards", i: null, t: strip(t), d: strip(d) }))].map(x => ({ ...x, pt: flat(x.t), pd: flat(x.d) })));
  const hits = index.filter(x => words.every(w => x.pt.includes(w) || x.pd.includes(w))).map(x => ({ ...x, r: (words.every(w => x.pt.includes(w)) ? 0 : 2) + (x.mode === "notes" ? 0 : 1) })).sort((a, b) => a.r - b.r).slice(0, 10);
  box.innerHTML = hits.length ? hits.map(x => `<a href="#${x.c.id}-${x.mode}" ${x.i === null ? "" : `data-jump="${x.i}"`}><b>${esc(x.t)}</b> ${esc(x.d.length > 120 ? x.d.slice(0, 118) + "…" : x.d)}<br><small>${SUBJ[x.c.subject].title} · ${x.c.title} · ${x.mode === "notes" ? "note" : "flashcard"}</small></a>`).join("") : `<p class="hint">Nothing found. Try a shorter word.</p>`;
  $$("[data-jump]", box).forEach(a => a.onclick = () => { jump = +a.dataset.jump; });
}

function viewHome() {
  current.chapter = null; current.mode = null; renderChrome("home", "Study Kit"); keyHandler = null;
  const last = store.get("last", null), lc = last && CH[last.split("-")[0]], lm = lc && MODES.find(m => m[0] === last.split("-")[1]);
  const days = store.get("days", []), now = new Date(), mon = new Date(now.getFullYear(), now.getMonth(), now.getDate() - (now.getDay() + 6) % 7);
  const learning = allCards(ALL, k => store.get(k) === "a").length;
  const sum = totals(ALL);
  main.innerHTML = `
    ${BUILD === "artifact" ? `<section class="moved" id="moved"><span class="tape" aria-hidden="true"></span>
      <h2>Study Kit has a new home</h2>
      <p>Same notes and quizzes, now with sign-in, so your progress follows you to your phone and laptop.${realProgress(store.dump().data) ? " Your hearts and scores from this page come along." : ""}</p>
      <div class="cta">${realProgress(store.dump().data) ? `<a class="btn primary" data-move-go aria-disabled="true" href="${NEW_SITE}" target="_blank" rel="noopener">Move my progress to the new site</a><button class="btn" type="button" data-move-copy>Copy my progress code</button>` : `<a class="btn primary" href="${NEW_SITE}" target="_blank" rel="noopener">Open the new Study Kit</a>`}</div>
      <p class="hint" data-move-note>The new address is <span class="nowrap">gtafanwrld.github.io/study-kit</span>. This page keeps working too.</p></section>` : ""}
    <section class="hero"><div>
      <h1>Study Kit</h1>
      <p class="lede">Notes, flashcards, quizzes and past papers for your six subjects: ${sum.quiz} quiz questions and ${sum.cards} cards. <span class="acct-lede">Your progress saves in this browser.</span></p>
      <div class="cta">${lc && lm ? `<a class="btn primary" href="#${last}">Keep going: ${lc.title}</a>` : `<a class="btn primary" href="#ling">Start with Linguistics</a>`}<a class="btn" href="#all-mixed-quiz">10 quick questions</a>${learning ? `<a class="btn" href="#all-review">${learning} card${learning === 1 ? "" : "s"} to relearn</a>` : ""}</div>
      <ul class="week" aria-label="Days you practised this week">${["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((n, i) => { const k = dayKey(new Date(mon.getFullYear(), mon.getMonth(), mon.getDate() + i)), got = days.includes(k); return `<li class="${got ? "got" : ""} ${k === dayKey(now) ? "today" : ""}"><i>${got ? art("bow") : ""}</i>${n}${got ? '<span class="sr"> practised</span>' : ""}</li>`; }).join("")}</ul>
      ${store.persistent() ? "" : `<p class="hint">This browser blocks storage, so progress resets when you close the page.</p>`}
    </div>${HERO}</section>
    <div class="find">${icon("search")}<label class="sr" for="q">Search your notes</label><input id="q" type="search" placeholder="Search your notes and cards" autocomplete="off"><div class="results" id="results" aria-live="polite"></div></div>
    <h2 class="sec">${art("bow")}Subjects</h2>
    <section class="subjects">${SUBJECTS.map(s => { const t = totals(s); return `<a class="subj" href="#${s.id}" data-s="${s.id}"><span class="lace"></span><span class="tile">${icon(s.id)}</span>${art("bow", "bow")}
      <h3>${s.title}</h3><p>${s.blurb}</p><span class="count">${s.chapters.length} chapters · ${t.quiz} quiz questions · ${s.papers.length} exam${s.papers.length === 1 ? "" : "s"}</span>${hearts(subjectStats(s).overall)}</a>`; }).join("")}</section>
    <h2 class="sec">${art("bow")}Past papers</h2>
    <section class="papers">${PAPERS.filter(p => p.kind === "past").map(paperRow).join("")}</section>
    <h2 class="sec">${art("bow")}Practice exams</h2>
    <section class="papers">${PAPERS.filter(p => p.kind !== "past").map(paperRow).join("")}</section>
    <p class="foot">Made from your notes, handouts and past papers. When a chapter goes beyond them, a line at the top of its notes says so. Answers to past papers are worked out here, so check any doubt with your teacher.</p>`;
  $("#q").oninput = e => search(e.target.value);
  wireMove(main);
}

function viewSubject(id) {
  const s = SUBJ[id]; current = { subject: id, chapter: null, mode: null }; store.set("lastSubject", id); renderChrome(id, s.title); keyHandler = null;
  const t = totals(s), st = subjectStats(s), learning = allCards(s, k => store.get(k) === "a").length, listed = id === "ling" || id === "cult";
  main.innerHTML = `
    <section class="sub-head"><p class="crumb"><a href="#home">All subjects</a></p>
      <div class="sub-top"><div><h1><span class="mark">${s.title}</span></h1><p class="lede">${s.blurb}</p>
      <div class="stats"><div><b>${st.known}/${t.cards}</b>cards known</div><div><b>${t.quiz}</b>quiz questions</div><div><b>${t.drill}</b>drill items</div></div><div style="margin-top:14px">${hearts(st.overall)}</div></div>${art("bow", "bow")}</div></section>
    <h2 class="sec">Chapters</h2>${listed ? `<p class="hint" style="margin:-8px 0 14px">A heart marks the topics on your exam list.</p>` : ""}
    <div class="grid">${s.chapters.map(c => { const cs = chapterStats(c); return `<a class="card" href="#${c.id}-notes"><span class="top"><span class="tag">${c.n} · ${c.area}</span>${listed && ON_LIST.includes(c.id) ? `<span class="tag list">${art("heart", "", "#d93f74")}On your list</span>` : ""}</span>
      <h3>${c.title}</h3><p>${c.blurb}</p><span class="nums"><span>Cards <b>${cs.known}/${c.cards.length}</b></span><span>Quiz <b>${cs.quiz === null ? "not yet" : cs.quiz + "%"}</b></span><span>Exam <b>${cs.examGot}/${c.exam.length}</b></span></span><span class="mini"><span style="width:${cs.overall}%"></span></span></a>`; }).join("")}</div>
    <h2 class="sec">Exams</h2><div class="papers">${s.papers.map(paperRow).join("")}</div>
    <h2 class="sec">Mixed practice</h2>
    <div class="grid">
      <a class="card" href="#${id}-mixed-quiz"><h3>Mixed quiz</h3><p>20 random questions from every chapter.</p></a>
      <a class="card" href="#${id}-review"><h3>Still learning</h3><p>${learning ? `${learning} card${learning === 1 ? "" : "s"} you marked “still learning”.` : "Cards you mark “still learning” collect here."}</p></a>
      <a class="card" href="#${id}-mock"><h3>Written questions</h3><p>One exam question from each chapter, with model answers.</p></a>
      <a class="card" href="#${id}-all-cards"><h3>All flashcards</h3><p>All ${t.cards} cards, shuffled.</p></a>
    </div>
    <div class="export"><div><h3>Take the cards to Anki or Quizlet</h3><p>Copies all ${t.cards} cards as tab-separated text. Paste it into Quizlet's import box, or into a .txt file for Anki.</p></div><button class="btn" id="copydeck">Copy all cards</button></div>`;
  $("#copydeck").onclick = async e => {
    const txt = allCards(s).map(c => `${strip(c.front)}\t${strip(c.back)}\t${c.label}`).join("\n");
    try { await navigator.clipboard.writeText(txt); e.target.textContent = "Copied"; }
    catch (err) { const ta = document.createElement("textarea"); ta.value = txt; ta.className = "copybox"; e.target.closest(".export").after(ta); ta.select(); e.target.textContent = "Select all and copy the box below"; }
  };
}

function viewChapter(id, mode) {
  const c = CH[id], s = SUBJ[c.subject], idx = s.chapters.indexOf(c), prev = s.chapters[idx - 1], next = s.chapters[idx + 1];
  current = { subject: s.id, chapter: id, mode }; store.set("lastSubject", s.id); store.set("last", `${id}-${mode}`);
  renderChrome(id, c.title, `${s.title} · ${c.n} of ${s.chapters.length}`);
  main.innerHTML = `
    <section class="ch-head ${mode === "notes" ? "" : "practice"}"><p class="crumb"><a href="#${s.id}">${s.title}</a> Chapter ${c.n} of ${s.chapters.length} <span class="tag">${c.area}</span></p>
      <h1><span class="mark">${c.title}</span></h1>${mode === "notes" ? `<p class="lede">${c.blurb}</p>` : ""}
      <nav class="tabs" aria-label="Study modes">${MODES.map(([m, label]) => `<a href="#${id}-${m}" class="${m === mode ? "on" : ""}" ${m === mode ? 'aria-current="page"' : ""}>${icon(m)}${label}</a>`).join("")}</nav></section>
    <section id="pane" class="pane" ${s.id === "fr" ? 'lang="fr"' : ""}></section>
    <nav class="pager" aria-label="Chapters">${prev ? `<a href="#${prev.id}-${mode}"><small>Previous</small>${prev.title}</a>` : "<span></span>"}${next ? `<a class="nx" href="#${next.id}-${mode}"><small>Next</small>${next.title}</a>` : "<span></span>"}</nav>`;
  const pane = $("#pane"), done = { onChange: refreshNav };
  keyHandler = null;
  if (mode === "notes") {
    pane.innerHTML = `
      ${c.source ? `<p class="from">${c.source}</p>` : ""}
      ${c.watch.length ? `<aside class="slip"><h3>Careful here</h3><p>Slips in the notes or readings, and spots where marks get lost.</p><ul>${c.watch.map(w => `<li>${w}</li>`).join("")}</ul></aside>` : ""}
      <div class="notebar"><span class="hint">${c.notes.length} notes</span><button class="btn sm" id="cover" aria-pressed="false">Cover the notes and test me</button></div>
      <dl class="notes">${c.notes.map(([t, d]) => `<div class="nrow"><dt>${t}</dt><dd>${d}</dd></div>`).join("")}</dl>
      ${c.id === "phonetics" ? consonantTable() : ""}
      <div class="next-steps"><span>Now practise:</span>${MODES.slice(1).map(([m, l]) => `<a class="btn sm" href="#${id}-${m}">${l}</a>`).join("")}</div>`;
    const dl = $(".notes", pane), cv = $("#cover", pane), rows = $$("dd", dl);
    const reveal = dd => { if (dl.classList.contains("cover")) dd.classList.toggle("show"); };
    cv.onclick = () => { const on = dl.classList.toggle("cover"); cv.setAttribute("aria-pressed", on); cv.textContent = on ? "Uncover the notes" : "Cover the notes and test me"; rows.forEach(dd => { dd.classList.remove("show"); if (on) { dd.tabIndex = 0; dd.setAttribute("role", "button"); dd.setAttribute("aria-label", "Covered note. Say it, then press Enter to check."); } else { dd.removeAttribute("tabindex"); dd.removeAttribute("role"); dd.removeAttribute("aria-label"); } }); };
    rows.forEach(dd => { dd.onclick = () => { reveal(dd); dd.removeAttribute("aria-label"); }; dd.onkeydown = e => { if (dl.classList.contains("cover") && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); dd.onclick(); } }; });
  } else if (mode === "cards") {
    keyHandler = Flashcards(pane, c.cards.map((cd, i) => ({ front: cd[0], back: cd[1], key: `c:${id}:${i}` })), done);
  } else if (mode === "quiz") {
    keyHandler = Quiz(pane, c.quiz, { key: `q:${id}`, ...done });
  } else if (mode === "drills") {
    const di = Math.min(drillPick[id] || 0, c.drills.length - 1);
    pane.innerHTML = `${c.drills.length > 1 ? `<div class="chips">${c.drills.map((d, i) => { const b = store.get(`d:${id}:${i}`, null); return `<button class="chip ${i === di ? "on" : ""}" data-i="${i}" aria-pressed="${i === di}">${d.title}${b !== null ? ` <span class="best">${b}%</span>` : ""}</button>`; }).join("")}</div>` : `<h3 class="drilltitle">${c.drills[0].title}</h3>`}<div id="drill"></div>`;
    $$(".chip", pane).forEach(b => b.onclick = () => { drillPick[id] = +b.dataset.i; const x = $(".chips", pane).scrollLeft; viewChapter(id, "drills"); $(".chips").scrollLeft = x; });
    const d = c.drills[di], dEl = $("#drill", pane), o = { key: `d:${id}:${di}`, ...done };
    keyHandler = d.consonant ? ConsonantDrill(dEl, o) : d.order ? Order(dEl, d, o) : d.type ? TypeDrill(dEl, d, o) : Classify(dEl, d, o);
  } else if (mode === "match") {
    Match(pane, c.match, { key: `m:${id}`, ...done });
  } else {
    Exam(pane, c.exam.map((e, i) => ({ ...e, key: `e:${id}:${i}` })), done);
  }
}

function consonantTable() {
  const places = ["Bilabial", "Labiodental", "Dental", "Alveolar", "Postalveolar", "Palatal", "Velar", "Glottal"];
  const manners = ["Plosive", "Fricative", "Affricate", "Nasal", "Approximant"];
  const cell = (m, p) => CONSONANTS.filter(c => c[3] === m && c[2] === p).sort((a, b) => a[1] < b[1] ? 1 : -1).map(c => `<span class="${c[1] === "Voiced" ? "vd" : "vl"}" title="${c[1]}, as in ${c[4]}">${c[0]}</span>`).join(" ");
  return `<div class="ctable-wrap"><h3>English consonant chart</h3><p class="hint">In each pair, the left sound is voiceless and the right one is <span class="vd">voiced</span>. Swipe sideways on a phone.</p>
    <div class="scrollx"><table class="ctable ipa"><thead><tr><th></th>${places.map(p => `<th>${p}</th>`).join("")}</tr></thead><tbody>${manners.map(m => `<tr><th>${m}</th>${places.map(p => `<td>${cell(m, p)}</td>`).join("")}</tr>`).join("")}</tbody></table></div></div>`;
}

function viewMixed(sid, kind) {
  const all = sid === "all", s = all ? ALL : SUBJ[sid];
  current.chapter = null; current.mode = null; if (!all) current.subject = sid;
  const [t, sub] = { "mixed-quiz": [all ? "Quick questions" : "Mixed quiz", `${all ? 10 : 20} random questions from ${all ? "all six subjects" : `every ${s.title} chapter`}.`], review: ["Still learning", "Cards you marked “still learning”."], mock: ["Written questions", "One question per chapter. Write, reveal, then mark yourself."], "all-cards": ["All flashcards", "Every card, shuffled. Your marks count in each chapter too."] }[kind];
  renderChrome(all ? "home" : sid, t, all ? "" : s.title);
  main.innerHTML = `<section class="ch-head"><p class="crumb"><a href="#${all ? "home" : sid}">${all ? "Home" : s.title}</a></p><h1><span class="mark">${t}</span></h1><p class="lede">${sub}</p></section><section id="pane" class="pane"></section>`;
  const pane = $("#pane"), done = { onChange: refreshNav };
  keyHandler = null;
  if (kind === "mixed-quiz") {
    const pool = s.chapters.flatMap(c => c.quiz.map(q => ({ ...q, label: all ? `${SUBJ[c.subject].title} · ${c.title}` : c.title })));
    // for all subjects, deal from each subject in turn so every one shows up
    const deal = () => { const piles = shuffle(SUBJECTS).map(x => shuffle(x.chapters.flatMap(c => c.quiz.map(q => ({ ...q, label: `${x.title} · ${c.title}` }))))); return shuffle(Array.from({ length: 10 }, (_, i) => piles[i % piles.length].pop())); };
    keyHandler = Quiz(pane, pool, { sample: all ? deal : () => shuffle(pool).slice(0, 20) });
  } else if (kind === "review") {
    const items = allCards(s, k => store.get(k) === "a");
    if (!items.length) { pane.innerHTML = `<div class="done-box"><h3>Nothing here yet</h3><p>When you mark a flashcard “still learning”, it shows up here.</p><div class="row"><a class="btn primary" href="#${all ? "ling" : sid}-all-cards">Start with all flashcards</a></div></div>`; return; }
    keyHandler = Flashcards(pane, items, { order: "shuffle", ...done });
  } else if (kind === "all-cards") keyHandler = Flashcards(pane, allCards(s), { order: "shuffle", ...done });
  else Exam(pane, s.chapters.map(c => { const i = Math.floor(Math.random() * c.exam.length); return { ...c.exam[i], key: `e:${c.id}:${i}`, label: c.title }; }), done);
}

function viewPaper(id) {
  const p = PAPER[id], s = SUBJ[p.subject];
  current = { subject: s.id, chapter: null, mode: null }; store.set("lastSubject", s.id); renderChrome(id, p.title, s.title); keyHandler = null;
  main.innerHTML = `<section class="ch-head"><p class="crumb"><a href="#${s.id}">${s.title}</a> ${p.time} minutes, ${p.total} points</p><h1><span class="mark">${p.title}</span></h1><p class="lede" ${p.fr ? 'lang="fr"' : ""}>${p.intro}</p></section><section id="pane" class="pane" style="padding-top:0" ${p.fr ? 'lang="fr"' : ""}></section>`;
  Paper($("#pane"), p);
}

function route() {
  opened = Date.now();
  if (ticking) { clearInterval(ticking); ticking = null; }
  const h = location.hash.replace(/^#/, "");
  const m = h.match(/^([a-z]+)-(notes|cards|quiz|drills|match|exam)$/), mx = h.match(/^([a-z]+)-(mixed-quiz|review|mock|all-cards)$/), pp = h.match(/^([a-z]+)-paper$/);
  if (m && CH[m[1]]) viewChapter(m[1], m[2]);
  else if (mx && (SUBJ[mx[1]] || (mx[1] === "all" && /quiz|review/.test(mx[2])))) viewMixed(mx[1], mx[2]);
  else if (pp && PAPER[pp[1]]) viewPaper(pp[1]);
  else if (["mixed-quiz", "review", "mock", "all-cards"].includes(h)) viewMixed("ling", h);
  else if (SUBJ[h]) viewSubject(h);
  else viewHome();
  if (!$("#sheet").hidden) closeSheet();
  window.scrollTo(0, 0);
  if (jump !== null && current.mode === "notes") { const r = $$(".nrow")[jump]; if (r) { r.scrollIntoView({ block: "center" }); r.classList.add("flash"); } }
  jump = null;
  document.dispatchEvent(new Event("sk:chrome"));
}
window.addEventListener("hashchange", route);
// for the sign-in add-on: redraw after progress arrives from another device, without losing a half-done quiz
window.StudyKit = {
  store, icon, art, esc, merge, canon, toast, importCode,
  reload: () => { const y = window.scrollY; route(); window.scrollTo(0, y); },
  redraw: () => { if (!current.chapter && !/-(paper|mixed-quiz|review|mock|all-cards)$/.test(location.hash)) { const y = window.scrollY; route(); window.scrollTo(0, y); } else refreshNav(); }
};
let incoming = null;
if (/^#import=/.test(location.hash)) { incoming = location.hash.slice(8); history.replaceState(null, "", location.pathname + location.search + "#home"); }
route();
if (BUILD === "artifact") movedScreen();
if (incoming) importCode(incoming).catch(() => toast("That link didn't bring any progress. Try the copy-and-paste way instead."));
})();
