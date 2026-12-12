import sharp from "sharp";
import * as fontkit from "fontkit";
import { iconFor } from "../lib/apps.ts";

// Use the site's bundled fonts, including the Turkish glyphs in Latin Extended.
const fonts = ["latin", "latin-ext"].map((subset) =>
  fontkit.openSync(
    `node_modules/@fontsource-variable/inter/files/inter-${subset}-wght-normal.woff2`,
  ),
);
function text(value, x, y, size, stroke, color, maxWidth) {
  let width = 0;
  const paths = Array.from(value, (char) => {
    const code = char.codePointAt(0);
    const font = fonts.find((f) => f.hasGlyphForCodePoint(code));
    const glyph = font.glyphForCodePoint(code);
    const path = `<path transform="translate(${width} 0)" d="${glyph.path.toSVG()}"/>`;
    width += glyph.advanceWidth;
    return path;
  });
  const scale = Math.min(size / fonts[0].unitsPerEm, maxWidth / width);
  return `<g fill="${color}" stroke="${color}" stroke-width="${stroke}" stroke-linejoin="round" transform="translate(${x} ${y}) scale(${scale} ${-scale})">${paths.join("")}</g>`;
}

// Only use real screenshots. Apps with concept renders get a large icon instead.
const screens = {
  hyathlete: "today",
  yumika: "hob",
  winkway: "swap",
  qilto: "hero",
};
export async function shareImage(app, lang, file) {
  const [bg, , accent, secondary] = app.theme;
  const screen = screens[app.slug];
  const size = screen ? 128 : 330;
  const icon = await sharp("public" + iconFor(app))
    .resize(size, size)
    .composite([
      {
        input: Buffer.from(
          `<svg width="${size}" height="${size}"><rect width="100%" height="100%" rx="${size * 0.22}"/></svg>`,
        ),
        blend: "dest-in",
      },
    ])
    .png()
    .toBuffer();
  const layers = [
    { input: icon, left: screen ? 76 : 765, top: screen ? 80 : 150 },
  ];
  if (screen) {
    const { data, info } = await sharp(
      `public/apps/${app.slug}/device-${screen}-hero.webp`,
    )
      .resize({ height: 555 })
      .png()
      .toBuffer({ resolveWithObject: true });
    layers.push({
      input: data,
      left: 930 - Math.round(info.width / 2),
      top: 38,
    });
  }
  const line = app.tagline[lang];
  const split =
    line.length > 27 ? line.lastIndexOf(" ", Math.ceil(line.length * 0.6)) : -1;
  const lines =
    split > 0 ? [line.slice(0, split), line.slice(split + 1)] : [line];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
    <defs><radialGradient id="light"><stop stop-color="${secondary}" stop-opacity=".58"/><stop offset="1" stop-color="${bg}" stop-opacity="0"/></radialGradient></defs>
    <rect width="1200" height="630" fill="${bg}"/>
    <circle cx="930" cy="315" r="565" fill="url(#light)"/>
    <g stroke="${accent}" fill="none" opacity=".26"><circle cx="930" cy="315" r="252"/><circle cx="930" cy="315" r="301"/></g>
    ${text("ESYAPPS", screen ? 232 : 76, screen ? 157 : 155, 29, 72, accent, 250)}
    ${text(app.name, 70, screen ? 343 : 307, 112, 82, "#ffffff", 605)}
    ${lines.map((l, i) => text(l, 76, (screen ? 432 : 400) + i * 59, 46, 24, "#f4f1ea", 605)).join("")}
  </svg>`;
  const info = await sharp(Buffer.from(svg))
    .composite(layers)
    .jpeg({ quality: 88, mozjpeg: true })
    .toFile(file);
  if (info.size >= 300000)
    throw new Error(`${file} exceeds the preview budget`);
}
