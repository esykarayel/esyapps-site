import lighthouse from "lighthouse";
import * as chromeLauncher from "chrome-launcher";
import fs from "node:fs";
fs.mkdirSync("docs/lighthouse", { recursive: true });
const scores = [];
for (const lang of ["en", "tr", "de", "fr", "es"]) {
  // Isolate every locale from prior runs' browser/instrumentation state.
  // Keep identical default simulated mobile throttling for all five.
  const chrome = await chromeLauncher.launch({
    chromeFlags: ["--headless", "--no-first-run", "--disable-gpu"],
  });
  try {
    const url = "http://localhost:8091" + (lang === "en" ? "/" : "/" + lang);
    const result = await lighthouse(
      url,
      {
        port: chrome.port,
        output: ["html", "json"],
        onlyCategories: ["performance", "accessibility", "seo"],
        logLevel: "error",
      },
      {
        extends: "lighthouse:default",
        settings: {
          formFactor: "mobile",
          screenEmulation: {
            mobile: true,
            width: 412,
            height: 823,
            deviceScaleFactor: 1.75,
            disabled: false,
          },
          locale: "en-US",
        },
      },
    );
    const lhr = result.lhr;
    fs.writeFileSync(`docs/lighthouse/${lang}.html`, result.report[0]);
    fs.writeFileSync(`docs/lighthouse/${lang}.json`, result.report[1]);
    const row = {
      lang,
      url: lhr.finalDisplayedUrl,
      performance: lhr.categories.performance.score * 100,
      accessibility: lhr.categories.accessibility.score * 100,
      seo: lhr.categories.seo.score * 100,
      time: lhr.fetchTime,
      version: lhr.lighthouseVersion,
    };
    scores.push(row);
    console.log(JSON.stringify(row));
    console.log(
      JSON.stringify(
        Object.values(lhr.audits)
          .filter((a) => a.score !== null && a.score < 1)
          .map((a) => ({
            id: a.id,
            title: a.title,
            score: a.score,
            value: a.displayValue,
          })),
      ),
    );
  } finally {
    try {
      await chrome.kill();
    } catch (e) {
      if (e.code !== "EPERM") throw e;
      console.warn(
        "Chrome stopped; Windows delayed cleanup of the temporary Lighthouse profile.",
      );
    }
  }
}
fs.writeFileSync(
  "docs/lighthouse/scores.json",
  JSON.stringify(scores, null, 2),
);
if (
  scores.some((s) => s.performance < 90 || s.accessibility < 90 || s.seo < 90)
)
  process.exitCode = 1;
