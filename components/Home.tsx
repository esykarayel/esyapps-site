import type { CSSProperties } from "react";
import { apps } from "@/lib/apps";
import { messages, pathFor, type Language } from "@/lib/content";
import AppCard from "@/components/AppCard";
import Icon from "@/components/Icon";
import ShaderCanvas from "@/components/ShaderCanvas";

export const studioPalette: [string, string, string, string] = [
  "#0b0b0d",
  "#b9c0c6",
  "#b4601c",
  "#ff9a4d",
];

export default function Home({ lang }: { lang: Language }) {
  const m = messages[lang];
  const marquee = apps.map((a) => (
    <li key={a.slug}>
      <strong>{a.name}</strong>
      <span>{a.category[lang]}</span>
    </li>
  ));
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <ShaderCanvas palette={studioPalette} />
        <div className="hero-scrim" aria-hidden="true" />
        <div className="shell hero-inner">
          <p className="eyebrow hero-kicker">
            <span className="marker" aria-hidden="true" />
            {m.hero.kicker}
          </p>
          <h1 id="hero-title" className="hero-title">
            {m.brand}
            <span className="dot" aria-hidden="true">
              .
            </span>
          </h1>
          <div className="hero-row">
            <div className="hero-copy">
              <p className="hero-line">
                <span>{m.heroLine}</span>{" "}
                <span className="rotator">
                  <span className="rotator-track">
                    {[...m.rotate, m.rotate[0]].map((w, i) => (
                      <span
                        key={i}
                        aria-hidden={i === m.rotate.length || undefined}
                      >
                        {w}
                        {i < m.rotate.length - 1 ? (
                          <span className="sr">, </span>
                        ) : null}
                      </span>
                    ))}
                  </span>
                </span>
              </p>
              <p className="hero-intro">{m.hero.description}</p>
              <div className="cta-row">
                <a className="btn primary" href="#apps">
                  {m.hero.cta} <span aria-hidden="true">↓</span>
                </a>
                <a className="btn ghost" href="#contact">
                  {m.heroCta2}
                </a>
              </div>
            </div>
            <div className="hero-meta">
              <p>{m.hero.location}</p>
              <p>{m.hero.focus}</p>
            </div>
          </div>
        </div>
        <a className="scroll-cue" href="#apps">
          <span>{m.scroll}</span>
          <i aria-hidden="true" />
        </a>
      </section>

      <div className="marquee" aria-hidden="true">
        <ul>{marquee}</ul>
        <ul>{marquee}</ul>
      </div>

      <section
        id="apps"
        className="section apps"
        aria-labelledby="apps-title"
        aria-roledescription="carousel"
        data-carousel
        data-ring
      >
        <div className="shell section-head" data-reveal>
          <div>
            <p className="eyebrow">{m.apps.kicker}</p>
            <h2 id="apps-title">{m.apps.title}</h2>
          </div>
          <div className="car-controls">
            <span className="car-hint">{m.apps.hint}</span>
            <span className="car-count" data-ring-count aria-hidden="true" />
            <button
              type="button"
              className="car-btn"
              data-prev
              aria-label={m.apps.prev}
            >
              <span aria-hidden="true">←</span>
            </button>
            <button
              type="button"
              className="car-btn"
              data-next
              aria-label={m.apps.next}
            >
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>
        <ul className="track" data-track tabIndex={0} aria-label={m.apps.title}>
          {apps.map((app, i) => (
            <AppCard
              key={app.slug}
              app={app}
              lang={lang}
              index={i}
              status={m.apps.status[app.status]}
              open={m.apps.open}
            />
          ))}
        </ul>
      </section>

      <section className="stats-band" aria-label={m.apps.kicker}>
        <dl className="shell stats">
          {m.stats.map(([value, label], i) => (
            <div
              key={label}
              data-reveal="rise"
              style={{ "--d": `${i * 110}ms` } as CSSProperties}
            >
              <dt>{label}</dt>
              <dd data-count={value}>{value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section
        id="studio"
        className="section studio"
        aria-labelledby="studio-title"
      >
        <div className="shell studio-grid">
          <div className="studio-sticky" data-reveal>
            <p className="eyebrow">{m.process.kicker}</p>
            <h2 id="studio-title">{m.process.title}</h2>
            <div className="ai-note glass" data-spot>
              <span className="icon-tile">
                <Icon name="spark" />
              </span>
              <div>
                <h3>{m.technology.title}</h3>
                <p>{m.technology.description}</p>
              </div>
            </div>
          </div>
          <ol className="steps">
            {m.process.steps.map(([title, text], i) => (
              <li key={title} className="step glass" data-reveal data-spot>
                <span className="step-num" aria-hidden="true">
                  0{i + 1}
                </span>
                <span className="icon-tile">
                  <Icon name={["target", "grid", "globe"][i]} />
                </span>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section
        id="channels"
        className="section channels"
        aria-labelledby="channels-title"
      >
        <div className="shell">
          <div className="section-head" data-reveal>
            <div>
              <p className="eyebrow">{m.channels.kicker}</p>
              <h2 id="channels-title">{m.channels.title}</h2>
            </div>
          </div>
          <div className="channel-grid">
            {[m.travels, m.bobo].map((c, i) => (
              <a
                key={c.name}
                className={`channel glass channel-${i ? "bobo" : "travels"}`}
                href={c.href}
                data-reveal
                data-spot
              >
                <svg
                  className="channel-art"
                  viewBox="0 0 200 200"
                  fill="none"
                  aria-hidden="true"
                >
                  {i ? (
                    <>
                      <circle cx="58" cy="62" r="26" />
                      <circle cx="142" cy="62" r="26" />
                      <circle cx="100" cy="112" r="64" />
                      <ellipse cx="100" cy="130" rx="24" ry="18" />
                      <circle cx="78" cy="100" r="4" className="solid" />
                      <circle cx="122" cy="100" r="4" className="solid" />
                    </>
                  ) : (
                    <>
                      <circle cx="100" cy="100" r="78" />
                      <ellipse cx="100" cy="100" rx="34" ry="78" />
                      <path d="M22 100h156M34 60h132M34 140h132" />
                      <path
                        className="route"
                        d="M40 150C70 90 120 130 164 52"
                      />
                      <circle cx="164" cy="52" r="6" className="solid" />
                    </>
                  )}
                </svg>
                <span className="eyebrow">{c.category}</span>
                <h3>{c.name}</h3>
                <p>{c.description}</p>
                <span className="channel-cta">
                  <span className="play" aria-hidden="true" />
                  {c.cta} <span aria-hidden="true">↗</span>
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="contact" aria-labelledby="contact-title">
        <div className="contact-glow" aria-hidden="true" />
        <div className="shell contact-inner" data-reveal>
          <p className="eyebrow">{m.contact.title}</p>
          <h2 id="contact-title">{m.contact.heading}</h2>
          <a className="contact-mail" href={m.contact.href}>
            {m.contact.email}
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </section>
    </>
  );
}

export function Legal({
  lang,
  page,
}: {
  lang: Language;
  page: "privacy" | "terms";
}) {
  const m = messages[lang];
  return (
    <article className="legal shell">
      <a className="back" href={pathFor(lang)}>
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
  );
}
