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
import StudioVisual, { ProductGraphic } from "@/components/StudioVisual";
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
          <img src="/logo.svg" alt={m.brand} width="230" height="46" />
        </a>
        <div className="header-right">
          {selector}
          <nav className="main-nav" aria-label={m.nav.label}>
            <a href={`${home}#about`}>{m.nav.about}</a>
            <a href={`${home}#work`}>{m.nav.work}</a>
            <a href={`${home}#purpose`}>{m.nav.purpose}</a>
            <a href={`${home}#contact`}>{m.nav.contact}</a>
          </nav>
        </div>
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
                  {m.brand} · {m.hero.kicker}
                </p>
                <h1 id="hero-title">
                  {m.hero.heading.split("\n").map((line) => (
                    <span className="hero-title-line" key={line}>
                      {line}
                    </span>
                  ))}
                </h1>
                <p className="intro">{m.hero.description}</p>
                <div className="hero-actions">
                  <a className="primary-link" href="#work">
                    {m.hero.cta} <span aria-hidden="true">↓</span>
                  </a>
                  <a className="text-link" href="#about">
                    {m.hero.secondaryCta}
                    <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </div>
              <StudioVisual labels={m.visual} brand={m.brand} />
            </section>
            <nav className="studio-index" aria-label={m.hero.panelLabel}>
              {[
                { product: m.autonarrate, href: "#autonarrate" },
                { product: m.hyathlete, href: "#hyathlete" },
                { product: m.travels, href: "#channels" },
                { product: m.bobo, href: "#channels" },
              ].map(({ product, href }, i) => (
                <a href={href} key={product.name}>
                  <span className="index-number" aria-hidden="true">
                    0{i + 1}
                  </span>
                  <span>
                    <strong>{product.name}</strong>
                    <small>{product.category}</small>
                  </span>
                  <span className="index-arrow" aria-hidden="true">
                    ↗
                  </span>
                </a>
              ))}
            </nav>
            <section id="about" className="about" aria-labelledby="about-title">
              <div>
                <p className="eyebrow">{m.about.kicker}</p>
                <h2 id="about-title">{m.about.title}</h2>
              </div>
              <div className="about-copy">
                {m.about.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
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
                  <ProductGraphic kind="video" />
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
                  <ProductGraphic kind="training" />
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
                <div className="channel-stack" id="channels">
                  {[m.travels, m.bobo].map((p, i) => (
                    <article className="product channel" key={p.name}>
                      <div className="card-top">
                        <span className="eyebrow">{p.category}</span>
                        <span className="card-number" aria-hidden="true">
                          0{i + 3}
                        </span>
                      </div>
                      <ProductGraphic kind={i === 0 ? "travel" : "story"} />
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
            <section
              id="purpose"
              className="purpose"
              aria-labelledby="purpose-title"
            >
              <div className="section-heading">
                <p className="eyebrow">{m.purpose.kicker}</p>
                <h2 id="purpose-title">{m.purpose.title}</h2>
              </div>
              <div className="purpose-grid">
                {[m.purpose.vision, m.purpose.mission].map((p, i) => (
                  <article key={p.title}>
                    <span className="purpose-number" aria-hidden="true">
                      0{i + 1}
                    </span>
                    <div>
                      <h3>{p.title}</h3>
                      <p>{p.description}</p>
                    </div>
                  </article>
                ))}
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
