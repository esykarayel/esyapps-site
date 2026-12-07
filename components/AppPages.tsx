import { apps, privacyHref, type App } from "@/lib/apps";
import { messages } from "@/lib/content";
import AppCard from "@/components/AppCard";
import Icon from "@/components/Icon";
import Motif from "@/components/Motif";
import ShaderCanvas from "@/components/ShaderCanvas";

const m = messages.en;
const palette = (app: App): [string, string, string, string] => [
  app.theme[0],
  app.theme[3],
  app.theme[2],
  app.theme[3],
];
export const supportMail = (app: App) =>
  `mailto:${app.email}?subject=${encodeURIComponent(app.name + " support")}`;

export function AppHeader({ app }: { app: App }) {
  return (
    <header className="site-header">
      <div className="shell bar">
        <div className="crumbs">
          <a className="wordmark" href="/" aria-label={m.homeLabel}>
            {m.brand}
            <span className="dot" aria-hidden="true">
              .
            </span>
          </a>
          <span className="crumb-sep" aria-hidden="true">
            /
          </span>
          <a className="crumb" href={`/${app.slug}`}>
            {app.name}
          </a>
        </div>
        <nav className="main-nav always" aria-label={app.name}>
          <a className="wide-only" href={`/${app.slug}#features`}>
            Features
          </a>
          <a href={`/${app.slug}/support`}>Support</a>
          <a className="wide-only" href="/#apps">
            All apps
          </a>
        </nav>
      </div>
    </header>
  );
}

export function AppFooter({ app }: { app: App }) {
  const privacy = privacyHref(app);
  return (
    <footer className="site-footer">
      <div className="shell footer-top">
        <div>
          <a className="wordmark" href="/" aria-label={m.homeLabel}>
            {m.brand}
            <span className="dot" aria-hidden="true">
              .
            </span>
          </a>
          <p className="footer-note">
            {app.name} is made by ESYAPPS. {m.copyright}
          </p>
        </div>
        <nav className="footer-links" aria-label={`${app.name} links`}>
          <a href={`/${app.slug}`}>{app.name}</a>
          <a href={`/${app.slug}/support`}>Support</a>
          {privacy ? <a href={privacy}>Privacy</a> : null}
          <a href="/">← {m.back}</a>
        </nav>
      </div>
    </footer>
  );
}

function Device({ app }: { app: App }) {
  return (
    <div className="device" aria-hidden="true">
      <div className="device-halo" />
      <div className="phone">
        <div className="screen">
          <div className="scr-top">
            <span className="scr-dot" />
            <span className="scr-name">{app.name}</span>
            <span className="scr-pill" />
          </div>
          <div className="scr-art">
            <Motif visual={app.visual} />
          </div>
          <div className="scr-rows">
            <i style={{ width: "72%" }} />
            <i style={{ width: "46%" }} />
            <div className="scr-cards">
              <span>
                <b />
                <i style={{ width: "60%" }} />
              </span>
              <span>
                <b />
                <i style={{ width: "40%" }} />
              </span>
            </div>
          </div>
          <div className="scr-tabs">
            <i className="on" />
            <i />
            <i />
            <i />
          </div>
        </div>
      </div>
      <div className="chip chip-a glass">
        <span className="icon-tile small">
          <Icon name={app.features[0].icon} />
        </span>
        {app.features[0].title}
      </div>
      <div className="chip chip-b glass">
        <span className="icon-tile small">
          <Icon name={app.features[3].icon} />
        </span>
        {app.features[3].title}
      </div>
    </div>
  );
}

export function AppPage({ app }: { app: App }) {
  const privacy = privacyHref(app);
  const stores = [
    app.appStore && { href: app.appStore, label: "Download on the App Store" },
    app.googlePlay && { href: app.googlePlay, label: "Get it on Google Play" },
    app.web && {
      href: app.web,
      label: app.status === "web" ? `Open ${app.name}` : "Visit the website",
    },
  ].filter(Boolean) as { href: string; label: string }[];
  const beats = app.headline
    .split(/(?<=\.)\s+/)
    .map((s) => s.replace(/\.$/, ""))
    .filter(Boolean);
  const others = apps.filter((a) => a.slug !== app.slug);
  return (
    <>
      <section className="hero app-hero" aria-labelledby="hero-title">
        <ShaderCanvas palette={palette(app)} intensity={0.62} />
        <div className="hero-scrim" aria-hidden="true" />
        <div className="shell app-hero-inner">
          <div className="app-hero-copy">
            <p className="app-kicker">
              <span className={`status status-${app.status}`}>
                {m.apps.status[app.status]}
              </span>
              <span className="eyebrow">{app.category.en}</span>
            </p>
            <h1 id="hero-title" className="app-title">
              {app.name}
            </h1>
            <p className="app-headline">{app.headline}</p>
            <p className="hero-intro">{app.lead}</p>
            <div className="cta-row">
              {stores.map((s, i) => (
                <a
                  key={s.href}
                  className={`btn ${i ? "ghost" : "primary"}`}
                  href={s.href}
                >
                  {s.label} <span aria-hidden="true">↗</span>
                </a>
              ))}
              {stores.length ? null : (
                <>
                  <span className="soon-pill">
                    <span className="marker" aria-hidden="true" />
                    {m.apps.status[app.status]}
                  </span>
                  <a className="btn ghost" href="#features">
                    See what&apos;s inside <span aria-hidden="true">↓</span>
                  </a>
                </>
              )}
            </div>
          </div>
          <Device app={app} />
        </div>
      </section>

      <div className="marquee big" aria-hidden="true">
        {[0, 1].map((k) => (
          <ul key={k}>
            {[...beats, ...beats, ...beats, ...beats]
              .slice(0, Math.max(6, beats.length * 2))
              .map((b, i) => (
                <li key={i}>
                  <strong>{b}</strong>
                </li>
              ))}
          </ul>
        ))}
      </div>

      <section
        id="features"
        className="section"
        aria-labelledby="features-title"
      >
        <div className="shell">
          <div className="section-head" data-reveal>
            <div>
              <p className="eyebrow">Inside {app.name}</p>
              <h2 id="features-title">{app.tagline.en}</h2>
            </div>
          </div>
          <div className="bento">
            {app.features.map((f, i) => (
              <article
                key={f.title}
                className="feature glass"
                data-reveal
                data-spot
              >
                <span className="feature-num" aria-hidden="true">
                  0{i + 1}
                </span>
                <span className="icon-tile">
                  <Icon name={f.icon} />
                </span>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </article>
            ))}
            <div
              className="feature feature-art glass"
              data-reveal
              data-spot
              aria-hidden="true"
            >
              <Motif visual={app.visual} />
            </div>
          </div>
        </div>
      </section>

      <section className="stats-band" aria-label={`${app.name} at a glance`}>
        <dl className="shell stats three">
          {app.stats.map(([value, label], i) => (
            <div
              key={value + label}
              data-reveal
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <dt>{label}</dt>
              <dd data-count={/^\d{1,3}$/.test(value) ? value : undefined}>
                {value}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="section help" aria-labelledby="help-title">
        <div className="shell">
          <div className="help-card glass" data-reveal data-spot>
            <div>
              <p className="eyebrow">Support</p>
              <h2 id="help-title">Questions about {app.name}?</h2>
              <p>
                Write to <a href={supportMail(app)}>{app.email}</a>, or see the
                support page for what to include in a report.
              </p>
            </div>
            <div className="cta-row">
              <a className="btn primary" href={`/${app.slug}/support`}>
                Support <span aria-hidden="true">→</span>
              </a>
              {privacy ? (
                <a className="btn ghost" href={privacy}>
                  Privacy
                </a>
              ) : null}
            </div>
          </div>
        </div>
      </section>

      <section
        className="section apps more"
        aria-labelledby="more-title"
        data-carousel
      >
        <div className="shell section-head" data-reveal>
          <div>
            <p className="eyebrow">ESYAPPS</p>
            <h2 id="more-title">More from the studio</h2>
          </div>
          <div className="car-controls">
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
        <ul
          className="track"
          data-track
          tabIndex={0}
          aria-label="More from the studio"
        >
          {others.map((o) => (
            <AppCard
              key={o.slug}
              app={o}
              lang="en"
              index={apps.indexOf(o)}
              status={m.apps.status[o.status]}
              open={m.apps.open}
              compact
            />
          ))}
        </ul>
      </section>
    </>
  );
}

export function SupportPage({ app }: { app: App }) {
  const privacy = privacyHref(app);
  const include = [
    [
      "clock",
      "What happened",
      "What you did, what you expected and what you saw instead.",
    ],
    [
      "grid",
      "Your device",
      "Device model and system version, or your browser on the web.",
    ],
    [
      "check",
      "App version",
      "The version shown on the store page or in the app's settings.",
    ],
    [
      "image",
      "A screenshot",
      "A screenshot or short recording helps us find it faster.",
    ],
  ];
  return (
    <>
      <section className="hero support-hero" aria-labelledby="hero-title">
        <ShaderCanvas palette={palette(app)} intensity={0.45} />
        <div className="hero-scrim" aria-hidden="true" />
        <div className="shell support-hero-inner">
          <a className="back" href={`/${app.slug}`}>
            ← {app.name}
          </a>
          <p className="eyebrow">
            <span className="marker" aria-hidden="true" />
            Support
          </p>
          <h1 id="hero-title" className="support-title">
            {app.name} support
          </h1>
          <p className="hero-intro">
            Questions, bug reports or feedback about {app.name}: send us an
            email and a person from the studio will read it.
          </p>
        </div>
      </section>
      <section className="section support-body">
        <div className="shell support-grid">
          <div className="mail-card glass" data-spot>
            <div className="mail-art" aria-hidden="true">
              <Motif visual={app.visual} />
            </div>
            <p className="eyebrow">Email</p>
            <a className="mail-link" href={supportMail(app)}>
              {app.email}
            </a>
            <div className="cta-row">
              <a className="btn primary" href={supportMail(app)}>
                Write to support <span aria-hidden="true">↗</span>
              </a>
              {privacy ? (
                <a className="btn ghost" href={privacy}>
                  Privacy policy
                </a>
              ) : null}
            </div>
          </div>
          <div>
            <h2 className="support-h2">What to include</h2>
            <ul className="include">
              {include.map(([icon, title, text]) => (
                <li key={title} className="glass" data-spot>
                  <span className="icon-tile">
                    <Icon name={icon} />
                  </span>
                  <div>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
