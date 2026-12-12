// Static legal documents. Edit the matching docs/{privacy,terms} source.
import fs from "node:fs";

const LANGS = {
  English: ["en", "English"],
  Türkçe: ["tr", "Türkçe"],
  Deutsch: ["de", "Deutsch"],
  Français: ["fr", "Français"],
  Español: ["es", "Español"],
};
const PAGES = {
  "annura/terms": { name: "Annura", type: "terms" },
  "annura/privacy": { name: "Annura" },
  "marpesia/app-privacy": { name: "Marpesia" },
  "yumika/app-privacy": { name: "Yumika" },
  "hyathlete/app-privacy": { name: "HyAthlete" },
  "winkway/app-privacy": { name: "Winkway" },
  "hilalia/privacy": {
    name: "Hilalia",
    // The Hilalia text has no per-language title or date line; the source file's header gives both.
    head: {
      en: ["Privacy Policy", "Last updated: 12 December 2026"],
      tr: ["Gizlilik Politikası", "Son güncelleme: 12 Aralık 2026"],
    },
  },
};

const esc = (s) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const inline = (s) =>
  esc(s)
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/https?:\/\/[^\s<)]+[^\s<).,;]/g, (u) => `<a href="${u}">${u}</a>`)
    .replace(/[\w.+-]+@[\w-]+\.[\w.]+\w/g, (m) => `<a href="mailto:${m}">${m}</a>`);

function body(md) {
  const out = [];
  let para = [], list = [];
  const flush = () => {
    if (para.length) out.push(`<p>${para.map(inline).join("<br>")}</p>`);
    if (list.length) out.push(`<ul>${list.map((l) => `<li>${inline(l)}</li>`).join("")}</ul>`);
    para = []; list = [];
  };
  for (const line of md.split("\n")) {
    const t = line.trim();
    if (!t) flush();
    else if (t.startsWith("### ")) { flush(); out.push(`<h3>${inline(t.slice(4))}</h3>`); }
    else if (t.startsWith("- ")) { if (para.length) { const p = para; para = []; out.push(`<p>${p.map(inline).join("<br>")}</p>`); } list.push(t.slice(2)); }
    else { if (list.length) flush(); para.push(t); }
  }
  flush();
  return out;
}

for (const [route, page] of Object.entries(PAGES)) {
  const slug = route.split("/")[0];
  const kind = page.type || "privacy";
  const title = kind === "terms" ? "Terms of Use" : "Privacy Policy";
  const src = fs.readFileSync(`docs/${kind}/${slug}.md`, "utf8");
  const sections = src.split(/^---\s*$/m).map((s) => s.trim()).filter(Boolean).map((s) => {
    const [first, ...rest] = s.split("\n");
    const [id, label] = LANGS[first.replace(/^## /, "").trim()];
    let html = body(rest.join("\n"));
    if (page.head?.[id]) html = [`<h2>${page.head[id][0]}</h2>`, `<p>${page.head[id][1]}</p>`, ...html];
    else html[0] = html[0].replace(/^<p><strong>(.+?)<\/strong><br>/, "<h2>$1</h2>\n<p>");
    return { id, label, html: html.join("\n") };
  });
  const nav = sections.map((s) => `<a href="#${s.id}" lang="${s.id}">${s.label}</a>`).join("");
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${page.name} · ${title}</title><link rel="stylesheet" href="/qilto/style.css"><style>main{overflow-wrap:anywhere}section{scroll-margin-top:1rem}nav{flex-wrap:wrap}a:focus-visible{outline:2px solid currentColor}</style></head><body><main>
<h1>${page.name} · ${title}</h1>
<nav style="position:static">${nav}</nav>
${sections.map((s) => `\n<section id="${s.id}" lang="${s.id}">\n${s.html}\n</section>`).join("\n")}
</main></body></html>
`;
  const file = `public/${route}/index.html`;
  if (process.argv.includes("--check")) {
    if (fs.readFileSync(file, "utf8") !== html) throw new Error("Outdated legal page " + route);
  } else {
    fs.mkdirSync(`public/${route}`, { recursive: true });
    fs.writeFileSync(file, html);
  }
  console.log(route, sections.map((s) => s.id).join(" "));
}
