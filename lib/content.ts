import en from "@/messages/en.json";
import tr from "@/messages/tr.json";
import de from "@/messages/de.json";
import fr from "@/messages/fr.json";
import es from "@/messages/es.json";
export const languages = ["en", "tr", "de", "fr", "es"] as const;
export type Language = (typeof languages)[number];
export type Page = "" | "privacy" | "terms";
export const messages = { en, tr, de, fr, es };
export const origin = "https://www.esyapps.com";
export function pathFor(lang: Language, page: Page = "") {
  return `${lang === "en" ? "" : "/" + lang}${page ? "/" + page : ""}` || "/";
}
export function route(
  segments: string[] = [],
): { lang: Language; page: Page } | null {
  const parts = [...segments];
  const lang = (languages.slice(1) as readonly string[]).includes(parts[0])
    ? (parts.shift() as Language)
    : "en";
  if (
    parts.length > 1 ||
    (parts.length === 1 && !["privacy", "terms"].includes(parts[0]))
  )
    return null;
  return { lang, page: (parts[0] || "") as Page };
}
