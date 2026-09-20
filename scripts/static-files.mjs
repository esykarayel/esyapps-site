import fs from "node:fs";
import * as fontkit from "fontkit";
import sharp from "sharp";
fs.mkdirSync("public", { recursive: true });
fs.mkdirSync("docs/brand", { recursive: true });
const locales = ["en", "tr", "de", "fr", "es"];
const paths = locales.flatMap((l) =>
  ["", "privacy", "terms"].map(
    (p) =>
      `https://www.esyapps.com${l === "en" ? "" : "/" + l}${p ? "/" + p : ""}`,
  ),
);
fs.writeFileSync(
  "public/sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${paths.map((p) => `<url><loc>${p}</loc></url>`).join("")}</urlset>`,
);
fs.writeFileSync(
  "public/robots.txt",
  "User-agent: *\nAllow: /\n\nSitemap: https://www.esyapps.com/sitemap.xml\n",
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
function wrap(content, w = 1200, h = 630) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><rect width="100%" height="100%" fill="#f2f3f5"/>${content}</svg>`;
}
const og = wrap(
  `<path d="M80 80H1120M80 550H1120" stroke="#cbd0d6"/>${lettering(serif, "ESYAPPS", 146, 78, 357, "#242830")}<rect x="80" y="401" width="80" height="4" fill="#b94b0a"/>`,
);
await sharp(Buffer.from(og)).png().toFile("public/og.png");
const approvedLogo = `<svg xmlns="http://www.w3.org/2000/svg" width="500" height="100" viewBox="0 0 500 100">${lettering(serif, "ESYAPPS", 90, 0, 80, "#242830")}</svg>`;
fs.writeFileSync("public/logo.svg", approvedLogo);
await sharp(Buffer.from(approvedLogo))
  .resize(1500, 300)
  .png()
  .toFile("docs/brand/approved-logo.png");
fs.writeFileSync("docs/brand/approved-logo.svg", approvedLogo);
const variants = [
  ["01-editorial", lettering(serif, "ESYAPPS", 100, 60, 205, "#242830")],
  ["02-studio", lettering(sans, "ESYAPPS", 88, 60, 205, "#242830", 6)],
  [
    "03-two-tone",
    lettering(sans, "ESY", 88, 60, 205, "#b94b0a", 3) +
      lettering(sans, "APPS", 88, 243, 205, "#242830", 3),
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
        `<g transform="translate(0,${i * 320})">${paths}</g><path d="M60 ${(i + 1) * 320}H700" stroke="#3b4149"/>`,
    )
    .join(""),
  760,
  960,
);
fs.writeFileSync("docs/brand/alternatives.svg", board);
await sharp(Buffer.from(board)).png().toFile("docs/brand/alternatives.png");
