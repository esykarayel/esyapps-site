import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { load } from "cheerio";

const read = (file) => fs.readFileSync(file, "utf8");
const all = ["en", "tr", "de", "fr", "es"];
const pages = {
  "annura/terms": all,
  "annura/privacy": all,
  "hilalia/privacy": ["en", "tr"],
  "winkway/app-privacy": ["en", "tr"],
  "marpesia/app-privacy": all,
  "hyathlete/app-privacy": all,
  "yumika/app-privacy": all,
};
const apps = read("lib/apps.ts");
const sitemap = read("public/sitemap.xml");
for (const [route, locales] of Object.entries(pages)) {
  test(route + " has valid sections, contact and local links", () => {
    const html = read("public/" + route + "/index.html");
    const $ = load(html);
    assert.equal($("section").length, locales.length);
    assert.equal($("script, iframe, form").length, 0);
    assert.ok(sitemap.includes("<loc>https://esyapps.com/" + route + "/</loc>"));
    if (route.endsWith("privacy")) {
      assert.ok(apps.includes('privacy: "/' + route + '/"'));
    }
    for (const lang of locales) {
      const section = $("#" + lang);
      assert.equal(section.attr("lang"), lang);
      assert.equal($('nav a[href="#' + lang + '"]').length, 1);
      assert.equal(section.find("h2").length, 1);
      assert.ok(section.find('a[href^="mailto:"]').length);
      const text = section.text();
      assert.doesNotMatch(text, /undefined|\[object Object\]|EMİN DEĞİLİM/);
      if (route === "annura/terms") {
        const phrase = {en:"one-time purchase",tr:"tek seferlik satın alım",de:"Einmalkauf",fr:"achat unique",es:"compra única"}[lang];
        assert.ok(text.includes(phrase));
        assert.ok(section.find('a[href="https://esyapps.com/annura/privacy/#' + lang + '"]').length);
      } else {
        assert.match(text, /LevelPlay/);
        if (route === "marpesia/app-privacy") {
          assert.match(text, /Unity Ads/);
          assert.doesNotMatch(text, /\bMeta\b|Audience Network|Facebook/i);
        } else {
          assert.match(text, /Meta Audience Network/);
        }
      }
    }
    $("a").each((_, anchor) => {
      const href = $(anchor).attr("href");
      assert.match(href, /^(https:\/\/|mailto:|#)/);
      if (href.startsWith("https://esyapps.com/annura/")) {
        const url = new URL(href);
        assert.ok(load(read("public" + url.pathname + "index.html"))(url.hash).length);
      }
    });
  });
}
