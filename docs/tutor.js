// Voice typing and a strict AI marker for written answers (web version only).
// Gemini runs through Firebase AI Logic on the free tier; App Check (reCAPTCHA) keeps bots out.
// Nothing loads until someone taps Speak or Check, so the page stays as light as before.
const CONFIG = {"apiKey":"AIzaSyACMh_pOgAR5YEa_LojkIoNqR-QhjctMcc","authDomain":"study-kit-io0po.firebaseapp.com","projectId":"study-kit-io0po","appId":"1:726269801669:web:489ec686832a27f7cdecac","messagingSenderId":"726269801669"};
const SITE_KEY = "6LdPY0ouAAAAAE2Rp0CEsjbE99oookjcc8duc2uL"; // public reCAPTCHA site key, made for this site
const V = "13.5.1", CDN = `https://www.gstatic.com/firebasejs/${V}/`;
// Flash-Lite answers in about a second on the free tier; the bigger free models took 30 s or more there.
const MARKER = "gemini-3.5-flash-lite", EAR = "gemini-3.5-flash-lite", WAIT = 45000;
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
      const marker = ai.getGenerativeModel(g, {
        model: MARKER,
        systemInstruction: RULES,
        generationConfig: {
          temperature: 0, // the same answer should get the same mark every time
          responseMimeType: "application/json",
          responseSchema: S.object({ properties: {
            points: S.array({ description: "Every markable point of the model answer, in order. The max values add up to exactly the marks available.", items: S.object({ properties: {
              point: S.string({ description: "What the model answer requires for this point. At most 12 words." }),
              max: S.number({ description: "Marks this point is worth." }),
              got: S.number({ description: "Marks the student earned for it: 0 to max, in steps of 0.5." }),
              why: S.string({ description: "If got < max: what exactly is missing or wrong, at most 14 words. Otherwise an empty string." })
            } }) }),
            wrong: S.array({ items: S.string(), description: "False statements in the student's answer, each written as: what they wrote → what is correct. At most 18 words each." }),
            language: S.array({ items: S.string(), description: "Only when the question is in French: every spelling, accent, agreement, conjugation or register error in the student's answer, each as: wrong → right. Empty array for questions in English." }),
            fix: S.string({ description: "One sentence: the single change that would earn the most marks. Empty string if full marks." })
          } })
        }
      });
      const ear = ai.getGenerativeModel(g, { model: EAR, generationConfig: { temperature: 0 } });
      return { marker, ear };
    })().catch(e => { ready = null; throw e; }));
  }

  const RULES = `You are a strict university examiner marking one written answer. Mark ONLY against the model answer and the marks available.
- First split the marks available across the points the model answer contains (for "name, explain and give an example" questions: each part of each item is a point). The max values must add up to exactly the marks available.
- Then mark each point on its own. Full marks for a point only when the student states it clearly and correctly. Half-right gets part of the point. Vague, implied or absent gets 0.
- Where the question allows a choice (for example "five of"), mark the student's choices against the model answer's matching items, even if they chose items the model answer only lists by name.
- Accept correct paraphrases and synonyms; exact wording is not required.
- Extra correct detail earns nothing. Anything false goes under "wrong", even if the rest is good.
- Spelling and grammar cost no marks unless the meaning changes. But when the question is in French, list every language error under "language" (missing accents, agreement, conjugation, informal "c'est pas" and so on). Be thorough: the student is learning French.
- The answer may be a speech transcript: ignore filler words, repetitions and missing punctuation.
- Empty, off-topic or copied-question answers score 0.
- No praise, no encouragement, no softening, no hedging, no greetings, no advice outside the fields. Short, plain, factual.
- Write every field in the language of the question.`;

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
  const within = p => Promise.race([p, new Promise((_, no) => setTimeout(() => no(new Error("timeout")), WAIT))]);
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
    try {
      const { marker } = await gemini();
      const r = await within(marker.generateContent(`QUESTION:\n${question}\n\nMARKS AVAILABLE: ${pts}\n\nMODEL ANSWER:\n${ref}\n\nSTUDENT ANSWER:\n${answer}`));
      const v = JSON.parse(r.response.text());
      const list = a => (Array.isArray(a) ? a : []).map(x => String(x).trim()).filter(Boolean).slice(0, 8);
      const half = n => Math.round(n * 2) / 2;
      const items = (Array.isArray(v.points) ? v.points : []).map(p => { const max = Math.max(0, +p.max || 0); return { point: String(p.point || "").trim(), max, got: Math.max(0, Math.min(max, +p.got || 0)), why: String(p.why || "").trim() }; }).filter(p => p.point && p.max);
      const maxSum = items.reduce((a, p) => a + p.max, 0), gotSum = items.reduce((a, p) => a + p.got, 0);
      const score = maxSum ? Math.max(0, Math.min(pts, half(gotSum * pts / maxSum))) : 0; // scaled if its split doesn't add up exactly
      const res = { score, pts, correct: items.filter(p => p.got >= p.max).map(p => p.point), missing: gotSum === 0 ? [] : items.filter(p => p.got < p.max).map(p => p.point + (p.why ? " — " + p.why : "") + (p.got ? ` (${p.got}/${p.max})` : "")).slice(0, 10), wrong: list(v.wrong), language: list(v.language), fix: score >= pts ? "" : String(v.fix || "").trim(), answer };
      memo.set(question, res);
      say(bar, ""); show(box, out, res);
    } catch (e) { say(bar, problem(e)); }
    finally { if (btn.isConnected) btn.disabled = false; }
  }
  function show(box, out, r) {
    const g = r.score >= r.pts ? "good" : r.score > 0 ? "warn" : "bad", num = n => String(n).replace(/\.0$/, "");
    const block = (title, items, cls) => items.length ? `<h4>${title}</h4><ul class="${cls}">${items.map(x => `<li>${esc(x)}</li>`).join("")}</ul>` : "";
    const stale = box.value.trim() !== r.answer;
    out.innerHTML = `<div class="tutor-card">
      <div class="tutor-head"><span class="tutor-score ${g}">${num(r.score)} / ${num(r.pts)}</span><span class="tutor-who">${SPARK}Tutor</span></div>
      ${stale ? `<p class="tutor-stale">You changed your answer since this check.</p>` : ""}
      ${block("Wrong", r.wrong, "t-wrong")}${block("Missing", r.missing, "t-miss")}${block("Language", r.language || [], "t-wrong")}${block("Correct", r.correct, "t-ok")}
      ${r.fix ? `<p class="tutor-fix"><b>Do this:</b> ${esc(r.fix)}</p>` : ""}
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
