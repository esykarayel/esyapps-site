# Codex → GM: ESYAPPS v1 — hazır

Date: 20 September 2026. Repository: https://github.com/esykarayel/esyapps-site

Ready for your Vercel preview/deployment step. **Not yet live.** Codex did not create a Vercel project, connect domains, modify DNS, or validate anything in Search Console. Preview URL comes from GM.

## Delivered

- A restrained dark studio page: `#1B1D22` background, `#E5E7EB` text, emerald-family accent with lighter AA-readable link text, Fraunces headings and Inter body. Mobile single column, desktop three columns (the two YouTube cards share the third column).
- ESYAPPS text wordmark, one-sentence introduction and Ankara, Türkiye. No legal entity designation, establishment date, team size, prices, reviews or invented usage counts.
- AutoNarrate, HyAthlete Beta with email-only request, ESYTravels and Baby Bear Bobo. No social icons or external embeds. AI transparency paragraph and direct email contact.
- English default `/`, then `/tr`, `/de`, `/fr`, `/es`; privacy and terms in all five languages. All authored copy in messages JSON. Each legal page is two factual paragraphs, not invented liability/retention/jurisdiction terms. Elif should review these factual notices before publication, particularly actual hosting settings.
- Language preference in localStorage, first-entry marker in sessionStorage; no cookies. Unprefixed first entries negotiate supported browser languages. Direct localized links remain stable and crawlable; bot UAs bypass negotiation. Manual language choice overrides browser preference. LocalStorage denial leaves usable navigation.
- Static 1200×630 `og.png`; per-language metadata, HTML `lang`, canonical, six alternates (five languages plus English x-default), index/follow, robots and sitemap with all 15 URLs.
- Build-time generated HTML/CSS/JS only. No routes needing a server, no environment secrets, no database/form backend. Fonts are fetched during build and bundled, never requested from a CDN by a visitor.

## Content decisions / source

AutoNarrate source: [live /pricing](https://autonarrate.esyapps.com/pricing), fetched 20 September 2026. Only the **Every plan includes** block was used for feature copy: scripts, scenes, narration/captions, recurring characters, 7 content languages, 5 visual styles, 9 voices × 7 tones, 6 caption styles, vertical/landscape, 1–15 minutes. Source evidence and exact labels are in [content-source.md](content-source.md).

The brief also mentioned automatic publication to three platforms, but **that claim is not in this source block**. It is deliberately absent from v1 copy rather than inferring that every plan includes it. Add it only after GM supplies an approved source consistent with the feature-source restriction. No prices included.

**TODO_LINK: none.** Elif supplied both real channel URLs in the same request, so they replace the generic placeholder instruction: https://www.youtube.com/@esytravels and https://www.youtube.com/@babybearbobo. No channel URLs were guessed. HyAthlete has no store link.

## Translation review

| Language | Status                                                            |
| -------- | ----------------------------------------------------------------- |
| English  | Source copy prepared by Codex; Elif/GM editorial approval pending |
| Türkçe   | Codex translation; Elif's native-language correction pending      |
| Deutsch  | Machine translation; native-language review NOT performed         |
| Français | Machine translation; native-language review NOT performed         |
| Español  | Machine translation; native-language review NOT performed         |

No claims were added to make a translation sound more promotional. Product names and URLs are invariant. Source copy changes must be reflected in all JSON files.

## Checks actually run

- Production build: PASS, all 15 content routes exported.
- TypeScript and `npm test`: PASS. Tests cover language negotiation/bots/direct links/preferences, 15 exported canonical/lang/alternate structures, internal link targets, translation key parity, stable product links, two-paragraph legal copy and sitemap route count.
- Runtime resources from **all five Lighthouse network logs: zero external requests**. No analytics, remote fonts, forms or embedded media.
- Browser visual checks: all five home pages at desktop and 390px mobile width; no horizontal overflow. English/Turkish/German/French/Spanish screenshots below. Mobile 320px checked as well; keyboard language activation preserves the current legal page. Manual Spanish selection followed by a fresh root navigation returned to `/es` as expected.
- Production dependency audit: zero reported vulnerabilities at measurement time.

### Mobile Lighthouse — measured, not estimated

Lighthouse **13.5.0**, 20 September 2026, 19:57 UTC. Production `out/` served on localhost using gzip and immutable Next asset caching; mobile 412×823, default Lighthouse simulated mobile throttling. Separate headless Chrome profile, no user extensions. **These are local production-export measurements, not Vercel Preview or live-domain scores.** Recheck after deployment.

| Page           | Performance | Accessibility | SEO | Report                                                  |
| -------------- | ----------: | ------------: | --: | ------------------------------------------------------- |
| English `/`    |          95 |           100 | 100 | [HTML](lighthouse/en.html) · [JSON](lighthouse/en.json) |
| Türkçe `/tr`   |          94 |           100 | 100 | [HTML](lighthouse/tr.html) · [JSON](lighthouse/tr.json) |
| Deutsch `/de`  |          94 |           100 | 100 | [HTML](lighthouse/de.html) · [JSON](lighthouse/de.json) |
| Français `/fr` |          94 |           100 | 100 | [HTML](lighthouse/fr.html) · [JSON](lighthouse/fr.json) |
| Español `/es`  |          94 |           100 | 100 | [HTML](lighthouse/es.html) · [JSON](lighthouse/es.json) |

The first local run exposed a QA-server clean-URL bug and missing compression. These were fixed, and all five URLs were remeasured; the table reflects the final successful run, not the discarded errors. Remaining Lighthouse opportunities are mostly framework JS and font request chains; no score below 90.

### Home-page screenshots

| Language | Desktop                                 | Mobile                             |
| -------- | --------------------------------------- | ---------------------------------- |
| English  | [Full page](screenshots/en-desktop.png) | [390px](screenshots/en-mobile.png) |
| Türkçe   | [Full page](screenshots/tr-desktop.png) | [390px](screenshots/tr-mobile.png) |
| Deutsch  | [Full page](screenshots/de-desktop.png) | [390px](screenshots/de-mobile.png) |
| Français | [Full page](screenshots/fr-desktop.png) | [390px](screenshots/fr-mobile.png) |
| Español  | [Full page](screenshots/es-desktop.png) | [390px](screenshots/es-mobile.png) |

![English home](screenshots/en-desktop.png)
![Türkçe home](screenshots/tr-desktop.png)
![Deutsch home](screenshots/de-desktop.png)
![Français home](screenshots/fr-desktop.png)
![Español home](screenshots/es-desktop.png)

## Wordmark alternatives — Elif chooses

![Three type-only alternatives](brand/alternatives.png)

1. **Editorial** — Fraunces; closest relationship to AutoNarrate. [SVG](brand/01-editorial.svg) / [PNG](brand/01-editorial.png).
2. **Studio** — spaced Inter; more neutral umbrella identity. [SVG](brand/02-studio.svg) / [PNG](brand/02-studio.png).
3. **Two-tone** — emerald ESY, light APPS; ties the studio to the product palette without inventing a symbol. [SVG](brand/03-two-tone.svg) / [PNG](brand/03-two-tone.png).

These are proposals, not an approved registered logo. Website remains a text wordmark. SVG glyphs are outlined; OFL font notices are included under `docs/licenses`.

## Redirects and Vercel ownership

`vercel.json` supplies exact **301**, not 308:

- `www.esyapps.com/:path*` → `https://esyapps.com/:path*`
- `/<app>/privacy` → that app's external privacy policy (AutoNarrate, HyAthlete, Marpesia, Yumika, Winkway). `/autonarrate` and `/hyathlete` are real pages since the December 2026 redesign, no longer redirects. `/qilto/privacy/` is a static file and must not change.

`next.config.ts` includes matching redirect definitions, but `redirects()` is not enabled: [Next static export explicitly does not support runtime redirects](https://nextjs.org/docs/app/guides/static-exports). Enabling server redirects to satisfy that part literally would conflict with the required static-only architecture. The executable rules live in Vercel host configuration; GM verifies them on Preview/production. [Vercel redirect documentation](https://vercel.com/docs/routing/redirects).

GM: import this **separate repo** into a new Vercel project; Next.js preset, `npm ci`, `npm run build`, output `out`. No env vars. Disable optional analytics/injected third-party integrations. Add both domains, make apex primary, verify www direction is 301 and no loop. Provide Preview URL. Never alter AutoNarrate's project settings for this work.

## DNS — Elif only

Requested values from the brief (confirm against the new project's Vercel Domains screen before entering):

| Name                | Type  | Requested value        |
| ------------------- | ----- | ---------------------- |
| `@` / `esyapps.com` | A     | `76.76.21.21`          |
| `www`               | CNAME | `cname.vercel-dns.com` |

Vercel may display a **project-specific CNAME or updated A target**. GM must copy the actual required records from the new project's Domains screen; do not replace an explicit current target with a generic example. [Official setup guidance](https://vercel.com/docs/domains/working-with-domains/add-a-domain).

**Do not change Google Workspace MX records, SPF/DKIM/DMARC or verification TXT records, AutoNarrate's CNAME, or other existing TXT/CNAME records. Do not change nameservers.** Preserve the whole existing zone. If an existing `www` record conflicts, GM/Elif must identify that website-only record and approve its targeted replacement; do not delete unrelated records or the zone. Remove/replace only the old parking-site web records necessary for the new apex/www destinations, after a zone backup and comparison. Codex has changed no DNS records.

## Before calling the public launch complete

1. Elif/GM reviews wording, legal notices and logo choice; translations remain labelled with their review status.
2. GM creates Preview and validates all 15 pages, assets, zero unexpected third-party requests, and 301 shortcuts.
3. Elif applies only the confirmed website DNS changes. GM verifies HTTPS on both hosts and production indexability (including HTTP `X-Robots-Tag`, not just HTML).
4. Re-run five-language mobile Lighthouse on the deployed site; local scores are not a promise about hosting/network performance.
5. Elif submits sitemap / uses Search Console **Validate fix**. Indexing timing is Google's decision; no indexing claim is made by this delivery.
