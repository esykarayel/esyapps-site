import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  languages,
  messages,
  origin,
  pathFor,
  route,
  type Page,
} from "@/lib/content";
import LanguageLinks from "@/components/LanguageLinks";
export const dynamicParams = false;
export function generateStaticParams() {
  return languages.flatMap((lang) =>
    (["", "privacy", "terms"] as Page[]).map((page) => ({
      segments: pathFor(lang, page).split("/").filter(Boolean),
    })),
  );
}
type Props = { params: Promise<{ segments?: string[] }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const r = route((await params).segments);
  if (!r) return {};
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
    openGraph: {
      type: "website",
      title,
      description,
      url,
      siteName: m.brand,
      locale: r.lang,
      images: [{ url: "/og.png", width: 1200, height: 630, alt: m.brand }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/og.png"],
    },
  };
}
export default async function Site({ params }: Props) {
  const r = route((await params).segments);
  if (!r) notFound();
  const { lang, page } = r;
  const m = messages[lang];
  const home = pathFor(lang);
  const selector = (
    <LanguageLinks
      lang={lang}
      page={page}
      label={m.languageLabel}
      names={m.languageNames}
    />
  );
  return (
    <>
      <a className="skip" href="#main">
        {m.skip}
      </a>
      <header className="site-header shell">
        <a className="wordmark" href={home} aria-label={m.homeLabel}>
          {m.brand}
        </a>
        {selector}
      </header>
      <main id="main" className="shell">
        {page ? (
          <article className="legal">
            <a className="back" href={home}>
              ← {m.back}
            </a>
            <p className="eyebrow">{m.brand}</p>
            <h1>{m[page].title}</h1>
            {m[page].paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
            <a className="text-link" href={m.contact.href}>
              {m.contact.email} ↗
            </a>
          </article>
        ) : (
          <>
            <section className="hero" aria-labelledby="hero-title">
              <div>
                <p className="eyebrow">
                  <span className="marker" aria-hidden="true" />
                  {m.hero.kicker}
                </p>
                <h1 id="hero-title">
                  {m.brand}
                  <span className="accent" aria-hidden="true">
                    .
                  </span>
                </h1>
                <p className="intro">{m.hero.description}</p>
                <a className="text-link" href="#work">
                  {m.hero.cta} <span aria-hidden="true">↓</span>
                </a>
              </div>
              <div className="studio-note">
                <span className="note-rule" />
                <p>{m.hero.location}</p>
                <p>{m.hero.focus}</p>
              </div>
            </section>
            <section id="work" className="work" aria-labelledby="work-title">
              <div className="section-heading">
                <p className="eyebrow">{m.work.kicker}</p>
                <h2 id="work-title">{m.work.title}</h2>
              </div>
              <div className="product-grid">
                <article className="product featured" id="autonarrate">
                  <div className="card-top">
                    <span className="eyebrow">{m.autonarrate.category}</span>
                    <span className="card-number" aria-hidden="true">
                      01
                    </span>
                  </div>
                  <h3>{m.autonarrate.name}</h3>
                  <p>{m.autonarrate.description}</p>
                  <ul className="features">
                    {m.autonarrate.features.map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>
                  <a className="card-link" href={m.autonarrate.href}>
                    {m.autonarrate.cta}
                    <span aria-hidden="true">↗</span>
                  </a>
                </article>
                <article className="product" id="hyathlete">
                  <div className="card-top">
                    <span className="eyebrow">{m.hyathlete.category}</span>
                    <span className="badge">{m.hyathlete.status}</span>
                  </div>
                  <h3>{m.hyathlete.name}</h3>
                  <p>{m.hyathlete.description}</p>
                  <ul className="features">
                    {m.hyathlete.features.map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>
                  <a className="card-link" href={m.hyathlete.href}>
                    {m.hyathlete.cta}
                    <span aria-hidden="true">↗</span>
                  </a>
                </article>
                <div className="channel-stack">
                  {[m.travels, m.bobo].map((p, i) => (
                    <article className="product channel" key={p.name}>
                      <div className="card-top">
                        <span className="eyebrow">{p.category}</span>
                        <span className="card-number" aria-hidden="true">
                          0{i + 3}
                        </span>
                      </div>
                      <h3>{p.name}</h3>
                      <p>{p.description}</p>
                      <a className="card-link" href={p.href}>
                        {p.cta}
                        <span aria-hidden="true">↗</span>
                      </a>
                    </article>
                  ))}
                </div>
              </div>
            </section>
            <section className="transparency">
              <p className="eyebrow">{m.technology.title}</p>
              <p>{m.technology.description}</p>
            </section>
            <section className="contact" id="contact">
              <div>
                <p className="eyebrow">{m.contact.title}</p>
                <h2>{m.contact.heading}</h2>
              </div>
              <a href={m.contact.href}>
                {m.contact.email}
                <span aria-hidden="true">↗</span>
              </a>
            </section>
          </>
        )}
      </main>
      <footer className="shell">
        <div className="footer-top">
          <p>{m.copyright}</p>
          <nav aria-label={m.legalLabel}>
            <a href={pathFor(lang, "privacy")}>{m.privacy.title}</a>
            <a href={pathFor(lang, "terms")}>{m.terms.title}</a>
          </nav>
        </div>
        {selector}
      </footer>
    </>
  );
}
