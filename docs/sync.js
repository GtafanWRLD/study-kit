// Sign-in and progress sync for the web version (GitHub Pages + Firebase).
// Without an account everything still works and stays in this browser.
// Signed in, progress is merged key by key with the copy in the account, so two devices never wipe each other.
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";
import { getAuth, onAuthStateChanged, GoogleAuthProvider, signInWithPopup, createUserWithEmailAndPassword, signInWithEmailAndPassword, sendPasswordResetEmail, updateProfile, signOut, connectAuthEmulator } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";
import { getFirestore, doc, runTransaction, serverTimestamp, connectFirestoreEmulator } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore-lite.js";

const CONFIG = {"apiKey":"AIzaSyACMh_pOgAR5YEa_LojkIoNqR-QhjctMcc","authDomain":"study-kit-io0po.firebaseapp.com","projectId":"study-kit-io0po","appId":"1:726269801669:web:489ec686832a27f7cdecac","messagingSenderId":"726269801669"};
const SK = window.StudyKit;
if (CONFIG && SK) start();

function start() {
  const { store, icon, esc, art } = SK;
  const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const OWNER = "ling-study-kit-v1:owner";
  const app = initializeApp(CONFIG), auth = getAuth(app), db = getFirestore(app);
  if (/^(localhost|127\.0\.0\.1)$/.test(location.hostname) && /[?&]emu\b/.test(location.search)) { // local testing against the Firebase emulators
    connectAuthEmulator(auth, "http://127.0.0.1:9099", { disableWarnings: true }); connectFirestoreEmulator(db, "127.0.0.1", 8080);
  }
  const google = new GoogleAuthProvider(); google.setCustomParameters({ prompt: "select_account" });

  const { merge, canon, toast } = SK;
  const EMPTY = () => ({ data: {}, t: {} });
  const hasProgress = d => Object.keys(d.data).some(k => k !== "last" && k !== "lastSubject");

  /* ---------- syncing ---------- */
  let user = null, ready = false, ref = null, timer = null, firstDirty = 0, running = null, again = false, lastSync = 0, backoff = 0, status = "off";
  function soon(ms) { // wait for a quiet moment, but never more than 30 s
    const now = Date.now(); if (!firstDirty) firstDirty = now;
    clearTimeout(timer); timer = setTimeout(() => { timer = null; sync(); }, Math.max(0, Math.min(ms, firstDirty + 30000 - now)));
  }
  function sync() {
    if (!user) return Promise.resolve();
    if (running) { again = true; return running; }
    clearTimeout(timer); timer = null; firstDirty = 0; again = false;
    const me = user.uid, here = ref;
    running = (async () => {
      setStatus("saving");
      try {
        let saved = null;
        await runTransaction(db, async tx => {
          const snap = await tx.get(here);
          const remote = snap.exists() ? JSON.parse(snap.data().json) : EMPTY();
          const merged = merge(store.dump(), remote);
          if (!snap.exists() || canon(merged) !== canon(remote)) tx.set(here, { v: 1, json: JSON.stringify(merged), updated: serverTimestamp() });
          saved = merged;
        });
        if (!user || user.uid !== me) return;
        const now = store.dump(), fin = merge(now, saved), changed = canon(fin) !== canon(now);
        if (changed) store.replace(fin);
        if (canon(fin) !== canon(saved)) again = true; // she kept studying while it saved
        lastSync = Date.now(); backoff = 0; setStatus("saved");
        if (changed) SK.redraw();
      } catch (e) {
        console.warn("Study Kit sync:", e);
        again = false; backoff = Math.min(backoff ? backoff * 2 : 15000, 300000);
        setStatus(navigator.onLine === false || e.code === "unavailable" ? "offline" : "error");
        if (user) soon(backoff);
      } finally {
        running = null;
        if (again && user) soon(1500);
      }
    })();
    return running;
  }
  store.onSet(k => { if (!user || k === "last" || k === "lastSubject") return; setStatus("pending"); soon(5000); });
  document.addEventListener("visibilitychange", () => {
    if (!user) return;
    if (document.visibilityState === "hidden") { if (firstDirty) sync(); }
    else if (Date.now() - lastSync > 15000) sync();
  });
  window.addEventListener("online", () => { if (user) sync(); });
  document.addEventListener("sk:imported", () => { if (user) { setStatus("pending"); soon(800); } });

  /* ---------- who is signed in ---------- */
  let welcome = false;
  let firstState = true;
  onAuthStateChanged(auth, async u => {
    ready = true;
    const isFirst = firstState; firstState = false;
    if (!u) { user = null; ref = null; setStatus("off"); paint(); if (isFirst) greet(); return; }
    const owner = localStorage.getItem(OWNER), fresh = welcome; welcome = false;
    if (owner && owner !== u.uid) store.replace(EMPTY()); // another person's progress never mixes in
    const brought = owner !== u.uid && hasProgress(store.dump());
    try { localStorage.setItem(OWNER, u.uid); } catch (e) {}
    user = u; ref = doc(db, "progress", u.uid);
    paint();
    await sync();
    if (fresh) { SK.redraw(); toast(brought ? `Hi ${first()}! This device's progress is now in your account.` : `Hi ${first()}! You're signed in, and your progress saves to your account.`); }
  });
  const name = () => (user && (user.displayName || (user.email || "").split("@")[0])) || "you";
  const first = () => name().split(/\s+/)[0];
  const how = () => user && user.providerData.some(p => p.providerId === "google.com") ? "the same Google account" : `<b>${esc(user.email || "")}</b>`;

  /* ---------- the little account card in the menu ---------- */
  const STATUS = { off: "", pending: "Saving…", saving: "Saving…", saved: "Saved to your account", offline: "Offline: it saves when you're back", error: "Couldn't save yet, trying again" };
  function setStatus(s) {
    status = s; document.body.dataset.sync = s;
    $$(".acct-st").forEach(el => { el.textContent = STATUS[s]; });
  }
  function chip() {
    if (!ready) return "";
    if (!user) return `<button class="acct-chip out" type="button" data-acct><span class="acct-av">${icon("user")}</span><span><b>Sign in</b><small>Keep your progress on every device</small></span></button>`;
    return `<button class="acct-chip" type="button" data-acct aria-label="Your account: ${esc(name())}"><span class="acct-av">${esc(name().charAt(0).toUpperCase())}</span><span><b>${esc(name())}</b><small class="acct-st">${STATUS[status]}</small></span></button>`;
  }
  function paint() {
    $$(".acct-slot").forEach(el => { el.innerHTML = chip(); });
    $$(".acct-lede").forEach(el => {
      if (!ready) return;
      el.innerHTML = user ? `Signed in as <b>${esc(name())}</b>, so your progress follows you to every device.` : `Your progress saves in this browser. <button class="linkbtn" type="button" data-acct>Sign in</button> to keep it on all your devices.`;
    });
  }
  document.addEventListener("sk:chrome", paint);
  document.addEventListener("click", e => { if (e.target.closest("[data-acct]")) open(); });
  paint();

  /* ---------- the sign-in window ---------- */
  const dlg = document.createElement("dialog");
  dlg.className = "acct-dlg"; dlg.setAttribute("aria-labelledby", "acct-title");
  dlg.innerHTML = `<span class="tape" aria-hidden="true"></span><div class="acct-card"><button class="tb-btn icon acct-x" type="button" aria-label="Close"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12 M18 6 6 18"/></svg></button><div id="acct-body"></div></div>`;
  document.body.append(dlg);
  $(".acct-x", dlg).onclick = () => dlg.close();
  dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); }); // tap outside the card
  const G = `<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>`;
  const EYE = `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/></svg>`;
  let view = "signin", lastFocus = null, outArmed = false, welcomeMode = false;

  // the first visit opens the sign-in window once; "Not now" or the cross closes it for good
  function greet() {
    let seen = true; try { seen = localStorage.getItem("sk-welcomed") === "1"; localStorage.setItem("sk-welcomed", "1"); } catch (e) {}
    if (!seen) setTimeout(() => { if (!user && !document.querySelector("dialog[open]")) open("signin", true); }, 700);
  }
  function open(v, welcome) {
    welcomeMode = !!welcome;
    view = v || (user ? "account" : view === "account" ? "signin" : view);
    lastFocus = document.activeElement; outArmed = false; render();
    if (!dlg.open) dlg.showModal();
    const f = $("input", dlg) || $(".acct-card .btn", dlg); if (f && !matchMedia("(pointer: coarse)").matches) f.focus(); else $(".acct-x", dlg).focus();
  }
  dlg.addEventListener("close", () => { if (lastFocus && lastFocus.isConnected) lastFocus.focus({ preventScroll: true }); });

  function render() {
    const b = $("#acct-body", dlg);
    if (view === "account" && user) {
      b.innerHTML = `<div class="acct-me"><span class="acct-av big">${esc(name().charAt(0).toUpperCase())}</span><div><h2 id="acct-title">Hi, ${esc(first())}!</h2><p>${esc(user.email || "")}</p></div></div>
        <p class="acct-status"><span class="acct-st">${STATUS[status]}</span></p>
        <p>Your hearts, scores and answers save to your account by themselves. On another phone or computer, open Study Kit and sign in with ${how()} to carry on where you stopped.</p>
        <div class="acct-row"><button class="btn" type="button" id="acct-sync">Save now</button><button class="btn" type="button" id="acct-out">Sign out</button></div>
        <p class="acct-err" role="alert" id="acct-err"></p>
        <p class="acct-fine">Signing out clears your progress from this browser. It stays safe in your account.</p>
        <p class="acct-alt"><button class="linkbtn" type="button" data-v="move">Used the old Study Kit? Bring your progress</button></p>`;
      $("[data-v=move]", b).onclick = () => { view = "move"; render(); };
      $("#acct-sync", dlg).onclick = async e => { e.target.disabled = true; await sync(); e.target.disabled = false; };
      $("#acct-out", dlg).onclick = out;
      return;
    }
    if (view === "move") {
      b.innerHTML = `<h2 id="acct-title">Bring your progress</h2>
        <p class="acct-sub">On the old Study Kit page, tap <b>Copy my progress code</b> near the top of its home page. Then paste the code here.</p>
        <form class="acct-form" id="acct-form" novalidate><label><span>Progress code</span><textarea id="acct-code" rows="4" autocapitalize="off" spellcheck="false" placeholder="Paste the code here"></textarea></label>
        <p class="acct-err" role="alert" id="acct-err"></p><button class="btn primary wide" type="submit">Bring it over</button></form>
        <p class="acct-alt"><button class="linkbtn" type="button" data-v="${user ? "account" : "signin"}">Back</button></p>`;
      $("[data-v]", b).onclick = () => { view = user ? "account" : "signin"; render(); };
      $("#acct-form", dlg).onsubmit = async e => {
        e.preventDefault(); const code = $("#acct-code", dlg).value;
        if (!code.trim()) return say("Paste the code from the old site first.");
        busy(true);
        try { await SK.importCode(code); dlg.close(); }
        catch (err) { say("That code didn't work. Copy it again on the old page and paste all of it."); }
        finally { busy(false); }
      };
      return;
    }
    if (view === "reset") {
      b.innerHTML = `<h2 id="acct-title">New password</h2><p class="acct-sub">Type the email you signed up with, and we'll send a link to choose a new password.</p>
        <form class="acct-form" id="acct-form" novalidate><label>Email<input id="acct-em" type="email" autocomplete="email" inputmode="email" autocapitalize="off" spellcheck="false" required></label>
        <p class="acct-err" role="alert" id="acct-err"></p><button class="btn primary wide" type="submit">Send me the link</button></form>
        <p class="acct-alt"><button class="linkbtn" type="button" data-v="signin">Back to sign in</button></p>`;
    } else {
      const up = view === "signup";
      b.innerHTML = `${welcomeMode && !up ? art("bow", "moved-bow") : ""}<h2 id="acct-title">${up ? "Make your account" : welcomeMode ? "Welcome to Study Kit" : "Save your progress"}</h2>
        <p class="acct-sub">${up ? "Free, and it takes a minute. Your progress on this device comes along." : "Sign in and your hearts, scores and answers follow you to your phone, laptop or any computer."}</p>
        <button class="btn gbtn wide" type="button" id="acct-google">${G}Continue with Google</button>
        <div class="acct-or"><span>or with email</span></div>
        <form class="acct-form" id="acct-form" novalidate>
          ${up ? `<label><span>Your name <small>(optional)</small></span><input id="acct-nm" autocomplete="given-name" maxlength="40"></label>` : ""}
          <label>Email<input id="acct-em" type="email" autocomplete="${up ? "email" : "username"}" inputmode="email" autocapitalize="off" spellcheck="false" required></label>
          <label><span>Password${up ? ` <small>(6 characters or more)</small>` : ""}</span><span class="pw"><input id="acct-pw" type="password" autocomplete="${up ? "new-password" : "current-password"}" minlength="6" required><button class="pw-eye" type="button" aria-label="Show password" aria-pressed="false">${EYE}</button></span></label>
          <p class="acct-err" role="alert" id="acct-err"></p>
          <button class="btn primary wide" type="submit">${up ? "Create my account" : "Sign in"}</button>
        </form>
        <p class="acct-alt">${up ? `Have an account? <button class="linkbtn" type="button" data-v="signin">Sign in</button>` : `<button class="linkbtn" type="button" data-v="reset">Forgot password?</button><span aria-hidden="true"> · </span>New here? <button class="linkbtn" type="button" data-v="signup">Make an account</button>`}</p>
        ${welcomeMode ? `<p class="acct-alt"><button class="linkbtn" type="button" id="acct-later">Not now, I'll study without an account</button></p><p class="acct-fine">Without an account, progress stays in this browser only. You can sign in any time from the menu.</p>` : `<p class="acct-fine">No account? That's fine too: progress then stays in this browser only.</p>`}
        <p class="acct-alt"><button class="linkbtn" type="button" data-v="move">Used the old Study Kit? Bring your progress</button></p>`;
      $("#acct-google", dlg).onclick = withGoogle;
      if ($("#acct-later", dlg)) $("#acct-later", dlg).onclick = () => dlg.close();
      $(".pw-eye", dlg).onclick = e => { const btn = e.currentTarget, pw = $("#acct-pw", dlg), show = pw.type === "password"; pw.type = show ? "text" : "password"; btn.setAttribute("aria-pressed", show); btn.setAttribute("aria-label", show ? "Hide password" : "Show password"); };
    }
    $$("[data-v]", b).forEach(x => x.onclick = () => { const em = $("#acct-em", dlg) ? $("#acct-em", dlg).value : ""; view = x.dataset.v; render(); if ($("#acct-em", dlg)) $("#acct-em", dlg).value = em; const f = $("input, textarea", dlg); if (f) f.focus(); });
    $("#acct-form", dlg).onsubmit = submit;
  }

  const say = (msg, ok) => { const el = $("#acct-err", dlg); if (el) { el.textContent = msg; el.classList.toggle("ok", !!ok); } };
  const busy = on => $$(".acct-card button, .acct-card input, .acct-card textarea", dlg).forEach(x => { x.disabled = on; });
  function why(e) {
    const c = (e && e.code) || "";
    return ({
      "auth/invalid-email": "That email doesn't look right. Check it for typos.",
      "auth/missing-email": "Type your email first.",
      "auth/missing-password": "Type your password too.",
      "auth/invalid-credential": "The email or password is wrong. If you made your account with Google, use the Google button.",
      "auth/wrong-password": "The email or password is wrong.",
      "auth/user-not-found": "The email or password is wrong.",
      "auth/email-already-in-use": "There's already an account with this email. Sign in instead, or use “Forgot password?”.",
      "auth/weak-password": "Use at least 6 characters for the password.",
      "auth/password-does-not-meet-requirements": "Use at least 6 characters for the password.",
      "auth/too-many-requests": "Too many tries in a row. Wait a few minutes, then try again.",
      "auth/network-request-failed": "No internet connection. Check it and try again.",
      "auth/popup-blocked": "Your browser blocked the Google window. Allow pop-ups for this site and try again.",
      "auth/unauthorized-domain": "Google sign-in isn't switched on for this web address yet.",
      "auth/operation-not-allowed": "This way of signing in isn't switched on yet.",
      "auth/web-storage-unsupported": "This browser blocks sign-in. Try Safari or Chrome, outside private mode.",
      "auth/operation-not-supported-in-this-environment": "This browser blocks sign-in. Open the link in Safari or Chrome."
    })[c] || "Something went wrong. Try again in a moment." + (c ? ` (${c.replace("auth/", "")})` : "");
  }
  async function withGoogle() {
    say(""); welcome = true;
    try { await signInWithPopup(auth, google); dlg.close(); }
    catch (e) {
      welcome = false;
      if (e.code === "auth/popup-closed-by-user" || e.code === "auth/cancelled-popup-request" || e.code === "auth/user-cancelled") return;
      say(why(e) + (/instagram|fban|fbav|line\/|tiktok|snapchat/i.test(navigator.userAgent) ? " Google sign-in doesn't work inside this app: open the link in Safari or Chrome." : ""));
    }
  }
  async function submit(e) {
    e.preventDefault();
    const em = $("#acct-em", dlg).value.trim(), pw = $("#acct-pw", dlg) ? $("#acct-pw", dlg).value : "", nm = $("#acct-nm", dlg) ? $("#acct-nm", dlg).value.trim() : "";
    if (!em) return say("Type your email first."), $("#acct-em", dlg).focus();
    if (view !== "reset" && !pw) return say("Type your password too."), $("#acct-pw", dlg).focus();
    if (view === "signup" && pw.length < 6) return say("Use at least 6 characters for the password."), $("#acct-pw", dlg).focus();
    say(""); busy(true);
    try {
      if (view === "reset") {
        await sendPasswordResetEmail(auth, em);
        say("Sent! If there's an account for that email, the link is on its way. Check your spam folder too.", true);
      } else if (view === "signup") {
        welcome = true;
        const cred = await createUserWithEmailAndPassword(auth, em, pw);
        if (nm) { await updateProfile(cred.user, { displayName: nm }); paint(); }
        dlg.close();
      } else {
        welcome = true;
        await signInWithEmailAndPassword(auth, em, pw);
        dlg.close();
      }
    } catch (err) { welcome = false; say(why(err)); }
    finally { busy(false); }
  }
  async function out() {
    const btn = $("#acct-out", dlg);
    if (!outArmed) {
      btn.disabled = true; btn.textContent = "Saving first…";
      await Promise.race([sync(), new Promise(r => setTimeout(r, 8000))]);
      btn.disabled = false;
      if (status !== "saved") { outArmed = true; btn.textContent = "Sign out anyway"; btn.classList.add("danger"); say("The last few changes aren't saved to your account yet (no connection). Signing out now loses them."); return; }
    }
    clearTimeout(timer); timer = null; firstDirty = 0;
    store.replace(EMPTY());
    try { localStorage.removeItem(OWNER); } catch (e) {}
    await signOut(auth);
    dlg.close(); SK.reload();
    toast("Signed out. Your progress is safe in your account.");
  }

}
