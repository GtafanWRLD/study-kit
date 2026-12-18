// Local preview. /        the claude.ai version (site/)
//                /web/    the GitHub Pages version with sign-in (docs/)
//                /old     the page before the redesign
const http = require("http"), fs = require("fs"), path = require("path");
const types = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8" };
http.createServer((q, r) => {
  const u = q.url.split("?")[0];
  let f = u.startsWith("/old") ? "original.html" : u.startsWith("/web/") ? path.join("docs", u.slice(5) || "index.html") : "site/index.html";
  f = path.join(__dirname, f);
  if (!f.startsWith(__dirname) || !fs.existsSync(f)) { r.statusCode = 404; return r.end("not found"); }
  r.setHeader("content-type", types[path.extname(f)] || "application/octet-stream"); r.setHeader("cache-control", "no-store");
  r.end(fs.readFileSync(f));
}).listen(4173, () => console.log("up"));
