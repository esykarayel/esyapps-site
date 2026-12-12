# ESYAPPS site

Single-page studio website plus privacy and terms in English, Turkish, German, French and Spanish. Next.js App Router, TypeScript and Tailwind; `output: 'export'`. No deployed server, database, form service, analytics or runtime third-party requests.

## Local use

Node.js 22.18+ or 24 and npm are required (validated with Node 24.19.0).

```sh
npm ci
npm run dev
```

Production export and checks:

```sh
npm run build
npm run typecheck
npm test
npm run serve
```

The export is `out/`; the QA server is http://localhost:8091. It serves clean URLs and gzip, similar to CDN delivery. `scripts/serve.mjs` is a local test utility, NOT an application backend and is not deployed.

With the QA server still running, run `npm run audit:mobile` in another terminal. This needs a locally installed Chrome and creates five mobile Lighthouse reports in `docs/lighthouse/`. The audit uses a separate temporary headless Chrome profile, not your signed-in browser. On Windows Chrome may release temporary profile files late; a cleanup warning does not mean an audit failed. Inspect the scores and runtimeError fields.

## App share links

`npm run build` runs `scripts/share-pages.mjs` after Next exports the site. It writes standalone HTML and JPEGs directly to `out/`. Use `npm run serve` to check these routes locally. They are unavailable in `next dev`.

Live App Store apps get `/<slug>/get` and `/<slug>/get-tr`. Additional suffixes follow the app's translated pages in `lib/apps.ts`. The preview images use `/apps/<slug>/og-<version>-<lang>.jpg`. Share slogans and image versions are maintained in `scripts/share-copy.mjs`. Bump the version when replacing artwork to avoid stale image caches.

With the QA server running, use a second terminal for these checks.

```sh
node scripts/check-share-pages.mjs
node scripts/check-store-links.mjs
```

The first command fetches local share documents and JPEGs. The second checks the original app page links in Chrome. Set `CHROME_PATH` if necessary.

## Content and translations

- All authored visible copy, metadata, accessibility labels, names and product URLs live in `messages/{en,tr,de,fr,es}.json`.
- English is the source. Brand names are unchanged. Translation review status is in [handoff](docs/handoff.md).
- `lib/content.ts` maps messages, canonical paths and supported locales. The optional catch-all generates exactly the 15 planned content routes at build time. No runtime API is used.
- Native `<a>` language links work with keyboard and without JavaScript. When JavaScript is enabled, a manual selection is saved in localStorage. The first unprefixed entry can negotiate browser language; explicit localized URLs are never forced into a different language. Bots are not redirected. The small synchronous head script avoids waiting for React hydration before negotiation. Clearing site storage resets the preference.

### Adding a language

1. Copy `messages/en.json` into the new locale JSON, preserving keys and brand names; translate all values that are copy, not addresses.
2. Import it and add its code to `languages`/`messages` in `lib/content.ts`.
3. Add its full native language name to `languageNames` in **every** JSON file, and the code to `supported` in `lib/language-redirect.mjs`.
4. Add it to the lists in `scripts/static-files.mjs`, `scripts/lighthouse.mjs`, and `tests/site.test.mjs`; update the expected route/alternate/link counts in tests.
5. Build, inspect all localized home/legal pages, run tests and Lighthouse; record translation review status.

## Fonts and assets

Inter and Fraunces are bundled by `next/font`. `next/font/google` fetches fonts **at build time only**, then serves them from `/_next/static/media/`. There is no browser font CDN request. Builds need access to the font provider and npm registry; visitors do not. OFL notices are in `docs/licenses/`.

`npm run build` regenerates a static 1200×630 PNG wordmark OG card and three proposed wordmarks. Their SVG lettering is converted to paths; they need no installed fonts to display. Alternatives are in [docs/brand](docs/brand/). The site keeps a plain text wordmark until Elif chooses. No stock artwork, invented symbol, third-party logo, animation or social icon is included.

## App icons, portfolio ring and motion

- **Icons.** Every card and app page shows the app's own icon from `public/apps/<slug>/icon.webp` (`components/AppIcon.tsx`). They are copied from the app repositories by `node scripts/app-icons.mjs <dir with the app repos>`, run by hand when an icon changes. Annura and Hilalia have no icon yet: theirs are placeholders drawn for this site (`docs/brand/placeholder-icons/`), to be replaced when the apps have one. The first two colours of each app's `theme` in `lib/apps.ts` are its dark background, the last two come from its icon.
- **Portfolio ring.** The markup is a plain scrolling row of links, which is what shows without JavaScript. `components/ring.ts` turns it into a rotating ring (`data-ring`): arrows, drag or swipe, Arrow/Home/End keys and Tab turn it; a card at the side comes to the front on click and the front card opens its page; it drifts slowly on its own and stops on hover or keyboard focus. With reduced motion there is no drift and a turn is a short fade.
- **Hero background.** `components/ShaderCanvas.tsx`, variant `prism` (the default). The panes keep their shape; the motion is one slow camera (a few degrees of rotation, depth parallax from pointer and scroll, a breathing light and a glint that crosses the edges in sequence). `?bg=horizon` or `?bg=constellation` previews the other two.
- **Phones.** Every phone on an app page is a real 3D render, not a CSS frame: `node scripts/device-renders.mjs [slug ...]` wraps each screenshot in `assets/screens/<slug>/` in a three.js device and writes transparent webp files to `public/apps/<slug>/device-<name>-<pose>.webp` (twice the display size, under 100 KB each) plus their sizes to `lib/device-renders.json`. Poses: `hero` (angled, top of the page), `a` (turned slightly right: stories, tour, gallery) and `b` (its mirror, the second phone of a pair). All renders of a pose share one camera and size, so the tour's cross-fade lines up. Run it by hand when a screenshot changes; it needs the `phone3d` renderer from the store-art workspace (`PHONE3D=<folder>`), which is not part of this repository. The build only reads the results, and fails if a page asks for a render that is missing. Apps without a screenshot yet (Marpesia, Annura, Hilalia) get a placeholder screen drawn by the same script. The watch screens keep a CSS bezel: the renderer has no watch model.
- **Move loops.** Marpesia's move cards play the app's own silent loops (`assets/moves/<move>.mp4` in the Marpesia repository, copied without change to `public/apps/marpesia/`), over their start frame. Like HyAthlete's movement clips they are `video[data-clip]`: loaded and played only while on screen, paused off screen, and left as the still picture with reduced motion or without scripts.
- **Scroll motion.** `components/Effects.tsx` reads data attributes: `data-reveal` (`rise`, `left`, `right`, `zoom`; in when entering, out when leaving), `data-scrub` (sets `--p`, -1..1 through the viewport, for parallax in CSS), `data-tour` (wide screens: one pinned stage where the screenshots cross-fade while the copy scrolls) and `video[data-clip]` (plays only while on screen). All of it is off with reduced motion, and the page is complete without scripts.

## Deployment — GM owns this step

1. Import `esykarayel/esyapps-site` into a **new** Vercel project, root directory repository root. Do not attach it to AutoNarrate's project.
2. Framework: Next.js. Install: `npm ci`; build: `npm run build`; output: `out`. No environment variables or secrets are needed.
3. Keep Vercel Analytics, Speed Insights and other injected integrations off. Do not enable a production Toolbar. Review Preview-only Toolbar injection separately when measuring third-party requests.
4. `vercel.json` supplies clean URLs and exact HTTP 301 redirects. `next.config.ts` keeps the corresponding redirect definitions, but deliberately does not enable `redirects()` with `output:'export'`: Next static export cannot execute redirects. Do not remove static output merely to enable them.
5. Check Preview's `/`, `/tr`, `/de`, `/fr`, `/es`, their privacy/terms routes, `/robots.txt`, `/sitemap.xml`, `/og.png`, the app pages (e.g. `/qilto`, `/hyathlete`) with their `/support` pages, `/qilto/privacy/`, and the `/<app>/privacy` redirects. Vercel Preview can set an `X-Robots-Tag: noindex`; verify the **production** domain is indexable after release.
6. Add both domains; primary `esyapps.com`, `www.esyapps.com` → primary with 301. Elif applies DNS only after GM supplies the domain configuration. See [handoff](docs/handoff.md) for email-safe DNS boundaries and the final checklist.

Codex has not created a Vercel project, deployed this site, changed DNS or used Search Console.
