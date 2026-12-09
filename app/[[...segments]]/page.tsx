import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  languages,
  messages,
  origin,
  pathFor,
  route,
  type Language,
  type Page,
} from "@/lib/content";
import { appBySlug, apps, iconFor, type App } from "@/lib/apps";
import LanguageLinks from "@/components/LanguageLinks";
import Effects from "@/components/Effects";
import Home, { Legal } from "@/components/Home";
import {
  AppFooter,
  AppHeader,
  AppPage,
  SupportPage,
} from "@/components/AppPages";
export const dynamicParams = false;
export function generateStaticParams() {
  return [
    ...languages.flatMap((lang) =>
      (["", "privacy", "terms"] as Page[]).map((page) => ({
        segments: pathFor(lang, page).split("/").filter(Boolean),
      })),
    ),
    ...apps.flatMap((a) => [
      { segments: [a.slug] },
      { segments: [a.slug, "support"] },
    ]),
  ];
}
type Props = { params: Promise<{ segments?: string[] }> };
const og = (
  title: string,
  description: string,
  url: string,
  locale: string,
) => ({
  openGraph: {
    type: "website" as const,
    title,
    description,
    url,
    siteName: messages.en.brand,
    locale,
    images: [
      { url: "/og.png", width: 1200, height: 630, alt: messages.en.brand },
    ],
  },
  twitter: {
    card: "summary_large_image" as const,
    title,
    description,
    images: ["/og.png"],
  },
});
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const r = route((await params).segments);
  if (!r) return {};
  if (r.kind === "app") {
    const app = appBySlug(r.slug);
    if (!app) return {};
    const title = r.sub
      ? `${app.name} Support · ${messages.en.brand}`
      : `${app.name} — ${app.category.en} · ${messages.en.brand}`;
    const description = r.sub
      ? `Support and contact for ${app.name}, ${app.category.en.toLowerCase()} by ESYAPPS.`
      : `${app.tagline.en} ${app.lead}`;
    const url = `${origin}/${app.slug}${r.sub ? "/" + r.sub : ""}`;
    return {
      metadataBase: new URL(origin),
      title,
      description,
      robots: { index: true, follow: true },
      alternates: {
        canonical: url,
        // Translated app pages switch language on the client with ?lang=.
        ...(!r.sub && app.languages?.length
          ? {
              languages: {
                en: url,
                ...Object.fromEntries(
                  app.languages.map((l) => [l, `${url}?lang=${l}`]),
                ),
                "x-default": url,
              },
            }
          : {}),
      },
      ...og(title, description, url, "en"),
    };
  }
  const m = messages[r.lang];
  const title = r.page ? `${m[r.page].title} · ${m.brand}` : m.meta.title;
  const description = r.page ? m[r.page].description : m.meta.description;
  const url = origin + pathFor(r.lang, r.page);
  return {
    metadataBase: new URL(origin),
    title,
    description,
    robots: { index: true, follow: true },
    alternates: {
      canonical: url,
      languages: {
        ...Object.fromEntries(
          languages.map((l) => [l, origin + pathFor(l, r.page)]),
        ),
        "x-default": origin + pathFor("en", r.page),
      },
    },
    ...og(title, description, url, r.lang),
  };
}
/** schema.org SoftwareApplication for an app page; "<" is escaped so the JSON cannot close the script tag. */
function appJsonLd(app: App) {
  const url = `${origin}/${app.slug}`;
  const os = [app.appStore && "iOS", app.googlePlay && "Android"].filter(
    Boolean,
  );
  const data = {
    "@context": "https://schema.org",
    "@type": app.status === "web" ? "WebApplication" : "SoftwareApplication",
    "@id": `${url}#software`,
    name: app.name,
    description: `${app.tagline.en} ${app.lead}`,
    url,
    image: origin + iconFor(app),
    applicationCategory:
      app.status === "web" ? "MultimediaApplication" : "MobileApplication",
    ...(os.length ? { operatingSystem: os.join(", ") } : {}),
    ...(app.appStore || app.googlePlay || app.web
      ? { installUrl: app.appStore ?? app.googlePlay ?? app.web }
      : {}),
    inLanguage: ["en", ...(app.languages ?? [])],
    publisher: { "@type": "Organization", name: "ESYAPPS", url: origin },
  };
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
const codes = Object.fromEntries(
  languages.map((l) => [l, l.toUpperCase()]),
) as Record<Language, string>;
export default async function Site({ params }: Props) {
  const r = route((await params).segments);
  if (!r) notFound();
  if (r.kind === "app") {
    const app = appBySlug(r.slug);
    if (!app) notFound();
    return (
      <>
        <a className="skip" href="#main">
          {messages.en.skip}
        </a>
        <AppHeader app={app} />
        <main id="main">
          {r.sub ? <SupportPage app={app} /> : <AppPage app={app} />}
        </main>
        {!r.sub && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: appJsonLd(app) }}
          />
        )}
        <AppFooter app={app} />
        <Effects />
      </>
    );
  }
  const { lang, page } = r;
  const m = messages[lang];
  const home = pathFor(lang);
  const anchor = (id: string) => (page ? home : "") + "#" + id;
  return (
    <>
      <a className="skip" href="#main">
        {m.skip}
      </a>
      <header className="site-header">
        <div className="shell bar">
          <a className="wordmark" href={home} aria-label={m.homeLabel}>
            {m.brand}
            <span className="dot" aria-hidden="true">
              .
            </span>
          </a>
          <nav className="main-nav" aria-label={m.brand}>
            <a href={anchor("apps")}>{m.nav.apps}</a>
            <a href={anchor("studio")}>{m.nav.studio}</a>
            <a href={anchor("channels")}>{m.nav.channels}</a>
            <a href={anchor("contact")}>{m.nav.contact}</a>
          </nav>
          <LanguageLinks
            lang={lang}
            page={page}
            label={m.languageLabel}
            names={codes}
          />
        </div>
      </header>
      <main id="main">
        {page ? <Legal lang={lang} page={page} /> : <Home lang={lang} />}
      </main>
      <footer className="site-footer">
        <div className="shell footer-top">
          <div>
            <a className="wordmark" href={home} aria-label={m.homeLabel}>
              {m.brand}
              <span className="dot" aria-hidden="true">
                .
              </span>
            </a>
            <p className="footer-note">{m.copyright}</p>
          </div>
          <ul className="footer-apps">
            {apps.map((a) => (
              <li key={a.slug}>
                <a href={`/${a.slug}`}>{a.name}</a>
              </li>
            ))}
          </ul>
          <nav className="footer-links" aria-label={m.legalLabel}>
            <a href={pathFor(lang, "privacy")}>{m.privacy.title}</a>
            <a href={pathFor(lang, "terms")}>{m.terms.title}</a>
          </nav>
        </div>
        <div className="shell footer-bottom">
          <LanguageLinks
            lang={lang}
            page={page}
            label={m.languageLabel}
            names={m.languageNames}
          />
        </div>
      </footer>
      <Effects />
    </>
  );
}
