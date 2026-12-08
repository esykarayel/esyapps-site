// Renders the phones on the app pages: a real 3D device around each
// screenshot, saved as a transparent webp at twice its display size.
//
//   node scripts/device-renders.mjs [slug ...]
//
// Run by hand when a screenshot in assets/screens/ changes. It needs the
// phone3d renderer (three.js in headless Chromium), which is not part of this
// repository: set PHONE3D to its folder (default /home/user/store-art/lib/phone3d).
// The site build only reads the results: public/apps/<slug>/device-*.webp and
// lib/device-renders.json (their sizes).
//
// Poses: `hero` is the angled phone at the top of a page, `a` is a phone
// turned slightly to the right (feature rows, the tour, the gallery) and `b`
// its mirror image, for the second phone of a pair. Every screenshot of one
// pose is rendered with the same camera, so the frames of the tour line up.
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import sharp from "sharp";

const PHONE3D = process.env.PHONE3D ?? "/home/user/store-art/lib/phone3d";
const require = createRequire(path.join(PHONE3D, "index.js"));
const phone3d = require("./index.js");
const chrome = require("./chrome.js");
const { chromium } = require("playwright");

const DEVICE = "iphone";
const { sw: SW, sh: SH } = phone3d.DEVICES[DEVICE];
const POSES = {
  hero: { rx: -5, ry: -21, rz: 4, width: 700 },
  a: { rx: -3, ry: 15, rz: -1.2, width: 620 },
  b: { rx: -3, ry: -15, rz: 1.2, width: 620 },
};

// kind: `full` is a complete phone screen with its status bar; `bare` is a
// full screen without one (the status bar is drawn on); `web` is a capture of
// a web build, set under the status bar on the page's own background;
// `concept` has no screenshot yet and gets a drawn placeholder screen.
// shots: name -> the poses it is shown in.
const APPS = {
  hyathlete: {
    kind: "full",
    shots: {
      today: ["hero", "a"],
      haftam: ["a"],
      plan: ["a", "b"],
      coach: ["a"],
      run: ["a"],
      share: ["a", "b"],
      nutrition: ["a"],
      strategy: ["a"],
      recovery: ["a", "b"],
    },
  },
  yumika: {
    kind: "bare",
    shots: {
      hob: ["hero", "a"],
      ch: ["a"],
      su: ["a"],
      word: ["a", "b"],
      pattern: ["a"],
      rule: ["a", "b"],
      league: ["a"],
      dark: ["a"],
    },
  },
  winkway: {
    kind: "web",
    shots: {
      swap: ["hero", "a"],
      mid: ["a"],
      win: ["a", "b"],
      levels: ["a"],
      l39: ["a", "b"],
      home: ["a"],
    },
  },
  qilto: {
    kind: "full",
    shots: {
      hero: ["hero", "a"],
      ready: ["a", "b"],
      won: ["a"],
      stars: ["a", "b"],
    },
  },
  signalseed: {
    kind: "full",
    shots: {
      route: ["hero", "a", "b"],
      guided: ["a"],
      bloom: ["a"],
      garden: ["a"],
    },
  },
  foldbloom: {
    kind: "full",
    shots: { fold: ["hero", "a"], first: ["a"], bloom: ["a"], workshop: ["a"] },
  },
  hushloop: {
    kind: "full",
    shots: { play: ["hero", "a"], lesson: ["a"], listen: ["a"], result: ["a"] },
  },
  inkrelay: {
    kind: "full",
    shots: { trail: ["hero", "a"], lesson: ["a"], sealed: ["a"] },
  },
  nestledger: {
    kind: "full",
    shots: { weigh: ["hero", "a"], guided: ["a"], balanced: ["a"] },
  },
  marpesia: { kind: "concept", shots: { concept: ["hero"] } },
  annura: { kind: "concept", shots: { concept: ["hero"] } },
  hilalia: { kind: "concept", shots: { concept: ["hero"] } },
};

const appsSource = fs.readFileSync("lib/apps.ts", "utf8");
function appInfo(slug) {
  const block = appsSource.slice(appsSource.indexOf(`slug: "${slug}"`));
  return {
    name: block.match(/name: "([^"]+)"/)[1],
    theme: JSON.parse(block.match(/theme: (\[[^\]]+\])/)[1]),
  };
}
const dataUrl = (file, type) =>
  `data:image/${type};base64,${fs.readFileSync(file).toString("base64")}`;
const luminance = ({ r, g, b }) => (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
async function edgeColour(file, edge) {
  const { height } = await sharp(file).metadata();
  // a few pixels at the left of that edge: the page colour, not the content
  const [r, g, b] = await sharp(file)
    .extract({
      left: 2,
      top: edge === "top" ? 0 : height - 4,
      width: 8,
      height: 4,
    })
    .resize(1, 1)
    .removeAlpha()
    .raw()
    .toBuffer();
  return { r, g, b };
}
const rgb = ({ r, g, b }) => `rgb(${r},${g},${b})`;

/** The HTML of one complete phone screen, SW x SH points. */
async function screenHtml(slug, name, kind) {
  const base = `<!doctype html><meta charset="utf-8"><style>
    html,body{margin:0;width:${SW}px;height:${SH}px;overflow:hidden}
    img{display:block}</style>`;
  const file = `assets/screens/${slug}/${name}.webp`;
  if (kind === "concept") {
    const { name: title, theme } = appInfo(slug);
    const [bg, surface, a, a2] = theme;
    const icon = dataUrl(`public/apps/${slug}/icon.webp`, "webp");
    const bar =
      "display:block;height:11px;border-radius:99px;background:rgba(255,255,255,.16)";
    const card = `<span style="display:grid;gap:11px;padding:14px;border:1px solid rgba(255,255,255,.1);border-radius:20px;background:rgba(255,255,255,.05)">`;
    return (
      base +
      `<body style="font:600 17px/1.2 Inter,system-ui,sans-serif;color:#fff;
        background:radial-gradient(120% 55% at 50% 0%,color-mix(in srgb,${a} 26%,transparent),transparent 70%),linear-gradient(180deg,${surface},${bg})">
      <div style="position:absolute;inset:74px 24px 46px;display:flex;flex-direction:column">
        <div style="display:flex;align-items:center;gap:11px">
          <i style="width:30px;height:30px;border-radius:10px;background:linear-gradient(135deg,${a},${a2})"></i>
          <span style="flex:1">${title}</span>
          <i style="width:46px;height:19px;border-radius:99px;background:rgba(255,255,255,.14)"></i>
        </div>
        <div style="flex:1;display:grid;place-items:center">
          <img src="${icon}" style="width:250px;height:250px;border-radius:56px;box-shadow:0 40px 80px -30px rgba(0,0,0,.8)">
        </div>
        <div style="display:grid;gap:11px">
          <i style="${bar};width:72%;background:linear-gradient(90deg,${a},${a2})"></i>
          <i style="${bar};width:46%"></i>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:11px;margin-top:8px">
            ${card}<b style="width:25px;height:25px;border-radius:8px;background:color-mix(in srgb,${a2} 80%,transparent)"></b><i style="${bar};width:60%"></i></span>
            ${card}<b style="width:25px;height:25px;border-radius:8px;background:color-mix(in srgb,${a} 80%,transparent)"></b><i style="${bar};width:40%"></i></span>
          </div>
        </div>
        <div style="display:flex;justify-content:space-around;margin-top:20px;padding-top:17px;border-top:1px solid rgba(255,255,255,.08)">
          <i style="width:39px;height:8px;border-radius:99px;background:${a}"></i>
          ${`<i style="width:25px;height:8px;border-radius:99px;background:rgba(255,255,255,.18)"></i>`.repeat(3)}
        </div>
      </div>${chrome.overlay(DEVICE, { color: "#fff" })}`
    );
  }
  const src = dataUrl(file, "webp");
  if (kind === "full")
    return (
      base +
      `<body><img src="${src}" style="width:100%;height:100%;object-fit:cover;object-position:top">`
    );
  const top = await edgeColour(file, "top");
  const ink = luminance(top) > 0.55 ? "#000" : "#fff";
  if (kind === "bare")
    return (
      base +
      `<body><img src="${src}" style="width:100%;height:100%;object-fit:cover;object-position:top">` +
      chrome.overlay(DEVICE, { color: ink })
    );
  // web: the capture starts under the status bar; the page colour fills the rest
  const bottom = await edgeColour(file, "bottom");
  const inset = chrome.SAFE[DEVICE].top - 10;
  return (
    base +
    `<body style="background:linear-gradient(${rgb(top)} 0 ${inset}px,${rgb(bottom)} ${inset}px)">
     <div style="position:absolute;left:0;top:${inset}px;width:100%">
       <img src="${src}" style="width:100%">
       <i style="position:absolute;inset:auto 0 0;height:28px;background:linear-gradient(transparent,${rgb(bottom)})"></i>
     </div>` +
    chrome.overlay(DEVICE, { color: ink })
  );
}

const only = process.argv.slice(2);
const manifestFile = "lib/device-renders.json";
const manifest = fs.existsSync(manifestFile)
  ? JSON.parse(fs.readFileSync(manifestFile, "utf8"))
  : {};
const tmp = fs.mkdtempSync("/tmp/device-renders-");
const browser = await chromium.launch();
const page = await browser.newPage({
  viewport: { width: SW, height: SH },
  deviceScaleFactor: 4,
});
const renderer = await phone3d.launch();
const sizes = {};
for (const [slug, app] of Object.entries(APPS)) {
  if (only.length && !only.includes(slug)) continue;
  for (const [name, poses] of Object.entries(app.shots)) {
    await page.setContent(await screenHtml(slug, name, app.kind));
    await page.waitForFunction(() =>
      [...document.images].every((i) => i.complete && i.naturalWidth),
    );
    const screen = path.join(tmp, `${slug}-${name}.png`);
    await page.screenshot({ path: screen });
    for (const pose of poses) {
      const { width, ...angles } = POSES[pose];
      const canvas = [Math.round(width * 1.6), Math.round(width * 2.8)];
      const im = await renderer.render({
        device: DEVICE,
        screen,
        canvas,
        cx: canvas[0] / 2,
        cy: canvas[1] / 2,
        width,
        ...angles,
        scale: 2,
      });
      const out = `public/apps/${slug}/device-${name}-${pose}.webp`;
      const info = await sharp(im.png)
        .resize({ width: Math.round(im.w), kernel: "lanczos3" })
        .webp({ quality: 84, alphaQuality: 90, effort: 6 })
        .toFile(out);
      // the same render at its native size, for dense screens (srcset 2x)
      await sharp(im.png)
        .webp({ quality: 82, alphaQuality: 90, effort: 6 })
        .toFile(out.replace(/\.webp$/, "@2x.webp"));
      // one pose, one size: the frames of the tour must line up
      sizes[pose] ??= [info.width, info.height];
      if (sizes[pose][0] !== info.width || sizes[pose][1] !== info.height)
        throw new Error(
          `${out}: ${info.width}x${info.height}, expected ${sizes[pose]}`,
        );
      (manifest[`${slug}/${name}`] ??= {})[pose] = [info.width, info.height];
      console.log(
        out,
        `${info.width}x${info.height}`,
        `${Math.round(info.size / 1024)} KB`,
      );
    }
  }
}
await renderer.close();
await browser.close();
fs.rmSync(tmp, { recursive: true });
fs.writeFileSync(
  manifestFile,
  JSON.stringify(
    Object.fromEntries(
      Object.entries(manifest).sort(([x], [y]) => x.localeCompare(y)),
    ),
    null,
    2,
  ) + "\n",
);
