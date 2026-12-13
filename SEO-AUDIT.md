# Wild Path Costa Rica — SEO audit and implementation

**Site:** https://wildpath.lat  
**Code:** `sitioweb/` (React 19 + Vite + React Router, deployed as Cloudflare Workers static assets)  
**Branch:** `seo/audit-and-foundation`  
**Date of audit:** 12 December 2026  
**Status:** changes implemented and verified locally on this branch. **Not deployed.**

This report separates what was measured from what was changed. No ranking, traffic or “optimization” result is claimed. Google Search Console, Bing Webmaster Tools and GA4 were not available, so there is no baseline for impressions, clicks, queries or conversions.

---

## 1. Executive summary

The site was reachable and crawlable, but several pages were not independently indexable because the build only prerendered a subset of routes. Requests for `/blog`, every blog post, `/nosotros`, `/galeria`, `/terminos` and `/cancelacion` returned HTTP 200 with the **homepage** `<title>`, description, canonical and body HTML. Google could see those URLs but received the same homepage document for each.

The highest-impact fixes were therefore technical, not editorial:

1. **Prerender every public route** (29 pages) with its own title, description, canonical, Open Graph tags and body HTML.
2. **Stop returning 200 for unknown URLs** by replacing the SPA fallback with a real 404 page.
3. **Generate the sitemap from the canonical route list**, with sensible relative priorities and meaningful `lastmod` values instead of every URL at `1.0` and the build timestamp.
4. **Give each page a single, intent-led H1 and metadata**, and remove invalid `hreflang` tags that all pointed at the same URL.
5. **Strengthen factual structured data** around the business, founders, blog and articles without inventing reviews or ratings.
6. **Add contextual internal links** from every blog post to the tour listing and the Bajos del Toro guide.

Two important items cannot be fixed in this repository:

- `PerplexityBot` receives **HTTP 403** on the live site (Cloudflare bot/WAF configuration).
- `https://www.wildpath.lat` returns **HTTP 522** (DNS/Cloudflare origin configuration).

A larger architectural limitation remains: **only the English snapshot is server-rendered and indexable.** Spanish, French and German are switched client-side on the same URL. Local Spanish search visibility needs locale-prefixed URLs and `hreflang` in a future project; this branch does not attempt that.

---

## 2. Evidence collected before the changes

All live checks were run against `https://wildpath.lat` on 11–12 December 2026.

### 2.1 Indexation and prerendering

| Check | Result before |
|---|---|
| `/blog/things-to-do-in-bajos-del-toro` | HTTP 200, `<title>Experience the Wild Side of Costa Rica | Wild Path</title>`, canonical `https://wildpath.lat/`, homepage content |
| `/blog` | HTTP 200, homepage title/canonical/content |
| `/nosotros`, `/galeria`, `/terminos`, `/cancelacion` | HTTP 200, homepage title/canonical/content |
| `/this-page-does-not-exist` | HTTP 200 (soft 404) |
| `/tours` and individual tour pages | Prerendered correctly |
| `/`, `/contacto`, `/inspiracion`, `/quick-answers` | Prerendered correctly |

The Prerender list contained `/`, `/tours`, `/contacto`, `/inspiracion`, `/quick-answers` and the tour slugs. It did not include `/blog`, blog posts, `/nosotros`, `/galeria`, `/terminos` or `/cancelacion`.

### 2.2 Sitemap and redirects

- Live `sitemap.xml` contained **29 URLs**, all with `<priority>1.0</priority>`.
- Every `<lastmod>` was the same build timestamp: `2026-12-12T01:04:56.440Z`.
- Canonical URLs redirect correctly:
  - `http://` → `https://` (301)
  - trailing slash → no trailing slash (307)
  - `/experiencias` → `/tours` (301)
- `public/_redirects` already contained **19 legacy paths** (38 rules including slash variants) with real 301 responses.

### 2.3 Crawler access

| User agent | Live status |
|---|---|
| Googlebot | 200 |
| Bingbot | 200 |
| OAI-SearchBot | 200 |
| ChatGPT-User | 200 |
| Claude-SearchBot | 200 |
| PerplexityBot | **403** |
| `https://www.wildpath.lat/` | **522** |

Cloudflare prepends a managed robots block with `Content-Signal: search=yes,ai-train=no,use=reference`. It also disallows several training crawlers (`CCBot`, `ClaudeBot`, `Google-Extended`, `GPTBot`, `Claude-Web`) while leaving retrieval/answer crawlers such as `OAI-SearchBot` and `PerplexityBot` unmentioned. The repository robots file cannot override Cloudflare’s managed block.

### 2.4 Content and structured data

- Homepage title/H1 were brand-led (“Experience the Wild Side of Costa Rica”) rather than destination-led.
- Sitewide JSON-LD already had `Organization`, `LocalBusiness`/`TravelAgency`, `WebSite` and a navigation `ItemList`.
- Tour pages already had `TouristTrip`, `Offer`, `Place`, `FAQPage` and `BreadcrumbList`.
- `/quick-answers` already had `FAQPage`.
- Blog listing and posts had no dedicated `Blog`/`Article` structured data.
- Reviews were displayed as text but were **not** marked up with `Review`/`AggregateRating`. This was intentional and remains so.

### 2.5 Competitor observations

Checked on 12 December 2026:

| Site | Homepage title | Notable markup / strength |
|---|---|---|
| `bajos-del-toro-tours.com` | “Bajos del Toro – Waterfalls & Nature Experiences in Costa Rica” | Destination-first title; `WebSite` + `SearchAction`; BreadcrumbList |
| `marcoexplorecr.com` | “Bajos del Toro Waterfall & Adventure Tours \| Marco Explore CR” | `FAQPage`, `Person`, `Offer`, `AggregateRating`, geo/place data |
| `fortunaexpeditions.com` | “Costa Rica Tours & Packages from La Fortuna \| Fortuna Expeditions” | `WebSite`, `ItemList`, contact/address and geo data |
| `bajosdeltoroamarillo.com` | “The best local Ecotours in Town - Ecotours Toro Amarillo 360” | `Organization`, `WebPage`, BreadcrumbList |

The useful gap is not schema quantity. It is **destination-specific content depth**: getting there, waterfall comparisons, weather/seasonality, birding, itinerary planning and honest local guidance. Wild Path already has a strong asset for this (`/blog/things-to-do-in-bajos-del-toro`) but it was not prerendered and was barely linked from the homepage.

---

## 3. What changed

### 3.1 Crawlability and prerendering

- `scripts/prerender.mjs` now prerenders:
  - all 10 static pages,
  - all 9 tour pages,
  - all 10 blog posts.
- Each generated file receives route-specific `<title>`, description, canonical, Open Graph and Twitter tags.
- Legacy URLs stay handled by `public/_redirects`; the redundant meta-refresh pages were removed.
- `wrangler.jsonc` now uses `"not_found_handling": "404-page"`, so unknown URLs return a real 404 instead of the SPA fallback.
- `public/404.html` provides a branded, `noindex, follow` 404 page with links back to tours and home.

### 3.2 Metadata

- Added `src/data/pageSeo.ts` with localized titles/descriptions for `/tours`, `/nosotros`, `/blog`, `/galeria`, `/contacto`, `/inspiracion`, `/quick-answers`, `/terminos` and `/cancelacion`.
- Static pages now read metadata from that single source in both the prerender step and the client `useSeo` hook.
- Homepage metadata and H1 were rewritten around the destination intent (“Things to Do in Bajos del Toro, Costa Rica” / “Nature Tours in Bajos del Toro, Costa Rica”) in all four languages.
- Blog post titles are composed consistently between prerender and client (`Title | Wild Path Costa Rica`) so hydration does not rewrite the title.
- Canonical URLs now fall back to `https://wildpath.lat` rather than the request origin, avoiding canonical changes on alias hosts.
- Removed the five `hreflang` tags that all pointed at the same URL. One URL per page is served; advertising four languages on it would send conflicting signals.

### 3.3 Structured data

Kept the existing tour/FAQ schema and added or extended:

- `Organization`: founders, `knowsAbout`, `ContactPoint`.
- Two `Person` nodes for Daniel Sibaja (“Mambo”) and Isaac Sánchez (“Canito”), linked by `@id`.
- `Blog` schema on `/blog` with its `BlogPosting` list.
- `Article` + `BreadcrumbList` on every blog post.
- Author nodes now use `Person` for named people and `Organization` for team bylines, based on the byline already published on the site.
- No `Review` or `AggregateRating` markup was added, because the site does not publish a verifiable rating aggregate and inventing one would be misleading.

### 3.4 Internal linking and conversion paths

- Homepage hero activity links now point to the specific tour pages instead of the generic listing:
  - birdwatching → birdwatching tour
  - waterfalls → Blue Falls tour
  - night → night walk tour
  - volunteering → contact page (there is no volunteering page; this avoids sending users to an unrelated tour)
- Added a homepage link to the full Bajos del Toro guide.
- Added a “Plan your visit” block to every blog post with links to `/tours` and the Bajos del Toro guide. The guide link is hidden on the guide itself.

### 3.5 Sitemap

- Removed `vite-plugin-sitemap` usage from `vite.config.ts`.
- Added `scripts/generate-sitemap.mjs`, run after prerendering.
- The sitemap is built from the explicit canonical route list, so redirect URLs cannot leak into it.
- Priorities are relative: home `1.0`, tours listing `0.9`, tour pages `0.8`, blog/quick answers `0.7`, about/contact/inspiration `0.6`, gallery `0.5`, legal `0.3`.
- `lastmod` comes from the last git commit touching the page source, falling back to the build date when git history is unavailable.

### 3.6 Performance and rendering details

- Fonts moved from a render-blocking CSS `@import` to `<link>` tags in `index.html`, with `preconnect` hints.
- Fixed incorrect intrinsic `width`/`height` on the header/footer logo (the source image is 709×709).
- Added intrinsic dimensions (1280×720) to the homepage hero image to reduce layout shift.
- `document.documentElement.lang` now follows the language actually rendered.
- `robots.txt` explicitly allows Googlebot, Bingbot, Applebot, OAI-SearchBot, ChatGPT-User, PerplexityBot, Claude-SearchBot and Claude-User, while keeping the existing private-path disallows.

---

## 4. Local verification

Commands run on the branch:

```bash
npm run build   # tsc -b, vite build, prerender, sitemap
npm run lint    # eslint .
```

Both pass.

Output checks:

| Check | Result |
|---|---|
| Indexable HTML pages | 29 |
| Sitemap URLs | 29 |
| Pages missing title/description/canonical | 0 |
| Pages with exactly one H1 | 29 / 29 |
| Duplicate titles across pages | 0 |
| Invalid JSON-LD blocks | 0 |
| Internal links with missing targets | 0 |
| Internal links pointing at legacy redirect URLs | 0 |
| Sitemap URLs that 404 or redirect | 0 |
| `/404.html` present | yes |
| `robots.txt` present | yes |

Local Cloudflare runtime test (`wrangler dev`):

```text
200  /
200  /tours
200  /blog
200  /blog/aves
200  /tours/night-walk-tour-bajos-del-toro
404  /this-page-does-not-exist
301  /experiencias -> /tours
301  /tours/night-walk-bajos-del-toro -> /tours/night-walk-tour-bajos-del-toro
```

The 404 response serves the branded `404.html` with `<title>Page not found | Wild Path Costa Rica</title>`.

Remaining metadata that is longer than a typical snippet comes from existing blog/tour copy, not from the new static-page metadata. Those should be reviewed editorially rather than truncated mechanically:

- `/blog/seguridad-costa-rica-2025-2026` (95-character title)
- `/blog/things-to-do-in-bajos-del-toro` (91-character title, 197-character description)
- `/blog/free-costa-rica-itinerary-7-days` (86-character title)
- `/blog/7-day-costa-rica-itinerary` (82-character title, 182-character description)
- `/tours/catarata-del-toro-waterfall-tour` (174-character description)
- `/tours/birdwatching-tour-bajos-del-toro` (165-character description)

---

## 5. External actions required (cannot be fixed in the repository)

1. **Cloudflare — PerplexityBot 403.**  
   Allow verified/search AI crawlers or add an exception for `PerplexityBot`, then retest with that user agent. Check Bot Fight Mode, WAF custom rules, “Block AI bots” and any managed bot protection.

2. **`www.wildpath.lat` 522.**  
   Fix the DNS record/proxy target for `www`, or add a Cloudflare redirect rule from `www` to the apex. The apex host is 200.

3. **Google Search Console and Bing Webmaster Tools.**  
   Verify both properties, submit `https://wildpath.lat/sitemap.xml`, and use URL Inspection to request indexing for the previously broken pages after deployment. Capture the baseline (indexed pages, impressions, queries, CTR) before judging results.

4. **IndexNow.**  
   Add an IndexNow key and submit changed URLs after each deploy if Bing freshness matters.

5. **Google Business Profile and local citations.**  
   Keep name, address, phone, hours, categories and services consistent with the site. Add real photos and answer reviews/Q&A. Do not buy or fabricate reviews.

6. **Analytics baseline.**  
   Add GA4 or another consent-aware analytics tool and track calls, WhatsApp clicks, direction clicks and form submissions. SEO work without conversion measurement is hard to evaluate.

7. **Cloudflare managed robots / Content Signals.**  
   Confirm the business intent for `ai-train=no` and `use=reference`. It does not block retrieval bots by itself, but it is a business policy decision that should be deliberate.

---

## 6. Content and topical-authority roadmap

The site should be known for **Bajos del Toro**, not for generic “Costa Rica tours”. The priority is original, locally specific content with clear paths to the relevant tour.

### Phase 1 — next 30 days

- Update `/blog/things-to-do-in-bajos-del-toro` with first-hand detail: trail conditions, travel times, what to bring, which waterfall suits which fitness level, and when to go.
- Add concise FAQ sections to the guide and the main tour pages using questions people actually ask (drive time from SJO/La Fortuna, 4x4 need, weather, difficulty, minimum age).
- Link the guide from the homepage and from every tour page (homepage and blog links are already in this branch).
- Review the long blog titles/descriptions listed in section 4.

### Phase 2 — 1–3 months

Create a small cluster of genuinely local destination pages, each with a clear search intent and links to the matching tours:

1. **How to get to Bajos del Toro** — from San José, SJO airport, La Fortuna and Grecia; road conditions; 4x4 guidance.
2. **Best waterfalls in Bajos del Toro** — compare Catarata del Toro, Blue Falls, Tesoro Escondido, Vuelta del Cañón and Río Agrio honestly.
3. **Bajos del Toro vs La Fortuna** — who each destination suits, drive time, crowds, weather, wildlife.
4. **Bajos del Toro weather and best time to visit** — microclimate, green/dry season trade-offs, monthly expectations.

### Phase 3 — 3–6 months

5. **Birdwatching in Bajos del Toro** — highland species, best hours, sites, ethics, gear; supports the existing birdwatching tour.
6. **A one-day and two-day Bajos del Toro itinerary** — realistic timing with maps and alternatives.
7. **Where to stay and eat** — only first-hand, verifiable recommendations.

Each page should have one primary intent, original photos or field notes, a visible author/guide attribution, internal links to tours, and `FAQPage`/`BreadcrumbList` where appropriate. Do not publish thin city+keyword permutations.

### Multilingual SEO

The current architecture serves one URL per page and switches language client-side. That means the Spanish, French and German versions are not independently indexable. For Costa Rica/local Spanish search, the long-term fix is locale-prefixed routes (for example `/es/...`, `/en/...`) with self-canonicals and reciprocal `hreflang`. That is a separate routing/content project and is intentionally not part of this branch.

---

## 7. Exact files changed

### New files

| File | Why |
|---|---|
| `src/data/pageSeo.ts` | Single source of localized titles/descriptions for static pages, used by prerender and client. |
| `scripts/generate-sitemap.mjs` | Builds `dist/sitemap.xml` from the canonical route list with real priorities and source-based `lastmod`. |
| `public/404.html` | Branded, `noindex` 404 served by Cloudflare `404-page` handling. |
| `src/lib/schema.ts` | Chooses `Person` vs `Organization` author nodes from the published byline. |
| `SEO-AUDIT.md` | This report. |

### Modified files

| File | Why |
|---|---|
| `index.html` | Destination-led homepage title/description, fonts in head, richer Organization/Person/ContactPoint schema, removed invalid hreflang, added OG image dimensions. |
| `package.json` | Build now runs the prerender and sitemap scripts in order. |
| `wrangler.jsonc` | `not_found_handling` changed from SPA fallback to `404-page`. |
| `vite.config.ts` | Removed the old sitemap plugin and build-time sitemap behavior. |
| `scripts/prerender.mjs` | Prerenders all static pages and blog posts; removed redundant meta-refresh redirect pages; route-specific head handling. |
| `src/entry-server.tsx` | Generates head data for every static page, blog post and tour; consistent title composition and absolute image URLs. |
| `src/hooks/useSeo.ts` | Stable production canonical fallback; removed hreflang generation; consistent brand handling. |
| `src/data/homeContent.ts` | Destination-led SEO title/H1/headline in four languages; guide CTA fields. |
| `src/data/quickAnswers.ts` | Shorter, clearer FAQ page title/description. |
| `src/pages/Home.tsx` | Specific tour links from hero activities; guide CTA; hero image dimensions. |
| `src/pages/Blog.tsx` | Blog metadata from `pageSeo`; `Blog` JSON-LD; author node helper. |
| `src/pages/BlogPost.tsx` | `Article` + `BreadcrumbList` JSON-LD; consistent title; contextual “Plan your visit” block; lint-clean schema computation. |
| `src/pages/About.tsx` | Uses centralized `pageSeo` metadata. |
| `src/pages/Contact.tsx` | Uses centralized `pageSeo` metadata. |
| `src/pages/Experiences.tsx` | Uses centralized `pageSeo` metadata. |
| `src/pages/Gallery.tsx` | Uses centralized `pageSeo` metadata. |
| `src/pages/Inspiration.tsx` | Uses centralized `pageSeo` metadata. |
| `src/pages/Terms.tsx` | Uses centralized `pageSeo` metadata. |
| `src/pages/Cancellation.tsx` | Uses centralized `pageSeo` metadata. |
| `src/components/Layout.tsx` | Correct logo intrinsic dimensions; keeps `html lang` in sync with rendered language. |
| `src/i18n/extraPages.ts` | Translations for the blog “Plan your visit” block. |
| `public/robots.txt` | Explicit search/AI retrieval crawler allows; existing private-path disallows retained. |
| `src/index.css` | Removed the render-blocking font `@import` (fonts now load from `index.html`). |
| `.gitignore` | Ignore local `.wrangler/` state. |

---

## 8. What was deliberately not done

- No fabricated reviews, ratings, credentials, sightings, prices or statistics.
- No `Review`/`AggregateRating` schema, because there is no verifiable rating aggregate on the site.
- No new thin “city + keyword” landing pages.
- No claim that these changes improve rankings or traffic; they fix crawl/index/schema foundations and internal links.
- No redesign of booking forms, tour content, navigation or page layouts beyond the small guide CTA and the blog CTA block.
- No change to Cloudflare account settings or DNS.

---

## 9. Deploy checklist

1. Review the branch diff and this report.
2. Run `npm run build` and `npm run lint`.
3. Deploy with `npm run deploy` (or the existing Cloudflare pipeline).
4. Smoke-test after deploy:
   - `/`, `/tours`, `/blog`, `/blog/aves`, `/nosotros`, `/galeria`, `/quick-answers` → 200 with the correct title/canonical.
   - `/this-page-does-not-exist` → 404 with `noindex`.
   - `/experiencias`, `/tours/night-walk-bajos-del-toro` → 301 to canonical URLs.
   - `https://wildpath.lat/robots.txt` → contains the expected rules **after** Cloudflare’s managed block.
   - `https://wildpath.lat/sitemap.xml` → 29 canonical URLs, no redirects.
5. Purge the Cloudflare cache for HTML.
6. Submit the sitemap in Google Search Console and Bing Webmaster Tools.
7. Fix `www` and `PerplexityBot` in Cloudflare.
8. Record the baseline in GSC/GA4 before evaluating results.
