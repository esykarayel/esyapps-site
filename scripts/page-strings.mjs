// Lists every text a visitor can read on a built page (text nodes, alt and
// aria-label texts, the title). Used by tests to check app-page translations.
import fs from "node:fs";
import { load } from "cheerio";
export function pageStrings(file) {
  const $ = load(fs.readFileSync(file, "utf8"));
  const set = new Set([$("title").first().text()]);
  $("script,style,noscript,[data-app-languages]").remove();
  const walk = (el) => {
    for (const n of el.childNodes || []) {
      if (n.type === "text") {
        const t = n.data.replace(/\s+/g, " ").trim();
        if (/\p{L}{2}/u.test(t)) set.add(t);
      } else walk(n);
    }
  };
  walk($("body")[0]);
  $("[alt],[aria-label],[placeholder],[title]").each((_, e) => {
    for (const a of ["alt", "aria-label", "placeholder", "title"]) {
      const v = ($(e).attr(a) || "").replace(/\s+/g, " ").trim();
      if (/\p{L}{2}/u.test(v)) set.add(v);
    }
  });
  return [...set];
}
if (process.argv[2]) console.log(JSON.stringify(process.argv.slice(2).flatMap(pageStrings)));
