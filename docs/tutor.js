// Voice typing and a strict AI marker for written answers (web version only).
// Gemini runs through Firebase AI Logic on the free tier; App Check (reCAPTCHA) keeps bots out.
// Nothing loads until someone taps Speak or Check, so the page stays as light as before.
const CONFIG = {"apiKey":"AIzaSyACMh_pOgAR5YEa_LojkIoNqR-QhjctMcc","authDomain":"study-kit-io0po.firebaseapp.com","projectId":"study-kit-io0po","appId":"1:726269801669:web:489ec686832a27f7cdecac","messagingSenderId":"726269801669"};
const SITE_KEY = "6LdPY0ouAAAAAE2Rp0CEsjbE99oookjcc8duc2uL"; // public reCAPTCHA site key, made for this site
const V = "13.5.1", CDN = `https://www.gstatic.com/firebasejs/${V}/`;
// Flash-Lite answers in about a second on the free tier; the bigger free models took 30 s or more there.
// Both models mark at once: Flash (more careful) is used when it answers within MARK_WAIT, otherwise Flash-Lite (fast).
// On the free tier Flash sometimes takes 25 s or more, and each model has its own quota. Flash-Lite also does the transcribing.
const MARKER = "gemini-3.8-flash", BACKUP = "gemini-3.5-flash-lite", EAR = "gemini-3.5-flash-lite", WAIT = 45000, MARK_WAIT = 12000;
const MAX_SECONDS = 240;
const SK = window.StudyKit;
if (CONFIG && SK) start();

function start() {
  const { icon, esc, toast } = SK;
  const $ = (s, el = document) => el.querySelector(s);
  const main = document.getElementById("main");
  const memo = new Map(); // question → last verdict, so it survives a re-render
  let rec = null; // the recording in progress: { id, bar, media, chunks, stream, started, timer }

  /* ---------- Gemini, loaded on first use ---------- */
  let ready = null;
  function gemini() {
    return ready || (ready = (async () => {
      const [{ getApps, initializeApp }, ac, ai] = await Promise.all([import(CDN + "firebase-app.js"), import(CDN + "firebase-app-check.js"), import(CDN + "firebase-ai.js")]);
      const app = getApps()[0] || initializeApp(CONFIG);
      ac.initializeAppCheck(app, { provider: new ac.ReCaptchaEnterpriseProvider(SITE_KEY), isTokenAutoRefreshEnabled: true });
      const g = ai.getAI(app, { backend: new ai.GoogleAIBackend() }), S = ai.Schema;
      const spec = {
        systemInstruction: RULES,
        generationConfig: {
          temperature: 0, // the same answer should get the same mark every time
          responseMimeType: "application/json",
          responseSchema: S.object({ propertyOrdering: ["answered", "points", "wrong", "language", "better", "fix", "rewrite"], properties: {
            answered: S.array({ items: S.string(), description: "Read the whole answer first: every item or argument the student actually wrote about, in their order, at most 6 words each. Count carefully." }),
            points: S.array({ description: "Every markable point of the model answer, in order. The max values add up to exactly the marks available.", items: S.object({ propertyOrdering: ["point", "max", "why", "got"], properties: {
              point: S.string({ description: "What the model answer requires for this point. At most 12 words." }),
              max: S.number({ description: "Marks this point is worth." }),
              got: S.number({ description: "Marks the student earned for it: 0 to max, in steps of 0.5." }),
              why: S.string({ description: "What exactly is missing or wrong for this point, at most 14 words. Empty string if the student made it fully." })
            } }) }),
            wrong: S.array({ items: S.string(), description: "False statements in the student's answer, each written as: what they wrote → what is correct. At most 18 words each." }),
            language: S.array({ items: S.string(), description: "Only when the question is in French: every spelling, accent, agreement, conjugation or register error in the student's answer, each as: wrong → right. Empty array for questions in English." }),
            fix: S.string({ description: "One sentence: the single change that would earn the most marks. Empty string if full marks." }),
            better: S.array({ description: "Up to 3 of the student's own sentences or phrases that are vague, informal, clumsy or imprecise, each with a sharper exam-style version. Only real improvements; empty array if the wording is already precise.", items: S.object({ properties: {
              wrote: S.string({ description: "The student's words, quoted exactly (shorten with … if long)." }),
              better: S.string({ description: "How to say it in an exam: precise, with the subject's terms. At most 30 words." })
            } }) }),
            rewrite: S.string({ description: "The student's answer rewritten to earn full marks: keep their ideas, order and correct wording, fix every error, add the missing points, use the subject's terms. Plain exam prose, no longer than needed, no headings." })
          } })
        }
      };
      const marker = ai.getGenerativeModel(g, { model: MARKER, ...spec, generationConfig: { ...spec.generationConfig, thinkingConfig: { thinkingLevel: ai.ThinkingLevel.LOW } } });
      const backup = ai.getGenerativeModel(g, { model: BACKUP, ...spec });
      const ear = ai.getGenerativeModel(g, { model: EAR, generationConfig: { temperature: 0 } });
      return { marker, backup, ear };
    })().catch(e => { ready = null; throw e; }));
  }

  const RULES = `You are a strict university examiner marking one written answer. Mark ONLY against the model answer and the marks available.
- First list under "answered" what the student actually wrote about, so you never miss or invent an item.
- Then split the marks available across the points the model answer contains (for "name, explain and give an example" questions: each part of each item is a point). The max values must add up to exactly the marks available.
- Each point is ONE requirement, such as "Duality: explanation". Never make a point that combines several, and never cover the same requirement twice.
- Then mark each point on its own. Full marks for a point only when the student states it clearly and correctly. Half-right gets part of the point. Vague, implied or absent gets 0.
- Where the question allows a choice (for example "five of"), make points only for the number of items the question asks for (five features × name, explanation, example = 15 points), named after the items the student chose. Never add points for extra items. Mark items the model answer only lists by name using your own knowledge of the subject.
- Accept correct paraphrases and synonyms; exact wording is not required. Accept any correct example, not only the one in the model answer.
- Extra correct detail earns nothing. Anything false goes under "wrong", even if the rest is good.
- Spelling and grammar cost no marks unless the meaning changes. But when the question is in French, list every language error under "language" (missing accents, agreement, conjugation, informal "c'est pas" and so on). Be thorough: the student is learning French.
- The answer may be a speech transcript: ignore filler words, repetitions and missing punctuation.
- Empty, off-topic or copied-question answers score 0.
- "better" is about expression, not content: pick the student's own wording that an examiner would find vague, informal or imprecise, and show the precise version. Never repeat an item already under "wrong" or "language".
- "rewrite" is the student's answer made perfect, not a copy of the model answer: it should still sound like their answer.
- No praise, no encouragement, no softening, no hedging, no greetings, no advice outside the fields. Short, plain, factual.
- Write every field in the language of the question, including point, why, better and rewrite: a question in French gets everything in French.`;

  /* ---------- reading a question off the page ---------- */
  function info(box) {
    const art = box.closest(".eq"), q = $(".eq-q", art);
    const qt = q ? q.cloneNode(true) : null; if (qt) qt.querySelectorAll(".marks").forEach(m => m.remove());
    const refEl = $(".model-a", art) || $("template.tutor-ref", art) || $(".model", art);
    const ref = refEl ? (refEl.tagName === "TEMPLATE" ? textOf(refEl.innerHTML) : textOf(refEl.innerHTML)) : "";
    const marksText = (q && $(".marks", q) || $(".marks", art) || {}).textContent || "";
    const pts = +art.dataset.pts || parseFloat(marksText.replace(",", ".")) || 1;
    return { art, question: qt ? qt.textContent.replace(/\s+/g, " ").trim() : "", ref, pts };
  }
  function textOf(html) {
    const d = document.createElement("div");
    d.innerHTML = html.replace(/<br\s*\/?>/gi, "\n").replace(/<\/(p|li|div|tr|h\d)>/gi, "$&\n");
    return d.textContent.replace(/[ \t]+/g, " ").replace(/\n\s*\n+/g, "\n").trim();
  }

  /* ---------- the buttons under each answer box ---------- */
  function enhance(box) {
    if (box.dataset.tutor) return; box.dataset.tutor = "1";
    const bar = document.createElement("div"); bar.className = "tutor-bar";
    bar.innerHTML = `<button type="button" class="btn sm tutor-mic" aria-pressed="false">${icon("speak")}<span>Speak</span></button>
      <button type="button" class="btn sm tutor-check">${SPARK}<span>Check with tutor</span></button>`;
    const out = document.createElement("div"); out.className = "tutor-out"; out.setAttribute("aria-live", "polite");
    box.after(bar, out);
    $(".tutor-mic", bar).onclick = () => toggleRec(box, bar);
    $(".tutor-check", bar).onclick = () => check(box, out);
    const { question } = info(box), seen = memo.get(question);
    if (seen) show(box, out, seen);
    if (rec && rec.id === box.id) { rec.bar = bar; paintRec(); }
  }
  const SPARK = `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3c.6 4.2 2.8 6.4 7 7-4.2.6-6.4 2.8-7 7-.6-4.2-2.8-6.4-7-7 4.2-.6 6.4-2.8 7-7z M19 15c.3 1.6 1 2.4 2.5 2.6-1.5.3-2.2 1-2.5 2.6-.3-1.6-1-2.3-2.5-2.6 1.5-.2 2.2-1 2.5-2.6z"/></svg>`;
  const scan = () => main && main.querySelectorAll(".eq textarea:not([data-tutor])").forEach(enhance);
  if (main) { new MutationObserver(scan).observe(main, { childList: true, subtree: true }); scan(); }

  /* ---------- voice typing ---------- */
  async function toggleRec(box, bar) {
    if (rec) { const same = rec.id === box.id; stopRec(); if (same) return; }
    if (!navigator.mediaDevices || !window.MediaRecorder) return say(bar, "Voice typing doesn't work in this browser. Try Chrome or Safari.");
    let stream;
    try { stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } }); }
    catch (e) { return say(bar, e && e.name === "NotFoundError" ? "No microphone found on this device." : "Allow the microphone for this site, then tap Speak again."); }
    const type = ["audio/webm;codecs=opus", "audio/webm", "audio/mp4", "audio/ogg;codecs=opus"].find(t => MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(t)) || "";
    const media = new MediaRecorder(stream, type ? { mimeType: type } : undefined), chunks = [];
    media.ondataavailable = e => { if (e.data && e.data.size) chunks.push(e.data); };
    rec = { id: box.id, bar, media, chunks, stream, started: Date.now(), timer: setInterval(paintRec, 500) };
    media.onstop = () => transcribe(box.id, new Blob(chunks, { type: media.mimeType || type || "audio/webm" }));
    media.start(1000); paintRec();
    gemini().catch(() => {}); // warm up while she talks
  }
  function stopRec() {
    if (!rec) return; const r = rec; rec = null;
    clearInterval(r.timer); try { r.media.state !== "inactive" && r.media.stop(); } catch (e) {}
    r.stream.getTracks().forEach(t => t.stop());
    paintBtn(r.bar, false);
  }
  function paintRec() {
    if (!rec) return; const s = Math.round((Date.now() - rec.started) / 1000);
    if (s >= MAX_SECONDS) return stopRec();
    paintBtn(rec.bar, true, `Stop · ${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`);
  }
  function paintBtn(bar, on, label) {
    const b = bar && bar.isConnected && $(".tutor-mic", bar); if (!b) return;
    b.classList.toggle("rec", on); b.setAttribute("aria-pressed", String(on));
    $("span", b).textContent = on ? label : "Speak";
  }
  window.addEventListener("hashchange", () => stopRec());

  async function transcribe(id, blob) {
    const box = () => document.getElementById(id), bar = () => box() && box().nextElementSibling;
    if (blob.size < 1500) return say(bar(), "That was too short to hear anything. Hold the button a bit longer.");
    say(bar(), "Writing down what you said…", true);
    try {
      const { ear } = await gemini();
      const data = await b64(blob), mimeType = (blob.type || "audio/webm").split(";")[0];
      const question = box() ? info(box()).question : "";
      const r = await within(ear.generateContent([
        { inlineData: { data, mimeType } },
        { text: `Transcribe this recording word for word, in the language spoken (often English or French). Add normal punctuation. Do not fix, add, summarise, translate or answer anything. If nothing clear is said, reply with nothing.\nFor spelling of technical words only, the exam question was: ${question}\nReply with the transcript only.` }
      ]));
      const text = r.response.text().trim().replace(/^["“]|["”]$/g, "");
      const t = box();
      if (!text) return say(bar(), "I couldn't hear any words. Try again a bit closer to the microphone.");
      if (!t) return toast("Your answer was written down, but you left the question. Here it is: " + text.slice(0, 120));
      t.value = t.value.trim() ? t.value.replace(/\s*$/, " ") + text : text;
      t.dispatchEvent(new Event("input", { bubbles: true }));
      say(bar(), "");
    } catch (e) { say(bar(), problem(e)); }
  }
  const within = (p, ms = WAIT) => Promise.race([p, new Promise((_, no) => setTimeout(() => no(new Error("timeout")), ms))]);
  const b64 = blob => new Promise((ok, no) => { const f = new FileReader(); f.onload = () => ok(String(f.result).split(",")[1]); f.onerror = no; f.readAsDataURL(blob); });
  function say(bar, msg, busy) {
    if (!bar) { if (msg) toast(msg); return; }
    let n = bar.querySelector(".tutor-note");
    if (!msg) { if (n) n.remove(); return; }
    if (!n) { n = document.createElement("p"); n.className = "tutor-note"; n.setAttribute("role", "status"); bar.append(n); }
    n.classList.toggle("busy", !!busy); n.textContent = msg;
  }

  /* ---------- marking ---------- */
  async function check(box, out) {
    const bar = box.nextElementSibling, { question, ref, pts } = info(box), answer = box.value.trim();
    if (!answer) return say(bar, "Write or say your answer first.");
    if (!ref) return say(bar, "This question has no model answer to check against.");
    const btn = $(".tutor-check", bar); btn.disabled = true; say(bar, "The tutor is marking your answer…", true);
    const slow = setTimeout(() => { if (btn.disabled) say(bar, "Still marking…", true); }, 9000);
    try {
      const { marker, backup } = await gemini();
      const prompt = `QUESTION:\n${question}\n\nMARKS AVAILABLE: ${pts}\n\nMODEL ANSWER:\n${ref}\n\nSTUDENT ANSWER:\n${answer}`;
      const flash = marker.generateContent(prompt), lite = backup.generateContent(prompt);
      flash.catch(() => {}); lite.catch(() => {});
      let r;
      try { r = await within(flash, MARK_WAIT); }
      catch (e) { // Flash slow, busy or out of free quota: take Flash-Lite, or if that failed too, keep waiting for Flash
        try { r = await within(lite); } catch (e2) { r = await within(flash); }
      }
      const v = JSON.parse(r.response.text());
      const list = a => (Array.isArray(a) ? a : []).map(x => String(x).trim()).filter(Boolean).slice(0, 8);
      const half = n => Math.round(n * 2) / 2;
      const items = (Array.isArray(v.points) ? v.points : []).map(p => { const max = Math.max(0, +p.max || 0); return { point: String(p.point || "").trim(), max, got: Math.max(0, Math.min(max, +p.got || 0)), why: String(p.why || "").trim() }; }).filter(p => p.point && p.max);
      const maxSum = items.reduce((a, p) => a + p.max, 0), gotSum = items.reduce((a, p) => a + p.got, 0);
      const score = maxSum ? Math.max(0, Math.min(pts, half(gotSum * pts / maxSum))) : 0; // scaled if its split doesn't add up exactly
      const res = { score, pts, correct: items.filter(p => p.got >= p.max).map(p => p.point), missing: gotSum === 0 ? [] : items.filter(p => p.got < p.max).map(p => p.point + (p.why ? " — " + p.why : "") + (p.got ? ` (${p.got}/${p.max})` : "")).slice(0, 10), wrong: list(v.wrong), language: list(v.language), fix: score >= pts ? "" : String(v.fix || "").trim(),
        better: (Array.isArray(v.better) ? v.better : []).map(b => ({ wrote: String(b.wrote || "").trim(), better: String(b.better || "").trim() })).filter(b => b.wrote && b.better && b.wrote !== b.better).slice(0, 3),
        rewrite: gotSum === 0 ? "" : String(v.rewrite || "").trim(), answer };
      memo.set(question, res);
      say(bar, ""); show(box, out, res);
    } catch (e) { say(bar, problem(e)); }
    finally { clearTimeout(slow); if (btn.isConnected) btn.disabled = false; }
  }
  function show(box, out, r) {
    const g = r.score >= r.pts ? "good" : r.score > 0 ? "warn" : "bad", num = n => String(n).replace(/\.0$/, "");
    const block = (title, items, cls) => items.length ? `<h4>${title}</h4><ul class="${cls}">${items.map(x => `<li>${esc(x)}</li>`).join("")}</ul>` : "";
    const stale = box.value.trim() !== r.answer;
    out.innerHTML = `<div class="tutor-card">
      <div class="tutor-head"><span class="tutor-score ${g}">${num(r.score)} / ${num(r.pts)}</span><span class="tutor-who">${SPARK}Tutor</span></div>
      ${stale ? `<p class="tutor-stale">You changed your answer since this check.</p>` : ""}
      ${block("Wrong", r.wrong, "t-wrong")}${block("Missing", r.missing, "t-miss")}${block("Language", r.language || [], "t-wrong")}
      ${r.better && r.better.length ? `<h4>Say it better</h4><ul class="t-better">${r.better.map(b => `<li><span class="t-was">“${esc(b.wrote)}”</span> → ${esc(b.better)}</li>`).join("")}</ul>` : ""}
      ${block("Correct", r.correct, "t-ok")}
      ${r.fix ? `<p class="tutor-fix"><b>Do this:</b> ${esc(r.fix)}</p>` : ""}
      ${r.rewrite && r.rewrite !== r.answer ? `<details class="tutor-model"><summary>Full-marks version of your answer</summary><p>${esc(r.rewrite)}</p></details>` : ""}
      <div class="row"><button type="button" class="btn sm tutor-use">Use this mark</button></div>
      <p class="tutor-fine">Marked by Gemini against your model answer; it can be wrong, so check it. Protected by reCAPTCHA (Google <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">Privacy</a> and <a href="https://policies.google.com/terms" target="_blank" rel="noopener">Terms</a>).</p></div>`;
    $(".tutor-use", out).onclick = () => use(box, r);
  }
  function use(box, r) {
    const art = box.closest(".eq");
    if (typeof art._tutor === "function") return art._tutor(r.score);   // past papers: set the points
    const g = r.score >= r.pts ? "g" : r.score > 0 ? "p" : "m";         // chapter questions: Got it / Partly / Missed
    const b = art.querySelector(`.grade [data-g="${g}"]`);
    if (b) b.click(); else toast("Couldn't set the mark here. Use the buttons under the model answer.");
  }

  function problem(e) {
    const m = String((e && (e.code || "")) + " " + (e && e.message || "")).toLowerCase();
    console.warn("Study Kit tutor:", e);
    if (!navigator.onLine) return "You're offline. Connect to the internet and try again.";
    if (/429|quota|exhausted|rate/.test(m)) return "The free tutor limit is used up for now. Try again in a minute.";
    if (/app-?check|attestation|recaptcha|403|permission/.test(m)) return "The tutor couldn't confirm this browser. Reload the page and try again.";
    if (/timeout/.test(m)) return "The tutor took too long. Try again in a moment.";
    if (/safety|blocked/.test(m)) return "The tutor refused this one. Try rewording your answer.";
    return "The tutor didn't answer. Try again in a moment.";
  }
}
