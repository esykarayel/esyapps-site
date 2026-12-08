// One-off: writes public/apps/<slug>/icon.webp from each app's own icon.
// The sources live in the app repositories, not in this one, so this is run
// by hand when an icon changes: node scripts/app-icons.mjs <path to repos>
// Hilalia's icon was chosen by Elif on 2026-12-08 (docs/brand/icons); the app
// repo does not carry it yet. Annura has no icon yet; its placeholder is drawn
// for this site (docs/brand/placeholder-icons) until one is chosen.
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const repos = process.argv[2];
if (!repos) throw new Error("usage: node scripts/app-icons.mjs <repos dir>");
const arcade = (n) => `esyapps-arcade-ten/games/${n}/store/icon-1024.png`;
const sources = {
  autonarrate: "autonarrate/app/icon.png",
  hyathlete: "hyathlete/assets/icon.png",
  marpesia: "marpesia/assets/brand/icon.png",
  yumika: "yumika/assets/icon.png",
  winkway: "winkway/assets/icon.png",
  qilto:
    "qilto-ios-source/ios/App/App/Assets.xcassets/AppIcon.appiconset/AppIcon-512@2x.png",
  signalseed: arcade("06-signal-seed"),
  hushloop: arcade("09-hush-loop"),
  inkrelay: arcade("10-ink-relay"),
  nestledger: arcade("05-nest-ledger"),
};
const placeholders = ["annura"];
// Icons with transparent rounded corners are flattened onto their own
// background so the site can round every icon the same way in CSS.
const flatten = {};
// The AutoNarrate icon is drawn with its own rounded corners on black; the
// centre is cropped so the site's rounding never shows those corners.
const crop = { autonarrate: 0.9 };

const write = async (slug, input) => {
  fs.mkdirSync(`public/apps/${slug}`, { recursive: true });
  let img = sharp(input);
  if (flatten[slug]) img = img.flatten({ background: flatten[slug] });
  if (crop[slug]) {
    const { width, height } = await sharp(input).metadata();
    const w = Math.round(width * crop[slug]);
    const h = Math.round(height * crop[slug]);
    img = img.extract({
      left: Math.round((width - w) / 2),
      top: Math.round((height - h) / 2),
      width: w,
      height: h,
    });
  }
  await img
    .resize(384, 384)
    .webp({ quality: 90 })
    .toFile(`public/apps/${slug}/icon.webp`);
  console.log(slug, fs.statSync(`public/apps/${slug}/icon.webp`).size);
};
for (const [slug, rel] of Object.entries(sources))
  await write(slug, path.join(repos, rel));
await write("hilalia", "docs/brand/icons/hilalia.png");
// Fold Bloom: new icon chosen by Elif on 2026-12-08; the game build still
// carries the old one until App Manager ships it.
await write("foldbloom", "docs/brand/icons/foldbloom.png");
for (const slug of placeholders)
  await write(
    slug,
    fs.readFileSync(`docs/brand/placeholder-icons/${slug}.svg`),
  );
