# Clean Al Dhafra

An AI-powered environmental protection platform for Al Dhafra's coastline
(Al Mirfa and surrounding beaches): report pollution, log marine wildlife
sightings, and connect residents with conservation teams.

This repo holds the **homepage**: a static website (plain HTML, CSS and a
little JavaScript, no build step), responsive for desktop, tablet and phone,
in **English and Arabic**. It opens in the language chosen last time, else
the browser's language if it is Arabic, else English. The language button in
the top bar switches between them and flips the layout right-to-left for
Arabic.

## Run locally

Any static file server works, for example:

```bash
python3 -m http.server 8000
```

then open http://localhost:8000.

## Pages

- `index.html` - the main page: what Clean Al Dhafra is, with a card for
  each section. It has no section navigation of its own.
- `pollution.html` and `wildlife.html` - one page per section. Each has its
  own **Home**, **Report** and **Map** views (top links on desktop, bottom
  tabs on phones; the address ends in `#home`, `#report` or `#map`) and a
  **Main page** button back to `index.html`.
- `dashboard.html` - the team dashboard, linked from the main page's top
  bar. Its views are **Overview** (headline numbers, recent reports, a
  map and the reports trend), **Reports** (search, filter by type and
  status, open a report to change its status, add a report), **Map** (every
  report pinned on OpenStreetMap, with type and status filters),
  **Analytics**, **Ask AI** (answers worked out from the report data) and
  **Settings**; the address ends in `#overview`, `#reports`, `#map`,
  `#analytics`, `#ai` or `#settings`. It shows demo data: the sample
  reports are generated the same way on every visit and dated relative to
  today, and reports added or status changes are kept in the browser
  (localStorage) only.

Report forms do not send anything yet; on submit they say so and clear.

## Deploy

The site is the repository root as it is: the HTML pages plus `assets/`,
and `favicon.svg`. Map tiles load from OpenStreetMap's tile server
(tile.openstreetmap.org), which needs no key. On Vercel, use no framework
preset, no build command and the root as the output directory.

The Vercel project is linked to this repository: a push to `main` deploys
to production, and a push to any other branch gets a preview deployment.

## Structure

```
index.html        Main page
pollution.html    Pollution section: Home, Report and Map views
wildlife.html     Wildlife section: Home, Report and Map views
dashboard.html    Team dashboard: Overview, Reports, Map, Analytics,
                  Ask AI and Settings views
favicon.svg       Tab icon (the logo mark)
assets/
  css/site.css    Styles shared by all pages
  js/site.js      English/Arabic text, language switching, section views,
                  report forms, "coming soon" messages, reveal-on-scroll
  js/dashboard.js Dashboard data, list, map, charts and answers
  vendor/leaflet/ Leaflet 1.9.4 map library (BSD-2-Clause), served from
                  here rather than a CDN
  fonts/          Fraunces + DM Sans; Amiri + Tajawal for Arabic (WOFF2)
  images/         Photos - see assets/images/README.md
```

Search, Login and Learn More still show a "coming soon" message.
