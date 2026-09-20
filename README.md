# ESYAPPS site

Single-page studio website plus privacy and terms in English, Turkish, German, French and Spanish. An open, light desktop layout with About, Products, Vision & Mission and Contact; responsive down to small phones. Next.js App Router, TypeScript and Tailwind; `output: 'export'`. No deployed server, database, form service, analytics or runtime third-party requests.

## Local use

Node.js 22 or 24 and npm are required (validated with Node 24.19.0).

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

With the QA server still running, run `npm run audit:mobile` in another terminal. This needs a locally installed Chrome and creates five mobile Lighthouse reports in `docs/lighthouse/`. Each language gets a fresh temporary headless Chrome process/profile, not your signed-in browser, with the same default simulated mobile throttling. On Windows Chrome may release temporary profile files late; a cleanup warning does not mean an audit failed. Inspect the scores and runtimeError fields.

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

Elif selected the first, **Editorial / Fraunces**, wordmark. `npm run build` regenerates `public/logo.svg`, a static 1200×630 PNG wordmark OG card, and the original alternatives. SVG lettering is outlined, so it needs no installed fonts to display. The approved logo is available as transparent [SVG](docs/brand/approved-logo.svg) and [PNG](docs/brand/approved-logo.png). No stock artwork, third-party logo or social icon is included.

Following Elif's latest request for more graphics and motion, `components/StudioVisual.tsx` adds original decorative SVG/CSS compositions for video, voice, training, travel and stories. These are conceptual artwork, not product screenshots or user measurements. `app/studio-visuals.css` keeps a cool gray/anthracite palette with orange accents. Intro animations finish within four seconds, do not loop, and are disabled by `prefers-reduced-motion`; card hover/focus movement is disabled there too. No animation library, canvas runtime or external asset is required. This approved direction supersedes the initial no-animation/no-illustration brief.

## Deployment — GM owns this step

1. Import `esykarayel/esyapps-site` into a **new** Vercel project, root directory repository root. Do not attach it to AutoNarrate's project.
2. Framework preset: **Other** (`"framework": null` in `vercel.json`). Install: `npm ci`; build: `npm run build`; output: `out`. The app still builds with Next.js, but Vercel must host the exported static files. Selecting the Next.js hosting preset with output `out` makes its adapter look for `out/routes-manifest.json` and fails deployment. No environment variables or secrets are needed.
3. Keep Vercel Analytics, Speed Insights and other injected integrations off. Do not enable a production Toolbar. Review Preview-only Toolbar injection separately when measuring third-party requests.
4. `vercel.json` supplies clean URLs and exact HTTP 301 redirects. `next.config.ts` keeps the corresponding redirect definitions, but deliberately does not enable `redirects()` with `output:'export'`: Next static export cannot execute redirects. Do not remove static output merely to enable them.
5. Check Preview's `/`, `/tr`, `/de`, `/fr`, `/es`, their privacy/terms routes, `/robots.txt`, `/sitemap.xml`, `/og.png`, and `/autonarrate` / `/hyathlete` redirects. Vercel Preview can set an `X-Robots-Tag: noindex`; verify the **production** domain is indexable after release.
6. Add both domains; primary **`www.esyapps.com`**, `esyapps.com` → primary with **301**. This follows Elif's latest www preference and reverses the initial brief. Remove any opposite www → apex project redirect to avoid a loop. Canonical, sitemap and OG URLs use www. Elif applies DNS only after GM supplies the domain configuration. See [handoff](docs/handoff.md) for email-safe DNS boundaries and the final checklist.

GM created the Vercel project. Repository pushes trigger that project's automatic previews; Codex has not created another project, changed DNS or used Search Console. Build evidence and release boundaries are in the handoff.
