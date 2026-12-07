import en from "@/messages/en.json";
import tr from "@/messages/tr.json";
import de from "@/messages/de.json";
import fr from "@/messages/fr.json";
import es from "@/messages/es.json";
import { appSlugs } from "@/lib/apps";
export const languages = ["en", "tr", "de", "fr", "es"] as const;
export type Language = (typeof languages)[number];
export type Page = "" | "privacy" | "terms";
export const messages = { en, tr, de, fr, es };
export const origin = "https://esyapps.com";
export function pathFor(lang: Language, page: Page = "") {
  return `${lang === "en" ? "" : "/" + lang}${page ? "/" + page : ""}` || "/";
}
export type Route =
  | { kind: "site"; lang: Language; page: Page }
  | { kind: "app"; lang: "en"; slug: string; sub: "" | "support" };
export function route(segments: string[] = []): Route | null {
  const parts = [...segments];
  if (parts.length && appSlugs.includes(parts[0])) {
    const [slug, sub = ""] = parts;
    if (parts.length > 2 || !["", "support"].includes(sub)) return null;
    return { kind: "app", lang: "en", slug, sub: sub as "" | "support" };
  }
  const lang = (languages.slice(1) as readonly string[]).includes(parts[0])
    ? (parts.shift() as Language)
    : "en";
  if (
    parts.length > 1 ||
    (parts.length === 1 && !["privacy", "terms"].includes(parts[0]))
  )
    return null;
  return { kind: "site", lang, page: (parts[0] || "") as Page };
}
