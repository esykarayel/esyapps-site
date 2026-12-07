# ESYAPPS site

Single-page studio website plus privacy and terms in English, Turkish, German, French and Spanish. Next.js App Router, TypeScript and Tailwind; `output: 'export'`. No deployed server, database, form service, analytics or runtime third-party requests.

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

With the QA server still running, run `npm run audit:mobile` in another terminal. This needs a locally installed Chrome and creates five mobile Lighthouse reports in `docs/lighthouse/`. The audit uses a separate temporary headless Chrome profile, not your signed-in browser. On Windows Chrome may release temporary profile files late; a cleanup warning does not mean an audit failed. Inspect the scores and runtimeError fields.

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

## Deployment — GM owns this step

1. Import `esykarayel/esyapps-site` into a **new** Vercel project, root directory repository root. Do not attach it to AutoNarrate's project.
2. Framework: Next.js. Install: `npm ci`; build: `npm run build`; output: `out`. No environment variables or secrets are needed.
3. Keep Vercel Analytics, Speed Insights and other injected integrations off. Do not enable a production Toolbar. Review Preview-only Toolbar injection separately when measuring third-party requests.
4. `vercel.json` supplies clean URLs and exact HTTP 301 redirects. `next.config.ts` keeps the corresponding redirect definitions, but deliberately does not enable `redirects()` with `output:'export'`: Next static export cannot execute redirects. Do not remove static output merely to enable them.
5. Check Preview's `/`, `/tr`, `/de`, `/fr`, `/es`, their privacy/terms routes, `/robots.txt`, `/sitemap.xml`, `/og.png`, the nine app pages (e.g. `/qilto`, `/hyathlete`) with their `/support` pages, `/qilto/privacy/`, and the `/<app>/privacy` redirects. Vercel Preview can set an `X-Robots-Tag: noindex`; verify the **production** domain is indexable after release.
6. Add both domains; primary `esyapps.com`, `www.esyapps.com` → primary with 301. Elif applies DNS only after GM supplies the domain configuration. See [handoff](docs/handoff.md) for email-safe DNS boundaries and the final checklist.

Codex has not created a Vercel project, deployed this site, changed DNS or used Search Console.
