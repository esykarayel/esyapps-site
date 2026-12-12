// Run against npm run serve after npm run build. No external requests.
import assert from "node:assert/strict";
import { load } from "cheerio";
import sharp from "sharp";
import { shareCopy } from "./share-copy.mjs";
import { apps } from "../lib/apps.ts";

const origin = "https://esyapps.com";
async function get(path, type) {
  const response = await fetch("http://127.0.0.1:8091" + path, {
    redirect: "error",
    headers: { "user-agent": "WhatsApp/2.24 Android" },
  });
  assert.equal(response.status, 200, path);
  assert.equal(response.headers.get("content-type")?.split(";")[0], type, path);
  return response;
}
let count = 0;
for (const app of apps.filter((a) => a.status === "live" && a.appStore)) {
  for (const lang of new Set(["en", "tr", ...(app.languages ?? [])])) {
    const path = "/" + app.slug + (lang === "en" ? "/get" : "/get-" + lang);
    const $ = load(await (await get(path, "text/html")).text());
    const { image, line, title } = shareCopy(app, lang);
    const meta = (key) => {
      const attr = key.startsWith("og:") ? "property" : "name";
      const nodes = $(`head meta[${attr}="${key}"]`);
      assert.equal(nodes.length, 1, path + " " + key);
      const value = nodes.attr("content")?.trim();
      assert.ok(value, path + " " + key);
      return value;
    };
    assert.equal($("html").attr("lang"), lang);
    assert.equal($('meta[http-equiv="refresh"]').length, 0);
    assert.equal(meta("og:url"), origin + path);
    assert.equal(meta("og:type"), "website");
    assert.equal(meta("og:title"), title);
    assert.equal($("title").text(), title);
    assert.equal($("main p").text(), line);
    assert.equal(meta("og:image:alt"), title);
    assert.equal(meta("og:description"), meta("description"));
    assert.equal(meta("og:image"), origin + image);
    assert.equal(meta("og:image:type"), "image/jpeg");
    assert.equal(meta("twitter:card"), "summary_large_image");
    for (const key of ["title", "description", "image", "image:alt"])
      assert.equal(meta("twitter:" + key), meta("og:" + key));
    assert.deepEqual(
      $("a")
        .map((_, a) => $(a).attr("href"))
        .get(),
      [app.appStore, app.googlePlay].filter(Boolean),
    );
    const bytes = Buffer.from(
      await (await get(image, "image/jpeg")).arrayBuffer(),
    );
    const { width, height, format } = await sharp(bytes).metadata();
    assert.equal(format, "jpeg");
    assert.deepEqual([width, height], [1200, 630]);
    assert.equal(meta("og:image:width"), String(width));
    assert.equal(meta("og:image:height"), String(height));
    assert.ok(bytes.length < 300000, image);
    console.log(path, bytes.length);
    count++;
  }
}
assert.ok(count > 0);
console.log(`Verified ${count} pages and images`);
