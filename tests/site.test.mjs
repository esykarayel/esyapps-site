import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { load } from "cheerio";
import { preferredPath } from "../lib/language-redirect.mjs";
const languages = ["en", "tr", "de", "fr", "es"];
// Slugs and privacy targets are read from the source of truth, lib/apps.ts.
const appsSource = fs.readFileSync("lib/apps.ts", "utf8");
const apps = appsSource
  .split(/\n  \{\n/)
  .slice(1)
  .map((block) => ({
    slug: block.match(/slug: "([^"]+)"/)[1],
    name: block.match(/name: "([^"]+)"/)[1],
    email: block.match(/email: "([^"]+)"/)[1],
    privacy: block.match(/privacy: "([^"]+)"/)?.[1],
    languages: [
      ...(block.match(/^    languages: \[([^\]]+)\]/m)?.[1] ?? "").matchAll(
        /"([a-z]+)"/g,
      ),
    ].map((m) => m[1]),
  }));
const vercel = JSON.parse(fs.readFileSync("vercel.json", "utf8"));
const redirectFor = (p) =>
  vercel.redirects.find((r) => !r.has && r.source === p)?.destination;
// An internal href resolves to an exported page, a static directory index
// (e.g. /qilto/privacy/) or a path redirect declared in vercel.json.
const resolves = (href) => {
  const p = href.split("#")[0].split("?")[0];
  if (p === "/") return true;
  const clean = p.replace(/\/$/, "");
  return (
    fs.existsSync(`out${clean}.html`) ||
    fs.existsSync(`out${clean}/index.html`) ||
    Boolean(redirectFor(clean))
  );
};
const assertLocalResources = ($) => {
  for (const el of $(
    "script[src],link[rel=stylesheet],link[rel=preload],img[src]",
  )) {
    // an image preload for a srcset carries its URLs in imagesrcset, no href
    const set = $(el).attr("imagesrcset") || $(el).attr("srcset") || "";
    const urls = [
      $(el).attr("src") || $(el).attr("href"),
      ...set.split(",").map((c) => c.trim().split(/\s+/)[0]),
    ].filter(Boolean);
    assert.ok(urls.length > 0, $.html(el));
    for (const src of urls) {
      assert.ok(src.startsWith("/") && !src.startsWith("//"), src);
      if (set) assert.ok(fs.existsSync("out" + src), src);
    }
  }
};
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
        new URL("https://esyapps.com" + (route || "/")).href,
      );
      assert.equal($("link[rel=alternate][hreflang]").length, 6);
      assert.match($("meta[name=robots]").attr("content"), /index, follow/);
      assert.ok($('meta[property="og:title"]').attr("content"));
      assert.equal($("form,iframe").length, 0);
      assertLocalResources($);
      for (const el of $("a[href]")) {
        const href = $(el).attr("href");
        if (href.startsWith("/") && !href.startsWith("/#"))
          assert.ok(resolves(href), `${route || "/"} → ${href}`);
      }
      assert.equal($("nav[aria-label] a[lang]").length, 10);
    }
});
test("every app has a themed English page and a support page that export cleanly", () => {
  assert.equal(apps.length, 13);
  for (const app of apps)
    for (const sub of ["", "/support"]) {
      const route = `/${app.slug}${sub}`;
      const file = `out${route}.html`;
      assert.ok(fs.existsSync(file), file);
      const html = fs.readFileSync(file, "utf8");
      const $ = load(html);
      assert.equal($("html").attr("lang"), "en", route);
      assert.equal($("h1").length, 1, route);
      assert.match($("h1").text(), new RegExp(app.name), route);
      assert.equal(
        $("link[rel=canonical]").attr("href"),
        "https://esyapps.com" + route,
      );
      // Translated app pages list their ?lang= variants (+ en, x-default).
      const alt = !sub && app.languages?.length ? app.languages.length + 2 : 0;
      assert.equal($("link[rel=alternate][hreflang]").length, alt, route);
      if (alt)
        assert.equal(
          $('link[rel=alternate][hreflang="tr"]').attr("href"),
          `https://esyapps.com${route}?lang=tr`,
        );
      assert.match($("meta[name=robots]").attr("content"), /index, follow/);
      assert.ok($('meta[property="og:title"]').attr("content"));
      assert.equal($("form,iframe").length, 0);
      // App pages are English-only: no language negotiation script.
      assert.ok(!html.includes("esyapps-language"), route);
      assert.match($("html").attr("style") || "", /--a:/, route);
      assertLocalResources($);
      const hrefs = $("a[href]")
        .map((_, el) => $(el).attr("href"))
        .get();
      for (const href of hrefs)
        if (href.startsWith("/") && !href.startsWith("/#"))
          assert.ok(resolves(href), `${route} → ${href}`);
      assert.ok(hrefs.includes(`/${app.slug}/support`), route);
      assert.ok(
        hrefs.some((h) => h.startsWith(`mailto:${app.email}?subject=`)),
        route,
      );
      const privacy = !app.privacy
        ? null
        : app.privacy.startsWith("/")
          ? app.privacy
          : `/${app.slug}/privacy`;
      if (privacy) assert.ok(hrefs.includes(privacy), `${route} privacy`);
      else assert.ok(!hrefs.some((h) => /privacy/.test(h)), route);
      if (app.privacy && !app.privacy.startsWith("/"))
        assert.equal(redirectFor(`/${app.slug}/privacy`), app.privacy);
    }
});
test("app pages show real, local, sized screenshots and explain features", () => {
  const withShots = [
    "hyathlete",
    "yumika",
    "winkway",
    "qilto",
    "signalseed",
    "marpesia",
  ];
  for (const app of apps) {
    const html = fs.readFileSync(`out/${app.slug}.html`, "utf8");
    const $ = load(html);
    const imgs = $("main img").get();
    for (const el of imgs) {
      const src = $(el).attr("src");
      // its own screenshots, plus the icons of the apps in "More from the studio"
      assert.ok(
        (src.startsWith(`/apps/${app.slug}/`) && src.endsWith(".webp")) ||
          /^\/apps\/[a-z]+\/icon\.webp$/.test(src),
        src,
      );
      assert.ok(fs.existsSync("out" + src), src);
      assert.ok(Number($(el).attr("width")) > 0, src);
      assert.ok(Number($(el).attr("height")) > 0, src);
      // the animated copy of an icon is decoration: hidden, with an empty alt
      if ($(el).hasClass("app-icon-fx")) {
        assert.equal($(el).attr("alt"), "", src);
        assert.equal($(el).attr("aria-hidden"), "true", src);
      } else assert.ok($(el).attr("alt"), src);
    }
    // only the hero screenshot loads eagerly
    assert.ok(
      imgs.filter((el) => $(el).attr("loading") !== "lazy").length <= 1,
      app.slug,
    );
    if (withShots.includes(app.slug)) {
      assert.ok(imgs.length >= 4, `${app.slug} screenshots`);
      assert.ok($(".story").length >= 2, `${app.slug} stories`);
    }
    assert.ok($("#features .feature h3").length >= 4, app.slug);
  }
  const hy = load(fs.readFileSync("out/hyathlete.html", "utf8"));
  assert.ok(hy(".story").length >= 8);
  // the movement and recipe libraries each have a story and a feature
  for (const name of ["Movement library", "Recipe library"]) {
    assert.ok(hy(".story .eyebrow").text().includes(name), name);
    assert.ok(hy("#features .feature h3").text().includes(name), name);
  }
  // movement clips are local, silent and never load before they are played
  const clips = hy("main video[data-clip]").get();
  assert.equal(clips.length, 6); // three in the movement story, the same three in the gallery
  for (const el of clips) {
    assert.match(hy(el).attr("src"), /^\/apps\/hyathlete\/move-[a-z-]+\.mp4$/);
    assert.equal(hy(el).attr("preload"), "none");
    assert.ok(hy(el).attr("muted") !== undefined);
  }
  assert.ok(hy(".track.shots img").length >= 9);
  const an = load(fs.readFileSync("out/autonarrate.html", "utf8"));
  assert.ok(an(".pipeline li").length >= 5);
  // every committed screenshot is used on its app's page
  for (const slug of fs.readdirSync("public/apps"))
    for (const f of fs.readdirSync(`public/apps/${slug}`))
      assert.ok(
        fs
          .readFileSync(`out/${slug}.html`, "utf8")
          .includes(`/apps/${slug}/${f}`),
        `unused ${slug}/${f}`,
      );
});
test("every app is shown with its own icon, and the portfolio works without scripts", () => {
  const home = load(fs.readFileSync("out/index.html", "utf8"));
  const cards = home("#apps .track .app-card").get();
  assert.equal(cards.length, apps.length);
  for (const [i, app] of apps.entries()) {
    assert.ok(fs.existsSync(`public/apps/${app.slug}/icon.webp`), app.slug);
    const card = home(cards[i]);
    // a plain link to the app page: the ring is added by script on top of it
    assert.equal(card.attr("href"), `/${app.slug}`);
    assert.equal(
      card.find("img").attr("src"),
      `/apps/${app.slug}/icon.webp`,
      app.slug,
    );
    assert.equal(card.find("img").attr("loading"), "lazy");
    const page = load(fs.readFileSync(`out/${app.slug}.html`, "utf8"));
    assert.equal(
      page(".app-hero .hero-icon img").attr("src"),
      `/apps/${app.slug}/icon.webp`,
    );
  }
  assert.ok(home("#apps [data-prev]").attr("aria-label"));
  assert.ok(home("#apps [data-next]").attr("aria-label"));
  assert.equal(home("#apps[data-ring]").length, 1);
});
test("QILTO store-facing pages and app-ads.txt survive the redesign", () => {
  const privacy = fs.readFileSync("public/qilto/privacy/index.html", "utf8");
  assert.match(privacy, /QILTO\. Privacy/);
  assert.equal(
    fs.readFileSync("out/qilto/privacy/index.html", "utf8"),
    privacy,
  );
  for (const id of languages) assert.match(privacy, new RegExp(`id="${id}"`));
  assert.ok(!fs.existsSync("public/qilto/index.html"));
  const $ = load(fs.readFileSync("out/qilto.html", "utf8"));
  const hrefs = $("a[href]")
    .map((_, el) => $(el).attr("href"))
    .get();
  assert.ok(hrefs.includes("/qilto/privacy/"));
  assert.ok(hrefs.includes("/qilto/support"));
  assert.ok(fs.existsSync("out/app-ads.txt"));
  assert.ok(vercel.headers.some((h) => h.source === "/app-ads.txt"));
  // /autonarrate and /hyathlete are real pages now, not redirects.
  for (const p of ["/autonarrate", "/hyathlete"])
    assert.equal(redirectFor(p), undefined);
  assert.ok(
    vercel.redirects.some((r) => r.has?.[0]?.value === "www.esyapps.com"),
  );
});
test("app pages are never language-negotiated", () => {
  for (const app of apps)
    for (const pathname of [`/${app.slug}`, `/${app.slug}/support`])
      assert.equal(
        preferredPath({
          pathname,
          browserLanguages: ["tr-TR"],
          userAgent: "Mozilla/5.0",
        }),
        null,
      );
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
  const locs = [
    ...fs
      .readFileSync("public/sitemap.xml", "utf8")
      .matchAll(/<loc>([^<]+)<\/loc>/g),
  ].map((m) => m[1]);
  assert.equal(new Set(locs).size, locs.length);
  for (const l of ["https://esyapps.com", "https://esyapps.com/tr/privacy"])
    assert.ok(locs.includes(l), l);
  for (const app of apps) {
    assert.ok(locs.includes(`https://esyapps.com/${app.slug}`), app.slug);
    assert.ok(
      locs.includes(`https://esyapps.com/${app.slug}/support`),
      app.slug,
    );
    if (fs.existsSync(`public/${app.slug}/privacy/index.html`))
      assert.ok(
        locs.includes(`https://esyapps.com/${app.slug}/privacy/`),
        app.slug,
      );
  }
  // translated app pages announce their ?lang= variants, and every app page has JSON-LD
  for (const app of apps) {
    const html = fs.readFileSync(`out/${app.slug}.html`, "utf8");
    for (const l of app.languages ?? [])
      assert.ok(
        html.includes(`hrefLang="${l}"`) || html.includes(`hreflang="${l}"`),
        `${app.slug} ${l}`,
      );
    const ld = load(html)('script[type="application/ld+json"]').html();
    assert.equal(JSON.parse(ld).name, app.name);
  }
});
test("phones are rendered 3D devices and moves play as loops", () => {
  for (const app of apps) {
    const $ = load(fs.readFileSync(`out/${app.slug}.html`, "utf8"));
    // every phone on the page is a render, in the hero and in the stories
    const hero = $(".app-hero .device img").attr("src") ?? "";
    if (!$(".app-hero .device.web").length)
      assert.match(hero, /\/device-[a-z0-9]+-hero\.webp$/, app.slug);
    for (const el of $(".frame-phone img").get())
      assert.match($(el).attr("src"), /\/device-[a-z0-9]+-[ab]\.webp$/);
    for (const el of $("main img[src*='/device-']").get())
      assert.ok(
        fs.statSync("out" + $(el).attr("src")).size < 250 * 1024,
        $(el).attr("src"),
      );
  }
  const mp = load(fs.readFileSync("out/marpesia.html", "utf8"));
  const loops = mp("main video[data-clip]").get();
  assert.equal(loops.length, 7);
  for (const el of loops) {
    assert.ok(fs.existsSync("out" + mp(el).attr("src")));
    assert.ok(mp(el).attr("muted") !== undefined);
    assert.ok(mp(el).attr("loop") !== undefined);
    assert.equal(mp(el).attr("preload"), "none");
  }
});
test("the home page counts the real number of apps and describes the studio by its work", () => {
  for (const [lang, file] of [
    ["en", "index"],
    ["tr", "tr"],
    ["de", "de"],
    ["fr", "fr"],
    ["es", "es"],
  ]) {
    const $ = load(fs.readFileSync(`out/${file}.html`, "utf8"));
    assert.equal($(".stats dd").first().text(), String(apps.length), lang);
    assert.equal($("#studio .step").length, 4, lang);
    const own = [
      $("title").text(),
      $('meta[name="description"]').attr("content"),
      $(".hero").text(),
      $("#studio").text(),
      $("#apps h2").text(),
    ].join(" ");
    assert.doesNotMatch(own, /\b(AI|KI|IA)\b|yapay|\d+ (products|ürün)/, lang);
  }
});

test("app pages with a language switcher have every text translated", async () => {
  const { pageStrings } = await import("../scripts/page-strings.mjs");
  const source = fs.readFileSync("lib/apps.ts", "utf8");
  const localized = [...source.matchAll(/slug: "([a-z]+)"[\s\S]*?email:/g)]
    .filter((m) => /languages: \[/.test(m[0]))
    .map((m) => [
      m[1],
      [...m[0].match(/languages: \[([^\]]+)\]/)[1].matchAll(/"([a-z]+)"/g)].map(
        (x) => x[1],
      ),
    ]);
  assert.ok(localized.length >= 1);
  for (const [slug, langs] of localized) {
    const strings = [
      ...pageStrings(`out/${slug}.html`),
      ...pageStrings(`out/${slug}/support.html`),
    ];
    const page = fs.readFileSync(`out/${slug}.html`, "utf8");
    for (const lang of ["en", ...langs])
      assert.match(
        page,
        new RegExp(`data-lang="${lang}"`),
        `${slug} ${lang} button`,
      );
    for (const lang of langs) {
      const d = JSON.parse(
        fs.readFileSync(`public/apps/${slug}/l10n/${lang}.json`, "utf8"),
      );
      const missing = strings.filter((s) => !(s in d));
      assert.deepEqual(missing, [], `${slug} ${lang}`);
    }
  }
});
