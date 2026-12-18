// The old claude.ai page. It holds no study content at all, only a way to carry this browser's progress to the new site.
(() => {
  const NEW_SITE = "https://gtafanwrld.github.io/study-kit/";
  const $ = (s, r = document) => r.querySelector(s);
  let data = {};
  try { data = JSON.parse(localStorage.getItem("ling-study-kit-v1")) || {}; } catch (e) { data = {}; }
  const has = Object.keys(data).filter(k => k !== "last" && k !== "lastSubject" && k !== "days").length > 0;

  const go = $("[data-move-go]"), copy = $("[data-move-copy]"), note = $("[data-move-note]"), sub = $("#mv-sub");
  go.addEventListener("click", () => { note.innerHTML = "The new site opened in a new tab. Sign in there to keep your progress on every device. You can close this page."; });
  if (!has) { copy.remove(); return; }

  sub.textContent += " Tap below and your hearts, scores and answers come with you.";
  go.textContent = "Move my progress to the new site";
  go.setAttribute("aria-disabled", "true");
  copy.hidden = false;

  const toB64 = u8 => { let s = ""; for (let i = 0; i < u8.length; i += 0x8000) s += String.fromCharCode.apply(null, u8.subarray(i, i + 0x8000)); return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""); };
  const squeeze = async (u8, how) => new Uint8Array(await new Response(new Blob([u8]).stream().pipeThrough(how)).arrayBuffer());
  const pack = async () => {
    const u8 = new TextEncoder().encode(JSON.stringify(data));
    return typeof CompressionStream === "function" ? "z." + toB64(await squeeze(u8, new CompressionStream("deflate-raw"))) : "j." + toB64(u8);
  };
  pack().then(code => {
    go.href = NEW_SITE + "#import=" + code; go.removeAttribute("aria-disabled");
    copy.onclick = () => {
      const done = () => { copy.textContent = "Copied!"; note.innerHTML = "Now open the new site, tap <b>Sign in</b>, then <b>Used the old Study Kit? Bring your progress</b>, and paste."; };
      const show = () => { note.innerHTML = `Copy all of this code, then paste it on the new site (<b>Sign in</b>, then <b>Used the old Study Kit? Bring your progress</b>):<textarea class="move-code" readonly rows="3">${code}</textarea>`; const t = $(".move-code", note); t.focus(); t.select(); };
      try { navigator.clipboard.writeText(code).then(done, show); } catch (e) { show(); }
    };
  }).catch(() => {});
})();
