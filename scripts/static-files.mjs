import fs from "node:fs";
import * as fontkit from "fontkit";
import sharp from "sharp";
fs.mkdirSync("public", { recursive: true });
fs.mkdirSync("docs/brand", { recursive: true });
const locales = ["en", "tr", "de", "fr", "es"];
// App slugs are read from lib/apps.ts so the sitemap cannot drift from the routes.
const slugs = [
  ...fs
    .readFileSync("lib/apps.ts", "utf8")
    .matchAll(/^\s*slug: "([a-z0-9-]+)"/gm),
].map((m) => m[1]);
const paths = [
  ...locales.flatMap((l) =>
    ["", "privacy", "terms"].map(
      (p) =>
        `https://esyapps.com${l === "en" ? "" : "/" + l}${p ? "/" + p : ""}`,
    ),
  ),
  ...slugs.flatMap((s) => [
    `https://esyapps.com/${s}`,
    `https://esyapps.com/${s}/support`,
    // first-party privacy pages kept as static files under public/<slug>/privacy
    ...(fs.existsSync(`public/${s}/privacy/index.html`)
      ? [`https://esyapps.com/${s}/privacy/`]
      : []),
  ]),
];
fs.writeFileSync(
  "public/sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${paths.map((p) => `<url><loc>${p}</loc></url>`).join("")}</urlset>`,
);
fs.writeFileSync(
  "public/robots.txt",
  "User-agent: *\nAllow: /\n\nSitemap: https://esyapps.com/sitemap.xml\n",
);
const sans = fontkit.openSync(
  "node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
);
const serif = fontkit.openSync(
  "node_modules/@fontsource-variable/fraunces/files/fraunces-latin-wght-normal.woff2",
);
function lettering(font, text, size, x, y, color, spacing = 0) {
  const run = font.layout(text);
  const scale = size / font.unitsPerEm;
  let offset = 0;
  let svg = "";
  for (let i = 0; i < run.glyphs.length; i++) {
    const p = run.positions[i];
    svg += `<path fill="${color}" transform="translate(${x + offset + p.xOffset * scale},${y - p.yOffset * scale}) scale(${scale},${-scale})" d="${run.glyphs[i].path.toSVG()}"/>`;
    offset += p.xAdvance * scale + spacing;
  }
  return svg;
}
const advance = (font, text, size) =>
  (font.layout(text).advanceWidth * size) / font.unitsPerEm;
function wrap(content, w = 1200, h = 630) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><rect width="100%" height="100%" fill="#0B0B0D"/>${content}</svg>`;
}
const og = wrap(
  `<defs><radialGradient id="g" cx="88%" cy="100%" r="75%"><stop offset="0" stop-color="#FF6B1A" stop-opacity=".55"/><stop offset=".55" stop-color="#FF6B1A" stop-opacity=".12"/><stop offset="1" stop-color="#FF6B1A" stop-opacity="0"/></radialGradient></defs><rect width="1200" height="630" fill="url(#g)"/><path d="M80 80H1120M80 550H1120" stroke="#2c2c31"/>${lettering(serif, "ESYAPPS", 146, 78, 357, "#F4F1EA")}${lettering(serif, ".", 146, 78 + advance(serif, "ESYAPPS", 146), 357, "#FF6B1A")}<rect x="80" y="401" width="80" height="4" fill="#FF6B1A"/>`,
);
await sharp(Buffer.from(og)).png().toFile("public/og.png");
const variants = [
  ["01-editorial", lettering(serif, "ESYAPPS", 100, 60, 205, "#F4F1EA")],
  ["02-studio", lettering(sans, "ESYAPPS", 88, 60, 205, "#F4F1EA", 6)],
  [
    "03-two-tone",
    lettering(sans, "ESY", 88, 60, 205, "#FF8A3D", 3) +
      lettering(sans, "APPS", 88, 243, 205, "#F4F1EA", 3),
  ],
];
for (const [name, paths] of variants) {
  const svg = wrap(paths, 760, 320);
  fs.writeFileSync(`docs/brand/${name}.svg`, svg);
  await sharp(Buffer.from(svg)).png().toFile(`docs/brand/${name}.png`);
}
const board = wrap(
  variants
    .map(
      ([name, paths], i) =>
        `<g transform="translate(0,${i * 320})">${paths}</g><path d="M60 ${(i + 1) * 320}H700" stroke="#2c2c31"/>`,
    )
    .join(""),
  760,
  960,
);
fs.writeFileSync("docs/brand/alternatives.svg", board);
await sharp(Buffer.from(board)).png().toFile("docs/brand/alternatives.png");
