"use client";
import type { Language, Page } from "@/lib/content";
type Props = {
  lang: Language;
  page: Page;
  label: string;
  names: Record<Language, string>;
};
export default function LanguageLinks({ lang, page, label, names }: Props) {
  return (
    <nav className="languages" aria-label={label}>
      {(Object.keys(names) as Language[]).map((code) => (
        <a
          key={code}
          lang={code}
          href={
            `${code === "en" ? "" : "/" + code}${page ? "/" + page : ""}` || "/"
          }
          aria-current={code === lang ? "page" : undefined}
          onClick={() => {
            try {
              localStorage.setItem("esyapps-language", code);
            } catch {}
          }}
        >
          {names[code]}
        </a>
      ))}
    </nav>
  );
}
