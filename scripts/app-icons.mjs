// One-off: writes public/apps/<slug>/icon.webp from each app's own icon.
// The sources live in the app repositories, not in this one, so this is run
// by hand when an icon changes: node scripts/app-icons.mjs <path to repos>
// Annura and Hilalia have no icon yet; theirs are placeholders drawn for this
// site (docs/brand/placeholder-icons) until the apps ship a real one.
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const repos = process.argv[2];
if (!repos) throw new Error("usage: node scripts/app-icons.mjs <repos dir>");
const arcade = (n) => `esyapps-arcade-ten/games/${n}/store/icon-1024.png`;
const sources = {
  autonarrate: "autonarrate/public/icon-512.png",
  hyathlete: "hyathlete/assets/icon.png",
  marpesia: "marpesia/assets/brand/icon.png",
  yumika: "yumika/assets/icon.png",
  winkway: "winkway/assets/icon.png",
  qilto:
    "qilto-ios-source/ios/App/App/Assets.xcassets/AppIcon.appiconset/AppIcon-512@2x.png",
  signalseed: arcade("06-signal-seed"),
  foldbloom: arcade("03-fold-bloom"),
  hushloop: arcade("09-hush-loop"),
  inkrelay: arcade("10-ink-relay"),
  nestledger: arcade("05-nest-ledger"),
};
const placeholders = ["annura", "hilalia"];
// Icons with transparent rounded corners are flattened onto their own
// background so the site can round every icon the same way in CSS.
const flatten = { autonarrate: "#1b1d22" };

const write = async (slug, input) => {
  fs.mkdirSync(`public/apps/${slug}`, { recursive: true });
  let img = sharp(input);
  if (flatten[slug]) img = img.flatten({ background: flatten[slug] });
  await img
    .resize(384, 384)
    .webp({ quality: 90 })
    .toFile(`public/apps/${slug}/icon.webp`);
  console.log(slug, fs.statSync(`public/apps/${slug}/icon.webp`).size);
};
for (const [slug, rel] of Object.entries(sources))
  await write(slug, path.join(repos, rel));
for (const slug of placeholders)
  await write(
    slug,
    fs.readFileSync(`docs/brand/placeholder-icons/${slug}.svg`),
  );
