// After npm run build and npm run serve, run node scripts/check-store-links.mjs.
// Set CHROME_PATH if Chrome isn't installed in its usual location.
import assert from "node:assert/strict";
import puppeteer from "puppeteer-core";
import { apps } from "../lib/apps.ts";

const browser = await puppeteer.launch({
  ...(process.env.CHROME_PATH
    ? { executablePath: process.env.CHROME_PATH }
    : { channel: "chrome" }),
});
try {
  const page = await browser.newPage();
  await page.setViewport({
    width: 390,
    height: 844,
    isMobile: true,
    hasTouch: true,
  });
  await page.emulateMediaFeatures([
    { name: "prefers-reduced-motion", value: "reduce" },
  ]);
  for (const app of apps) {
    const stores = [app.appStore, app.googlePlay].filter(Boolean);
    if (!stores.length) continue;
    for (const lang of ["en", ...(app.languages ?? [])]) {
      const path = `/${app.slug}?lang=${lang}`;
      await page.goto(`http://127.0.0.1:8091${path}`);
      await page.waitForSelector(`html[lang="${lang}"]`);
      await page.evaluate(() => document.fonts.ready);
      for (const href of stores) {
        const hit = await page.$eval(`.cta-row a[href="${href}"]`, (link) => {
          link.scrollIntoView({ block: "center", behavior: "instant" });
          const { left, top, width, height } = link.getBoundingClientRect();
          return [0.3, 0.5, 0.9].every((x) =>
            link.contains(
              document.elementFromPoint(left + width * x, top + height / 2),
            ),
          );
        });
        assert.ok(hit, `Blocked store link on ${path}: ${href}`);
      }
      console.log("Passed", path);
    }
  }
} finally {
  await browser.close();
}
