import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { load } from "cheerio";
import { preferredPath } from "../lib/language-redirect.mjs";
const languages = ["en", "tr", "de", "fr", "es"];
test("language negotiation respects explicit pages, choices, bots and fragments", () => {
  const input = {
    pathname: "/",
    browserLanguages: ["tr-TR"],
    userAgent: "Mozilla/5.0",
  };
  assert.equal(preferredPath(input), "/tr");
  assert.equal(
    preferredPath({
      ...input,
      pathname: "/privacy",
      hash: "#contact",
      search: "?a=1",
    }),
    "/tr/privacy?a=1#contact",
  );
  assert.equal(preferredPath({ ...input, stored: "en" }), null);
  assert.equal(preferredPath({ ...input, stored: "de", seen: "1" }), "/de");
  assert.equal(preferredPath({ ...input, seen: "1" }), null);
  assert.equal(preferredPath({ ...input, pathname: "/fr" }), null);
  assert.equal(preferredPath({ ...input, userAgent: "Googlebot" }), null);
  assert.equal(
    preferredPath({ ...input, browserLanguages: ["nl", "ja"] }),
    null,
  );
});
test("all 15 exported routes have exact language, SEO, links, and no external resources", () => {
  for (const lang of languages)
    for (const page of ["", "privacy", "terms"]) {
      const route =
        (lang === "en" ? "" : "/" + lang) + (page ? "/" + page : "");
      const file = route ? `out${route}.html` : "out/index.html";
      const $ = load(fs.readFileSync(file, "utf8"));
      assert.equal($("html").attr("lang"), lang);
      assert.equal($("h1").length, 1);
      assert.equal(
        new URL($("link[rel=canonical]").attr("href")).href,
        new URL("https://www.esyapps.com" + (route || "/")).href,
      );
      assert.equal($("link[rel=alternate][hreflang]").length, 6);
      assert.match($("meta[name=robots]").attr("content"), /index, follow/);
      assert.ok($('meta[property="og:title"]').attr("content"));
      assert.equal($("form,iframe").length, 0);
      for (const el of $(
        "script[src],link[rel=stylesheet],link[rel=preload],img[src]",
      )) {
        const src = $(el).attr("src") || $(el).attr("href");
        assert.ok(src.startsWith("/"), src);
      }
      for (const el of $("a[href]")) {
        const href = $(el).attr("href");
        if (href.startsWith("/") && !href.startsWith("/#")) {
          const p = href.split("#")[0];
          assert.ok(
            fs.existsSync(p === "/" ? "out/index.html" : `out${p}.html`),
            href,
          );
          const fragment = href.split("#")[1];
          if (fragment) {
            const target = load(
              fs.readFileSync(
                p === "/" ? "out/index.html" : `out${p}.html`,
                "utf8",
              ),
            );
            assert.equal(target(`[id="${fragment}"]`).length, 1, href);
          }
        }
      }
      assert.equal($("nav[aria-label] a[lang]").length, 10);
    }
});
test("static hosting uses www canonical redirects without the Next server adapter", () => {
  const config = JSON.parse(fs.readFileSync("vercel.json"));
  assert.equal(config.framework, null);
  assert.equal(config.outputDirectory, "out");
  const redirect = config.redirects.find((r) =>
    r.has?.some((h) => h.type === "host"),
  );
  assert.equal(redirect.has[0].value, "esyapps.com");
  assert.equal(redirect.destination, "https://www.esyapps.com/:path*");
  assert.equal(redirect.statusCode, 301);
  assert.match(
    fs.readFileSync("public/sitemap.xml", "utf8"),
    /https:\/\/www\.esyapps\.com\//,
  );
  assert.ok(fs.existsSync("out/logo.svg"));
});
test("translations preserve structure and product links; legal text stays at two paragraphs", () => {
  const en = JSON.parse(fs.readFileSync("messages/en.json"));
  const flatten = (o, p = "") =>
    Object.entries(o)
      .flatMap(([k, v]) =>
        v && typeof v === "object" && !Array.isArray(v)
          ? flatten(v, p + k + ".")
          : [p + k],
      )
      .sort();
  for (const l of languages) {
    const m = JSON.parse(fs.readFileSync(`messages/${l}.json`));
    assert.deepEqual(flatten(m), flatten(en));
    for (const p of ["autonarrate", "hyathlete", "travels", "bobo"]) {
      assert.equal(m[p].name, en[p].name);
      assert.equal(m[p].href, en[p].href);
    }
    assert.equal(m.privacy.paragraphs.length, 2);
    assert.equal(m.terms.paragraphs.length, 2);
  }
  assert.equal(
    (fs.readFileSync("public/sitemap.xml", "utf8").match(/<loc>/g) || [])
      .length,
    15,
  );
});
