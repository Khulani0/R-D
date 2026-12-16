// Serves dist/ with brotli compression and long cache headers, the way Cloudflare Pages does, so Lighthouse numbers
// are close to production. Usage: node tests/serve-compressed.mjs 4323
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";
const root = path.resolve("dist"), port = Number(process.argv[2] || 4323);
const types = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".svg": "image/svg+xml", ".png": "image/png", ".webp": "image/webp", ".woff2": "font/woff2", ".xml": "application/xml", ".txt": "text/plain" };
http.createServer((req, res) => {
  let p = decodeURIComponent(new URL(req.url, "http://x").pathname);
  let f = path.join(root, p); if (!f.startsWith(root)) { res.writeHead(403).end(); return; }
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, "index.html");
  if (!fs.existsSync(f)) { res.writeHead(404, { "Content-Type": "text/html" }).end(fs.readFileSync(path.join(root, "404.html"))); return; }
  const ext = path.extname(f), buf = fs.readFileSync(f);
  const h = { "Content-Type": types[ext] || "application/octet-stream", "Cache-Control": p.startsWith("/_astro/") ? "public, max-age=31536000, immutable" : p.startsWith("/images/") ? "public, max-age=604800" : "public, max-age=0, must-revalidate" };
  const text = [".html", ".css", ".js", ".svg", ".xml", ".txt"].includes(ext);
  if (text && /br/.test(req.headers["accept-encoding"] || "")) { h["Content-Encoding"] = "br"; res.writeHead(200, h).end(zlib.brotliCompressSync(buf)); }
  else res.writeHead(200, h).end(buf);
}).listen(port, () => console.log("serving dist on", port));
