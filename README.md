# Clean Al Dhafra

**Live site:** https://clean-al-dhafra.vercel.app

An AI-powered environmental protection platform for Al Dhafra's coastline
(Al Mirfa and surrounding beaches): report pollution, log marine wildlife
sightings, and connect residents with conservation teams.

This repo holds the website: static pages (plain HTML, CSS and a little
JavaScript, no build step) plus two small serverless functions. It is
responsive for desktop, tablet and phone, in **English and Arabic**. It opens in the language chosen last time, else
the browser's language if it is Arabic, else English. The language button in
the top bar switches between them and flips the layout right-to-left for
Arabic.

Every page has a **light and a dark theme**. It follows the device's
light/dark setting until the visitor picks one with the sun/moon button in
the top bar; that choice is remembered. All colours are CSS variables at the
top of `assets/css/site.css`, with the dark values just below the light ones.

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
- `volunteer.html` - **Get Involved**, opened from the main page's top
  bar. Its **Overview** shows volunteer numbers, upcoming activities at
  real Al Dhafra places and why to volunteer; **Join** is a sign-up form.
  The numbers, activities and dates are demo data, and the form is a demo
  too: nothing is sent or saved. The page says so.
- `dashboard.html` - the team dashboard, linked from the main page's top
  bar. Its views are **Overview** (headline numbers, recent reports, a
  map and the reports trend), **Reports** (search, filter by type and
  status, open a report to change its status, add a report), **Map** (every
  report pinned on OpenStreetMap, with type and status filters; drag,
  scroll or pinch to move and zoom), **Analytics**, **Ask AI** (a guide to
  the site that also answers questions about the reports, using an OpenAI
  model through `/api/ask`, see below) and
  **Settings**; the address ends in `#overview`, `#reports`, `#map`,
  `#analytics`, `#ai` or `#settings`. It shows demo data: the sample
  reports are generated the same way on every visit and dated relative to
  today, and reports added or status changes are kept in the browser
  (localStorage) only.

## How reporting works

1. On **Report**, the resident takes or chooses a photo (required). The
   browser shrinks it to at most 1600px on the long side and re-encodes it
   as JPEG (quality 0.8) on a canvas, which also drops EXIF/GPS data. A
   preview is shown. A note says photos appear on the public map, so no
   faces.
2. They drop a pin on the small map (centred on Al Mirfa) by tapping it, or
   press **Use my location**; the pin can be dragged. A pin inside Al Dhafra
   is required. The place name, the "What did you find?" / "Which animal?" /
   "How is it?" choices and the details are optional ("Not sure, let the AI
   decide").
3. **Send report** posts to `/api/report`. The server checks the input,
   strips any metadata left in the photo, and asks OpenAI what the photo
   shows, returning JSON in a fixed schema: whether it is relevant, the
   category, the animal's condition (wildlife), seriousness 1-3 and a
   one-line summary in English and Arabic.
4. If the AI sees no pollution or animal, nothing is saved; the page says so
   and offers **Retake photo** or **Send anyway**.
5. Otherwise a team is picked by simple rules (see *What is simulated*), the
   photo goes to Supabase Storage and the report to the `reports` table.
   The page shows a card with what the AI found, the seriousness
   (Low / Medium / High), the summary in the current language, the team it
   was sent to, and **View on map**, which opens that pin.
6. **Map** loads the latest 200 reports from `/api/reports` onto a Leaflet
   map with OpenStreetMap tiles. Pollution pins: red new, amber being
   cleaned, green cleared. Wildlife pins: blue sighting, red needs rescue.

### API

- `POST /api/report` - JSON body `{ section, image, lat, lng, place_text?,
  details?, type?, species?, condition?, force? }`, where `image` is a
  `data:image/jpeg|png|webp;base64,...` URL under 4 MB. Answers
  `{ saved: true, report }`, or `{ saved: false, analysis }` when the photo
  is not relevant and `force` is not set. Errors come back as
  `{ error: "<code>" }` and the page turns them into plain words.
- `GET /api/reports?section=pollution|wildlife` - `{ reports: [...] }`,
  newest first.
- `POST /api/ask` - JSON body `{ question, lang, history, context }` from
  the dashboard's Ask AI. `context` is a summary of the reports the
  dashboard shows (counts by type, status, kind and place for the last 7
  and 30 days and the 30 before, plus the latest 40 reports); `history` is
  up to 8 earlier turns. Answers `{ answer }` in the language of the
  question. If it fails, the page shows a quick answer worked out in the
  browser instead and says so (this is also what happens on a plain local
  server, which has no `/api`).

Ask AI protection: bodies over 64 KB and calls from other websites
(another `Origin`) are refused, questions are cut to 500 characters, and
each IP may ask 40 questions an hour (kept in memory like the report
limit below). The endpoint is still public, so anyone who finds it can
spend some of the OpenAI budget: set a monthly spending limit in the
OpenAI dashboard.

Protection: bodies over 5 MB are refused, and each IP may send 10 reports
an hour. That limit is kept in the function's memory, so it resets when
Vercel starts a new instance and is counted per instance: it slows abuse
down but is not exact. A shared store (a Supabase table or Redis) would
make it exact. Vercel itself refuses request bodies over 4.5 MB, which is
why the browser keeps photos under 3 MB.

## Setup

### 1. Supabase

1. Create a project at supabase.com.
2. In **SQL Editor**, run `supabase/schema.sql`. It creates the `reports`
   table with row level security on and no public policies (only the
   service role key, used by the API, can read or write), and the public
   `report-photos` bucket (4 MB, JPEG/PNG/WEBP).
3. Check **Storage** shows a public bucket named `report-photos`. If the
   SQL could not create it, create it by hand: **New bucket**, name
   `report-photos`, **Public bucket** on, file size limit 4 MB, allowed
   MIME types `image/jpeg, image/png, image/webp`.
4. From **Project Settings > API** copy the project URL and the
   **service_role** (or **secret**) key. Never put that key in the
   browser or in git.

To mark progress on a pollution report, change its `status` in the table
editor to `in_progress` (amber) or `cleared` (green).

### 2. Vercel environment variables

In the Vercel project, **Settings > Environment Variables**, add these for
Production and Preview:

| Name | Value |
|------|-------|
| `OPENAI_API_KEY` | An OpenAI API key |
| `OPENAI_MODEL` | Optional; defaults to `gpt-5.5` |
| `SUPABASE_URL` | e.g. `https://abcd1234.supabase.co` |
| `SUPABASE_SERVICE_ROLE_KEY` | The service_role / secret key |

Redeploy after adding them. The keys are only read by the functions in
`api/`; they are never sent to the browser.

### 3. Run locally

The pages alone still work with any static server, but reporting needs the
API, so use the Vercel CLI:

```bash
npm i -g vercel
```

```bash
vercel link
```

```bash
cp .env.example .env.local
```

Fill in `.env.local` (it is git-ignored), or pull the values from Vercel
with `vercel env pull .env.local`. Then:

```bash
vercel dev
```

and open http://localhost:3000.

## What is simulated

- **Team routing is rule-based and nothing is sent to real authorities
  yet.** Plastic, dumping and other pollution go to "Beach clean-up team";
  oil to "Spill response team"; any animal that is injured, stranded or
  dead, or rated 3, to "Wildlife rescue team"; a healthy sighting to the
  "Marine wildlife log". These are names on the screen only: no message,
  email or alert goes anywhere, and no real government body is named.
- Report status (new, being cleaned, cleared) only changes when someone
  edits it in Supabase.

## AI tools used

- **Photo analysis:** OpenAI's `gpt-5.5` (the model in OpenAI's
  "Images and vision" guide; set `OPENAI_MODEL` to change it) through the
  Responses API, with Structured Outputs so the answer always matches a
  fixed JSON schema.
- **Ask AI on the dashboard:** the same model (or `OPENAI_MODEL`) through
  the Responses API. Its instructions (in `api/_lib/openai.js`) make it a
  guide to this website: it explains how to use the pages and answers
  questions about the dashboard's reports from the summary it is given,
  briefly, in the question's language. It refuses anything else in one
  sentence: unrelated topics, creating things (essays, emails, code,
  images and so on) and actions it cannot take (sending or changing
  reports, contacting anyone). This keeps it from being used as a free
  general chatbot, but each refused question is still one OpenAI call.
- **Building the site:** Claude Code, Anthropic's AI coding assistant,
  helped write the report flow, the API and this documentation.

## Deploy

The site is the repository root as it is: the HTML pages plus `assets/`,
`favicon.svg`, and the serverless functions in `api/` (plain Node, no
build). Map tiles load from OpenStreetMap's tile server
(tile.openstreetmap.org), which needs no key. On Vercel, use no framework
preset, no build command and the root as the output directory;
`vercel.json` gives the report function up to 60 seconds.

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
vercel.json       Function time limits
.env.example      The environment variables, empty
api/
  report.js       POST /api/report: check, analyse, route, save
  reports.js      GET /api/reports: latest reports for the map
  ask.js          POST /api/ask: dashboard questions answered by the AI
  _lib/           Shared code (OpenAI, Supabase, image checks, rules);
                  the underscore keeps Vercel from serving these as routes
supabase/
  schema.sql      reports table, row level security, photo bucket
assets/
  css/site.css    Styles shared by all pages
  js/site.js      English/Arabic text, language switching, section views,
                  report forms and maps, "coming soon" messages,
                  reveal-on-scroll
  js/dashboard.js Dashboard data, list, map, charts and answers
  vendor/leaflet/ Leaflet 1.9.4 map library (BSD-2-Clause), served from
                  here rather than a CDN (used by the dashboard)
  fonts/          Fraunces + DM Sans; Amiri + Tajawal for Arabic (WOFF2)
  images/         Photos - see assets/images/README.md
```

Search, Login and Learn More still show a "coming soon" message.
