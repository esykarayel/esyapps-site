// Write small, standalone documents after Next's static export. Preview crawlers
// receive all metadata in the first response, without React or language negotiation.
import fs from "node:fs";
import { apps, iconFor } from "../lib/apps.ts";
import { shareCopy } from "./share-copy.mjs";
import { shareImage } from "./share-image.mjs";

const origin = "https://esyapps.com";
const locales = {
  en: "en_US",
  tr: "tr_TR",
  de: "de_DE",
  fr: "fr_FR",
  es: "es_ES",
};
const labels = {
  en: ["Download on the App Store", "Get it on Google Play"],
  tr: ["App Store’dan indir", "Google Play’den indir"],
  de: ["Im App Store laden", "Bei Google Play herunterladen"],
  fr: ["Télécharger sur l’App Store", "Télécharger sur Google Play"],
  es: ["Descargar en el App Store", "Descargar en Google Play"],
};
// These apps have localized card text but no full translated app page yet.
const summaries = {
  annura: [
    "Track weekly habits and yearly goals offline, without an account.",
    "Haftalık alışkanlıklarını ve yıllık hedeflerini hesap açmadan, çevrimdışı takip et.",
  ],
  winkway: [
    "Swap a pair of arrows each turn to guide every light home.",
    "Her turda iki okun yerini değiştirerek her ışığı kendi evine ulaştır.",
  ],
  qilto: [
    "Pin a point on the ring, then cast one line through the target.",
    "Çember üzerinde bir nokta seç ve hedefin içinden geçen bir çizgi çiz.",
  ],
};
function description(app, lang) {
  const summary = summaries[app.slug];
  if (summary) return summary[lang === "en" ? 0 : 1];
  if (lang === "en") return app.lead;
  if (app.slug === "yumika" && lang === "tr")
    return "Yumika hobilerine ayırdığın zamanı takip eder ve molaların için zekâ oyunları sunar.";
  const file = `public/apps/${app.slug}/l10n/${lang}.json`;
  return JSON.parse(fs.readFileSync(file, "utf8"))[app.lead];
}

function escape(text) {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function page(app, lang, path, { title: rawTitle, line, image }) {
  const title = escape(rawTitle);
  const desc = escape(description(app, lang));
  const [ios, android] = labels[lang];
  const [bg, surface, accent] = app.theme;
  return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title>
<meta name="description" content="${desc}">
<link rel="canonical" href="${origin}${path}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="ESYAPPS">
<meta property="og:locale" content="${locales[lang]}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${desc}">
<meta property="og:url" content="${origin}${path}">
<meta property="og:image" content="${origin}${image}">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${title}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${title}">
<meta name="twitter:description" content="${desc}">
<meta name="twitter:image" content="${origin}${image}">
<meta name="twitter:image:alt" content="${title}">
<link rel="icon" href="${iconFor(app)}">
<style>
body{margin:0;min-height:100svh;display:grid;place-items:center;text-align:center;
font:1rem/1.45 system-ui,sans-serif;color:#fff;background:radial-gradient(ellipse at top,${accent}33,transparent 65%),${bg}}
main{padding:2rem 1.25rem;width:min(22rem,100% - 2.5rem)}
img{border-radius:23%;box-shadow:0 16px 48px #0005}
h1{margin:1rem 0 .25rem;font-size:clamp(2rem,10vw,3.5rem);letter-spacing:-.04em}
p{margin:0 auto 2rem;font-size:1.2rem;text-wrap:balance;color:#fffd}
a{display:block;padding:1rem;border-radius:2rem;text-decoration:none;background:${accent};color:#080808;font-weight:700}
a+a{margin-top:.85rem;background:${surface};color:white;box-shadow:inset 0 0 0 1px ${accent}}
</style>
</head>
<body>
<main>
<img src="${iconFor(app)}" alt="" width="124" height="124">
<h1>${escape(app.name)}</h1>
<p>${escape(line)}</p>
<a id="ios" href="${escape(app.appStore)}">${ios}</a>
${app.googlePlay ? `<a id="android" href="${escape(app.googlePlay)}">${android}</a>` : ""}
</main>
<script>
(() => {
  const ua = navigator.userAgent;
  if (/whatsapp|facebookexternalhit|facebookcatalog|meta-external|telegram|bot|crawler|spider|preview/i.test(ua)) return;
  const android = /Android/i.test(ua);
  if (!android && !/iPhone|iPad|iPod/i.test(ua)) return;
  const play = android && document.getElementById("android");
  location.replace((play || document.getElementById("ios")).href);
})();
</script>
</body>
</html>`;
}

let count = 0;
for (const app of apps.filter((a) => a.status === "live" && a.appStore)) {
  for (const lang of new Set(["en", "tr", ...(app.languages ?? [])])) {
    const path = `/${app.slug}/get${lang === "en" ? "" : "-" + lang}`;
    const copy = shareCopy(app, lang);
    await shareImage(app, copy.line, "out" + copy.image);
    fs.writeFileSync("out" + path + ".html", page(app, lang, path, copy));
    count++;
  }
}
console.log(`Exported ${count} share pages and JPEGs`);
