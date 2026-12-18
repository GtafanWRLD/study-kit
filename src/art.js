// Build-time drawings. Light comes from the top left.
const R = n => Math.round(n * 10) / 10;

const DEFS = `<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs>
<linearGradient id="satin" x1="0" y1="0" x2=".7" y2="1"><stop offset="0" stop-color="#ffd3e0"/><stop offset=".45" stop-color="#f79dba"/><stop offset="1" stop-color="#e26a92"/></linearGradient>
<linearGradient id="fold" x1="0" y1="0" x2="1" y2=".4"><stop offset="0" stop-color="#e8789c"/><stop offset="1" stop-color="#b93a69"/></linearGradient>
<linearGradient id="tail" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e57399"/><stop offset=".5" stop-color="#f9abc4"/><stop offset="1" stop-color="#f28fb0"/></linearGradient>
<radialGradient id="pearl" cx=".34" cy=".3" r=".8"><stop offset="0" stop-color="#fff"/><stop offset=".5" stop-color="#fdeff3"/><stop offset="1" stop-color="#dfb3c3"/></radialGradient>
<symbol id="bow" viewBox="0 0 200 152">
<path d="M96 72C86 94 66 118 42 140l20-4 8 15C90 126 102 100 106 78Z" fill="url(#tail)"/><path d="M104 72c10 22 30 46 54 68l-20-4-8 15C110 126 98 100 94 78Z" fill="url(#tail)"/>
<path d="M98 62C80 28 40 4 18 18 0 30 4 80 22 93c20 12 60-6 76-24Z" fill="url(#satin)"/><path d="M102 62c18-34 58-58 80-44 18 12 14 62-4 75-20 12-60-6-76-24Z" fill="url(#satin)"/>
<path d="M92 65C74 50 46 38 31 45c-8 6-6 25 3 30 15 6 42-1 58-9Z" fill="url(#fold)"/><path d="M108 65c18-15 46-27 61-20 8 6 6 25-3 30-15 6-42-1-58-9Z" fill="url(#fold)"/>
<path d="M86 48C68 28 42 15 26 21M114 48c18-20 42-33 58-27" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="3.5" stroke-linecap="round"/>
<path d="M78 76c-14 8-32 13-45 12M122 76c14 8 32 13 45 12" fill="none" stroke="#c84c79" stroke-opacity=".45" stroke-width="2.5" stroke-linecap="round"/>
<path d="M87 53c5-7 21-7 26 0 5 8 5 18 0 26-5 7-21 7-26 0-5-8-5-18 0-26Z" fill="url(#satin)"/><path d="M93 54c-3 7-3 17 0 24M106 54c4 7 4 17 0 24" fill="none" stroke="#c84c79" stroke-opacity=".5" stroke-width="2" stroke-linecap="round"/>
</symbol>
<symbol id="heart" viewBox="0 0 28 25"><path d="M14 24C4 16.500 1 12 1 7.600 1 3.700 4 1 7.500 1 10.300 1 12.700 2.500 14 5c1.300-2.500 3.700-4 6.500-4C24 1 27 3.700 27 7.600c0 4.400-3 8.900-13 16.400Z"/></symbol>
<symbol id="flower" viewBox="0 0 60 60">${[0, 72, 144, 216, 288].map(a => `<path d="M30 30C17 24 17 5 30 4c13 1 13 20 0 26Z" fill="${a % 144 ? "#bfa3ee" : "#cdb6f4"}" stroke="#fff" stroke-width="2.500" transform="rotate(${a} 30 30)"/>`).join("")}<circle cx="30" cy="30" r="7" fill="#ffd566"/></symbol>
</defs></svg>`;

// pearls threaded along a curve
function pearls(p0, p1, p2, p3, r) {
  const at = t => [0, 1].map(k => (1 - t) ** 3 * p0[k] + 3 * (1 - t) ** 2 * t * p1[k] + 3 * (1 - t) * t * t * p2[k] + t ** 3 * p3[k]);
  let out = "", last = at(0), gap = 0;
  for (let t = 0; t <= 1; t += .002) { const p = at(t); gap += Math.hypot(p[0] - last[0], p[1] - last[1]); last = p; if (gap >= r * 2.05 || t === 0) { gap = 0; out += `<circle cx="${R(p[0])}" cy="${R(p[1])}" r="${r}" fill="url(#pearl)"/>`; } }
  return out;
}
const pen = (x, y, rot, body, dark, tip) => `<g transform="translate(${x} ${y}) rotate(${rot})"><rect x="5" y="9" width="30" height="176" rx="12" fill="#b4496f" opacity=".16"/><rect width="30" height="112" y="62" rx="9" fill="${body}"/><path d="M20 62h10v103a9 9 0 0 1-9 9h-1Z" fill="${dark}" opacity=".55"/><rect y="56" width="30" height="9" fill="#fff"/><path d="M4 56h22l-5-26H9Z" fill="${dark}"/><path d="M9 30h12V12L9 19Z" fill="${tip}"/><rect x="5" y="76" width="5" height="78" rx="2.500" fill="#fff" opacity=".7"/></g>`;
const line = (y, n, a, w0, hl, mark) => { const w = w0 + 27; return `<text x="108" y="${y}" font-size="27" fill="#43202d"><tspan fill="#2a55a5" font-weight="700">${n}</tspan> ${a}</text><path d="M${w + 5} ${y - 12}h${hl - 8}" stroke="${mark[1]}" stroke-width="21" stroke-linecap="round"/><text x="${w}" y="${y}" font-size="27" font-weight="700" fill="#7a1238">${mark[0]}</text>`; };

const HERO = `<svg class="hero-art" viewBox="0 0 560 450" role="img" aria-label="A spiral notebook of graph paper with a pink satin bow, pearls and three highlighters">
<defs><pattern id="sq" width="15" height="15" patternUnits="userSpaceOnUse"><path d="M15 0H0V15" fill="none" stroke="#f9d3df" stroke-width="1"/></pattern></defs>
<g transform="rotate(-4 260 240)">
<rect x="58" y="76" width="388" height="344" rx="18" fill="#b4496f" opacity=".18"/>
<rect x="52" y="64" width="388" height="346" rx="18" fill="#f28fb0"/><rect x="52" y="64" width="388" height="338" rx="18" fill="#f9b3c9"/>
<rect x="60" y="62" width="374" height="330" rx="12" fill="#f1d5de"/><rect x="60" y="58" width="374" height="330" rx="12" fill="#fff"/><rect x="60" y="58" width="374" height="330" rx="12" fill="url(#sq)"/>
<path d="M96 58v330" stroke="#f28fb0" stroke-width="2"/>
${Array.from({ length: 11 }, (_, i) => { const y = 78 + i * 29; return `<circle cx="78" cy="${y}" r="5.500" fill="#a94a6d"/><path d="M78 ${y}C74 ${y - 12} 44 ${y - 14} 43 ${y - 2}c0 9 18 11 33 4" fill="none" stroke="#c98095" stroke-width="5" stroke-linecap="round"/><path d="M76 ${y - 3}C70 ${y - 12} 48 ${y - 11} 45 ${y - 4}" fill="none" stroke="#ffeaf0" stroke-width="1.800" stroke-linecap="round"/>`; }).join("")}
<g font-family="Caveat, Segoe Print, cursive">
<text x="108" y="122" font-size="45" font-weight="700" fill="#7a1238">Three Questions</text><path d="M110 134c40-7 70 6 110-1s70 5 108-2" fill="none" stroke="#7a1238" stroke-width="2.500" stroke-linecap="round"/>
${line(184, "1.", "the right time?", 262, 34, ["now", "#b9e6ea"])}
${line(234, "2.", "the right person?", 272, 88, ["beside you", "#ffe08a"])}
${line(284, "3.", "the right thing?", 270, 70, ["do good", "#ddcdf7"])}
<text x="108" y="342" font-size="25" fill="#7a1238" transform="rotate(-2 108 342)">kindness, wisdom, forgiveness</text></g>
<use href="#heart" x="356" y="322" width="24" height="22" fill="#e26a92"/><use href="#flower" x="368" y="334" width="58" height="58"/>
</g>
<g>${pen(470, 196, 14, "#8fd3da", "#4aa7b1", "#4aa7b1")}${pen(508, 214, 22, "#ffd25e", "#dca51f", "#dca51f")}${pen(436, 234, 5, "#c3a7f0", "#9270cf", "#9270cf")}</g>
${pearls([20, 30], [120, 92], [250, 74], [392, 40], 7)}${pearls([430, 62], [500, 96], [540, 80], [552, 26], 7)}
<use href="#bow" x="306" y="-14" width="206" height="157"/>
<use href="#heart" x="14" y="396" width="34" height="30" fill="#f79dba"/><use href="#heart" x="4" y="372" width="18" height="16" fill="#ffc2d4"/>
</svg>`;

module.exports = { DEFS, HERO };
