// Local QA only, not a deployed backend. Mirrors clean URLs from static export.
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { gzipSync } from "node:zlib";
const root = path.resolve("out");
const { redirects } = JSON.parse(fs.readFileSync("vercel.json", "utf8"));
http
  .createServer((req, res) => {
    let name;
    try {
      name = decodeURIComponent(new URL(req.url, "http://localhost").pathname);
    } catch {
      res.writeHead(400).end();
      return;
    }
    // Same path redirects Vercel serves from vercel.json (host rules skipped).
    const aliases = Object.fromEntries(
      redirects.filter((r) => !r.has).map((r) => [r.source, r.destination]),
    );
    if (aliases[name]) {
      res.writeHead(301, { Location: aliases[name] }).end();
      return;
    }
    let file = path.resolve(root, "." + name);
    if (!file.startsWith(root + path.sep) && file !== root) {
      res.writeHead(403).end();
      return;
    }
    if (fs.existsSync(file + ".html")) file += ".html";
    else if (fs.existsSync(file) && fs.statSync(file).isDirectory())
      file = path.join(file, "index.html");
    if (!fs.existsSync(file)) {
      res.writeHead(404).end("Not found");
      return;
    }
    const types = {
      ".html": "text/html; charset=utf-8",
      ".js": "text/javascript",
      ".css": "text/css",
      ".png": "image/png",
      ".jpg": "image/jpeg",
      ".svg": "image/svg+xml",
      ".webp": "image/webp",
      ".mp4": "video/mp4",
      ".woff2": "font/woff2",
      ".xml": "application/xml",
      ".txt": "text/plain",
    };
    const ext = path.extname(file);
    const headers = {
      "Content-Type": types[ext] || "application/octet-stream",
      "Cache-Control": name.startsWith("/_next/")
        ? "public, max-age=31536000, immutable"
        : "public, max-age=0, must-revalidate",
      Vary: "Accept-Encoding",
    };
    if (
      /gzip/.test(req.headers["accept-encoding"] || "") &&
      [".html", ".js", ".css", ".xml", ".txt", ".svg"].includes(ext)
    ) {
      headers["Content-Encoding"] = "gzip";
      res.writeHead(200, headers).end(gzipSync(fs.readFileSync(file)));
    } else {
      res.writeHead(200, headers);
      fs.createReadStream(file).pipe(res);
    }
  })
  .listen(8091, "127.0.0.1", () =>
    console.log("Static preview: http://localhost:8091"),
  );
