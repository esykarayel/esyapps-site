import type { CSSProperties } from "react";
import { apps, privacyHref, type App } from "@/lib/apps";
import {
  detailFor,
  deviceRender,
  hasDeviceRender,
  type Pose,
  type Shot,
  type Story,
} from "@/lib/app-details";
import { messages } from "@/lib/content";
import AppCard from "@/components/AppCard";
import AppIcon from "@/components/AppIcon";
import Icon from "@/components/Icon";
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
        {app.languages ? (
          <div
            className="languages app-languages"
            role="group"
            aria-label="Language"
            data-app-languages={`/apps/${app.slug}/l10n`}
          >
            {(["en", ...app.languages] as string[]).map((code) => (
              <button
                key={code}
                type="button"
                lang={code}
                data-lang={code}
                aria-pressed={code === "en"}
              >
                {code.toUpperCase()}
              </button>
            ))}
          </div>
        ) : null}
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
            {`${app.name} is made by ESYAPPS. ${m.copyright}`}
          </p>
        </div>
        <nav className="footer-links" aria-label={`${app.name} links`}>
          <a href={`/${app.slug}`}>{app.name}</a>
          <a href={`/${app.slug}/support`}>Support</a>
          {privacy ? <a href={privacy}>Privacy</a> : null}
          {app.slug === "annura" ? <a href="/annura/terms/">Terms</a> : null}
          <a href="/">← {m.back}</a>
        </nav>
      </div>
    </footer>
  );
}

/** A real screenshot on a rendered 3D phone, in a watch bezel or as a plain card. */
function Frame({
  shot,
  eager = false,
  caption = false,
  pose = "a",
}: {
  shot: Shot;
  eager?: boolean;
  caption?: boolean;
  pose?: Pose;
}) {
  const kind = shot.frame ?? "phone";
  const img = shot.device ? deviceRender(shot.device, pose) : shot;
  return (
    <figure className={`frame frame-${kind}`}>
      <div className="frame-body">
        <img
          src={img.src}
          srcSet={"src2x" in img && img.src2x ? `${img.src} 1x, ${img.src2x} 2x` : undefined}
          width={img.w}
          height={img.h}
          alt={shot.alt}
          loading={eager ? undefined : "lazy"}
          decoding="async"
          draggable={false}
        />
        {shot.clip ? (
          // the still above is what shows without scripts or with reduced
          // motion; the clip is revealed and played only while on screen
          <video
            data-clip
            hidden
            src={shot.clip}
            poster={shot.src}
            muted
            loop
            playsInline
            preload="none"
            aria-hidden="true"
            tabIndex={-1}
          />
        ) : null}
      </div>
      {caption && shot.caption ? <figcaption>{shot.caption}</figcaption> : null}
    </figure>
  );
}

function Device({ app, shot }: { app: App; shot?: Shot }) {
  const chips = (
    <>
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
    </>
  );
  // a real screenshot, or the placeholder screen of an app that has none yet
  const key = shot?.device ?? `${app.slug}/concept`;
  if (hasDeviceRender(key, "hero")) {
    const img = deviceRender(key, "hero");
    return (
      <div className={`device ${shot ? "real" : "concept"}`} data-scrub>
        <div className="device-halo" aria-hidden="true" />
        <div className="phone3d">
          <img
            src={img.src}
            srcSet={`${img.src.replace(/\.webp$/, "-600w.webp")} 600w, ${img.src} ${img.w}w, ${img.src.replace(/\.webp$/, "-1200w.webp")} 1200w, ${img.src2x} ${img.w * 2}w`}
            sizes="(max-width: 980px) 340px, 462px"
            width={img.w}
            height={img.h}
            alt={
              shot?.alt ??
              `${app.name} on a phone: a placeholder screen with the app's icon`
            }
            fetchPriority="high"
            decoding="async"
            draggable={false}
          />
          {!shot && (app.status === "soon" || app.status === "review") ? (
            <span className="scr-badge">{m.apps.status[app.status]}</span>
          ) : null}
        </div>
        <div aria-hidden="true">{chips}</div>
      </div>
    );
  }
  if (app.status === "web")
    return (
      <div className="device web" aria-hidden="true" data-scrub>
        <div className="device-halo" />
        <div className="window">
          <div className="win-bar">
            <i />
            <i />
            <i />
            <span>{app.web?.replace("https://", "")}</span>
          </div>
          <div className="win-art">
            <AppIcon app={app} decorative />
          </div>
        </div>
        {chips}
      </div>
    );
  throw new Error(`${app.slug}: no hero render (scripts/device-renders.mjs)`);
}

function StoryRow({
  story,
  flip,
  index,
}: {
  story: Story;
  flip: boolean;
  index: number;
}) {
  const kind = story.shots[0]?.frame ?? (story.shots.length ? "phone" : "art");
  return (
    <article
      className={`story${flip ? " flip" : ""}`}
      style={{ "--i": index } as CSSProperties}
    >
      <div
        className={`story-media media-${kind} n${Math.min(story.shots.length, 4)}`}
        data-reveal={flip ? "right" : "left"}
        data-scrub
      >
        <div className="story-glow" aria-hidden="true" />
        {story.shots.map((shot, i) => (
          <Frame
            key={shot.src}
            shot={shot}
            caption={kind === "card"}
            // the second phone of a pair is turned the other way
            pose={shot.device && i % 2 ? "b" : "a"}
          />
        ))}
        {story.figures ? (
          // facts about the feature, set large: an illustration, not a screen
          <div className="figures">
            <dl>
              {story.figures.map(([value, label]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd data-count={/^\d{1,3}$/.test(value) ? value : undefined}>
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
            {story.tags ? (
              <ul className="figure-tags">
                {story.tags.map((tag, i) => (
                  <li key={tag} style={{ "--i": i } as CSSProperties}>
                    {tag}
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        ) : null}
      </div>
      <div className="story-copy" data-reveal="rise">
        <p className="eyebrow">
          <span className="marker" aria-hidden="true" />
          {story.kicker}
        </p>
        <h3>{story.title}</h3>
        <p className="story-text">{story.text}</p>
        {story.bullets ? (
          <ul className="ticks">
            {story.bullets.map((b) => (
              <li key={b}>
                <Icon name="check" />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        ) : null}
        {story.note ? <p className="story-note">{story.note}</p> : null}
      </div>
    </article>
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
  const detail = detailFor(app.slug);
  const stories = detail?.stories ?? [];
  const n = app.features.length;
  // the emblem tile fills whatever the feature grid leaves open (3 columns)
  const art = n % 3 === 1 ? "tall" : n % 3 === 2 ? "single" : null;
  return (
    <>
      <div className="scroll-progress" aria-hidden="true" />
      <section className="hero app-hero" aria-labelledby="hero-title">
        <ShaderCanvas palette={palette(app)} intensity={0.62} />
        <div className="hero-scrim" aria-hidden="true" />
        <div className="shell app-hero-inner">
          <div className="app-hero-copy">
            <AppIcon app={app} className="hero-icon" decorative />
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
          <Device app={app} shot={detail?.hero} />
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

      {detail?.film ? (
        <section className="section banner" aria-label={detail.film.label}>
          <div className="shell">
            <div className="film" data-reveal="zoom">
              <video
                data-film
                muted
                loop
                playsInline
                preload="none"
                poster={`${detail.film.dir}/poster-en.jpg`}
                width={1920}
                height={1080}
              >
                <source
                  src={`${detail.film.dir}/hero-en-m.mp4`}
                  type="video/mp4"
                  media="(max-width: 760px)"
                />
                <source src={`${detail.film.dir}/hero-en.mp4`} type="video/mp4" />
              </video>
              <button
                type="button"
                className="film-sound"
                data-film-sound
                aria-pressed="false"
                hidden
              >
                <span className="when-off">Sound on</span>
                <span className="when-on">Sound off</span>
              </button>
            </div>
          </div>
        </section>
      ) : detail?.banner ? (
        <section className="section banner" aria-label={`${app.name} overview`}>
          <div className="shell">
            <div className="banner-card" data-reveal="zoom" data-scrub>
              <Frame shot={detail.banner} />
            </div>
          </div>
        </section>
      ) : null}

      {stories.length ? (
        <section
          id="tour"
          className="section tour"
          aria-labelledby="tour-title"
        >
          <div className="shell">
            <div className="section-head" data-reveal>
              <div>
                <p className="eyebrow">{`Inside ${app.name}`}</p>
                <h2 id="tour-title">{app.tagline.en}</h2>
              </div>
            </div>
            <div
              className="stories"
              style={{ "--n": stories.length } as CSSProperties}
            >
              {stories.map((story, i) => (
                <StoryRow
                  key={story.title}
                  story={story}
                  flip={i % 2 === 1}
                  index={i}
                />
              ))}
            </div>
            {detail?.credit ? <p className="credit">{detail.credit}</p> : null}
          </div>
        </section>
      ) : null}

      {detail?.pipeline ? (
        <section
          id="tour"
          className="section tour"
          aria-labelledby="pipeline-title"
        >
          <div className="shell">
            <div className="section-head" data-reveal>
              <div>
                <p className="eyebrow">How it works</p>
                <h2 id="pipeline-title">{app.tagline.en}</h2>
              </div>
            </div>
            <ol className="pipeline">
              {detail.pipeline.map((step, i) => (
                <li
                  key={step.title}
                  className="glass"
                  data-reveal="rise"
                  data-spot
                  style={{ "--d": `${(i % 3) * 90}ms` } as CSSProperties}
                >
                  <span className="pipe-num" aria-hidden="true">
                    0{i + 1}
                  </span>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </li>
              ))}
            </ol>
            {detail.options ? (
              <div className="options glass" data-reveal="zoom">
                <div className="options-head">
                  <p className="eyebrow">Video settings</p>
                  <h3>Every choice you make before the render.</h3>
                </div>
                <dl>
                  {detail.options.map((o) => (
                    <div key={o.label}>
                      <dt>
                        {o.label} <span>{o.items.length}</span>
                      </dt>
                      <dd>
                        {o.items.map((item) => (
                          <span key={item} className="opt">
                            {item}
                          </span>
                        ))}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            ) : null}
          </div>
        </section>
      ) : null}

      {detail?.gallery ? (
        <section
          className="section gallery"
          aria-labelledby="gallery-title"
          data-carousel
        >
          <div className="shell section-head" data-reveal>
            <div>
              <p className="eyebrow">Screens</p>
              <h2 id="gallery-title">A closer look.</h2>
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
            className="track shots"
            data-track
            tabIndex={0}
            aria-label={`${app.name} screenshots`}
          >
            {detail.gallery.map((shot, i) => (
              <li
                key={shot.src}
                data-reveal="rise"
                style={{ "--d": `${Math.min(i, 6) * 70}ms` } as CSSProperties}
              >
                <Frame shot={shot} caption />
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <section
        id="features"
        className="section"
        aria-labelledby="features-title"
      >
        <div className="shell">
          <div className="section-head" data-reveal>
            <div>
              <p className="eyebrow">
                {stories.length ? "And more" : `Inside ${app.name}`}
              </p>
              <h2 id="features-title">
                {stories.length
                  ? "The details that make it work."
                  : detail?.pipeline
                    ? "What you get."
                    : app.tagline.en}
              </h2>
            </div>
          </div>
          <div className="bento">
            {app.features.map((f, i) => (
              <article
                key={f.title}
                className="feature glass"
                data-reveal="rise"
                data-spot
                style={{ "--d": `${(i % 3) * 90}ms` } as CSSProperties}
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
            {art ? (
              <div
                className={`feature feature-art ${art} glass`}
                data-reveal="zoom"
                data-spot
                aria-hidden="true"
              >
                <AppIcon app={app} decorative />
              </div>
            ) : null}
          </div>
          {app.status === "soon" && !detail?.hero ? (
            <p className="credit">
              {app.name} is in development. The phone above is a concept, not a
              final screen; features may change before launch.
            </p>
          ) : null}
        </div>
      </section>

      <section className="stats-band" aria-label={`${app.name} at a glance`}>
        <dl className="shell stats three">
          {app.stats.map(([value, label], i) => (
            <div
              key={value + label}
              data-reveal="rise"
              style={{ "--d": `${i * 110}ms` } as CSSProperties}
            >
              <dt>{label}</dt>
              <dd data-count={/^\d{1,3}$/.test(value) ? value : undefined}>
                {value}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {detail?.platforms ? (
        <section
          className="section platforms"
          aria-labelledby="platforms-title"
        >
          <div className="shell">
            <div className="section-head" data-reveal>
              <div>
                <p className="eyebrow">Where it runs</p>
                <h2 id="platforms-title">On your phone and your wrist.</h2>
              </div>
            </div>
            <ul className="platform-grid">
              {detail.platforms.map(([name, text], i) => (
                <li
                  key={name}
                  className="glass"
                  data-reveal="rise"
                  data-spot
                  style={{ "--d": `${(i % 3) * 90}ms` } as CSSProperties}
                >
                  <h3>{name}</h3>
                  <p>{text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      {detail?.faq ? (
        <section className="section faq" aria-labelledby="faq-title">
          <div className="shell faq-grid">
            <div data-reveal>
              <p className="eyebrow">Questions</p>
              <h2 id="faq-title">Good to know.</h2>
            </div>
            <div className="faq-list">
              {detail.faq.map(([q, a], i) => (
                <details
                  key={q}
                  className="glass"
                  open={i === 0}
                  data-reveal="right"
                  style={{ "--d": `${Math.min(i, 5) * 60}ms` } as CSSProperties}
                >
                  <summary>
                    {q}
                    <span aria-hidden="true">+</span>
                  </summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="section help" aria-labelledby="help-title">
        <div className="shell">
          <div className="help-card glass" data-reveal="zoom" data-spot>
            <div>
              <p className="eyebrow">Support</p>
              <h2 id="help-title">{`Questions about ${app.name}?`}</h2>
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
        aria-roledescription="carousel"
        data-carousel
        data-ring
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
            {`${app.name} support`}
          </h1>
          <p className="hero-intro">
            {`Questions, bug reports or feedback about ${app.name}: send us an email and a person from the studio will read it.`}
          </p>
        </div>
      </section>
      <section className="section support-body">
        <div className="shell support-grid">
          <div className="mail-card glass" data-spot>
            <div className="mail-art" aria-hidden="true">
              <AppIcon app={app} decorative />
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
