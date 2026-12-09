// Width candidates of the hero phone renders (device-*-hero@2x.webp -> -600w, -1200w), so a phone does not
// download the 1,706 px file for a 300 px slot. Run after scripts/device-renders.mjs.
import fs from "node:fs";
import sharp from "sharp";
for (const slug of fs.readdirSync("public/apps"))
  for (const f of fs.readdirSync(`public/apps/${slug}`)) {
    if (!f.endsWith("-hero@2x.webp")) continue;
    for (const width of [600, 1200])
      await sharp(`public/apps/${slug}/${f}`)
        .resize({ width })
        .webp({ quality: 84, alphaQuality: 92, effort: 6 })
        .toFile(`public/apps/${slug}/${f.replace("@2x.webp", `-${width}w.webp`)}`);
    console.log(slug, f);
  }
