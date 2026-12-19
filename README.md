# Clean Al Dhafra

**Live site:** https://clean-al-dhafra.vercel.app

**Demo video:** [docs/clean-al-dhafra-demo.mp4](docs/clean-al-dhafra-demo.mp4) (2:58,
recorded on the live site: a litter report, a stranded turtle sent to the
wildlife rescue team, tracking, and volunteering)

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

Built by **Team Beyond Binary** for the **Tatweer Hackathon**.

## The problem

Al Dhafra has a long coastline, mangroves, protected marine areas and vast
desert. When someone finds litter, illegal dumping or a stranded turtle,
three things go wrong:

- They don't know **who to tell** or **how**.
- Reports about pollution and wildlife are handled **separately**, so some
  never reach the right team.
- The person who reported **never hears back**, and willing volunteers have
  no clear way to help.

## Who it is for

- **Residents and visitors** who spot a problem and want to report it
  quickly.
- **Environmental volunteers** who want to take part in clean-ups and
  monitoring.
- **Response teams** (waste, wildlife rescue, the authority) who need
  clear, located, prioritised reports.

## How it works

1. **Snap:** take a photo of litter, pollution or a stranded sea animal.
2. **Detect:** AI identifies the issue and rates how serious it is. Anyone
   unsure what they found can pick "Not sure, let the AI decide".
3. **Locate:** a pin on the map marks exactly where it is.
4. **Respond:** the report is pinned on the public map and goes to the
   team it is meant for. Each response team (waste, wildlife rescue, the
   environmental authority) logs in to the dashboard with its own
   password, sees its own kind of report and moves it from Pending to
   Under review to Resolved.
5. **Track:** the reporter gets a tracking code when the report is sent
   and can check its status at any time on the **Track a report** page
   (Received, Being handled, Resolved).
6. **Participate:** people find volunteering activities and sign up on the
   **Get Involved** page.

### System overview

![Clean Al Dhafra system overview: residents use the web platform for
pollution reporting, marine life watch and volunteering; reports reach the
environmental management dashboard with its reports overview, map,
analytics and AI assistant](docs/system-overview.png)

The two orange review steps are planned and not built yet: today the AI's
result goes straight to the dashboard, where teams update the status, and
the AI assistant's answers are shown without a review step (see
*Roadmap*).

## What already exists, and how Clean Al Dhafra is different

Two existing apps are close to what we do. Each does its own job well, and
each covers only part of the problem.

**SAHIM** (Environment Agency – Abu Dhabi, with Emirates Nature–WWF) is a
citizen-science app where residents record and categorise **waste** on land
and in the sea. The data goes to EAD for research and policy, and its
"Environmental Eyes" programme trains and certifies volunteers. Clean Al
Dhafra goes further with:

- **Pollution and wildlife in one platform**, including injured or stranded
  animals that need help.
- **AI photo analysis** that names the issue and rates how serious it is,
  so teams can deal with the most urgent reports first.
- **Report tracking:** every report gets a code, so the person who sent it
  can see when it is received, being handled and resolved.
- **A team dashboard**, with a login for each response team, holding
  reports, statistics and an interactive map in one place.
- **Volunteering built in**, through the Get Involved page.

**iNaturalist** is a global science platform for documenting
**biodiversity**: AI suggests species and the community verifies them.
Clean Al Dhafra differs in:

- **Action, not only documentation:** people flag animals that need help,
  and a responsible team sees them.
- **Pollution is covered:** litter and illegal dumping are first-class
  reports.
- **A response workflow:** reports are located, prioritised and managed by
  the team that must act.
- **Local community action:** volunteer activities are tied to places
  across Al Dhafra.

**In one line:** SAHIM answers *"what waste is out there?"*, iNaturalist
answers *"what wildlife is out there?"*, and Clean Al Dhafra answers *"what
needs action right now, who is responding, and how can people help?"*

## User testing and changes since Milestone 3

The platform was tested with an environmental volunteer and a resident.
Their feedback highlighted report tracking, status updates and chances for
community participation. In response we added:

- a **Get Involved** button on the main page;
- a **volunteering page** with activities (beach clean-up, marine life
  monitoring, mangrove planting) and a sign-up form;
- **report tracking**: a tracking code for every report and a page to
  check its status;
- **team logins** for the dashboard, so only the response teams can see
  and update the reports residents send.

## Expected Impact & Sustainability

Clean Al Dhafra aims to benefit several groups within the community.
Residents gain an accessible way to report environmental concerns,
volunteers can discover opportunities to participate in environmental
activities, wildlife protection teams can benefit from more structured
incident information, and local authorities can gain better visibility of
environmental issues. For long-term sustainability, the platform could be
maintained through partnerships with local authorities, environmental
organizations, schools, universities, and volunteer groups. These
partnerships could support the review of reports, coordination of
volunteering activities, and continued platform development.

## Roadmap

- Remove the demo sample reports from the dashboard once real reports
  come in
- Personal accounts for each team member, instead of one password per team
- Real email and notification alerts, including a message to the reporter
  when their report's status changes
- A working volunteer sign-up that reaches the organisers
- Team review of the AI's classification and severity before action is
  taken, with corrections that help improve accuracy
- Duplicate and spam detection
- Species information for identified wildlife
- More languages beyond Arabic and English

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
- `track.html` - **Track a report**: enter a tracking code to see the
  report's status (Received, Being handled, Resolved), with what the AI
  found, when it was sent and the team. Reports sent from this device are
  listed with their status. Linked from the main page, the report forms
  and the card shown after sending.
- `dashboard.html` - the team dashboard, linked from the main page's top
  bar. It opens on a **team login** (see *Team logins* below). Its views are **Overview** (headline numbers, recent reports, a
  map and the reports trend), **Reports** (search, filter by type and
  status, open a report to change its status, add a report), **Map** (every
  report pinned on OpenStreetMap, with type and status filters; drag,
  scroll or pinch to move and zoom), **Analytics**, **Ask AI** (a guide to
  the site that also answers questions about the reports, using an OpenAI
  model through `/api/ask`, see below) and
  **Settings**; the address ends in `#overview`, `#reports`, `#map`,
  `#analytics`, `#ai` or `#settings`. It shows two kinds of report:
  **live** reports that residents sent through the site (marked "Live";
  loaded from `/api/team-reports`, and status changes are saved to the
  database, so the reporter sees them when tracking), and demo sample
  reports, generated the same way on every visit and dated relative to
  today, whose added reports and status changes stay in the browser
  (localStorage). Each team sees only its own kind of report. A team can
  also remove a live report that is a duplicate or spam ("Remove report"
  in the report's details); this deletes it and its photo for good.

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
   was sent to, the report's **tracking code** (also saved on the device)
   and **View on map** and **Track this report** buttons.
6. **Map** loads the latest 200 reports from `/api/reports` onto a Leaflet
   map with OpenStreetMap tiles. Pollution pins: red new, amber being
   cleaned, green cleared. Wildlife pins: blue sighting, red needs rescue.

### Tracking codes

A report's tracking code is the first 8 characters of its id, in
capitals, shown as `3F9A-1B2C`. No extra column is needed: `/api/track`
finds the report with a range query on the id. The tracking page shows
only what the public map already shows, plus the status. Statuses in the
table (`new`, `in_progress`, `cleared`) read as Received, Being handled
and Resolved on the tracking page, and Pending, Under review and
Resolved on the dashboard.

### Team logins

The dashboard has three logins, each with its own password:

| Team | Sees and updates | Password variable |
|------|------------------|-------------------|
| Waste team | Pollution reports | `TEAM_PASSWORD_WASTE` |
| Wildlife rescue team | Wildlife sightings | `TEAM_PASSWORD_WILDLIFE` |
| Environmental authority | Everything | `TEAM_PASSWORD_AUTHORITY` |

A successful login sets a signed, HttpOnly cookie (signed with
`AUTH_SECRET`) that lasts 12 hours; **Log out** is on the Overview and in
Settings. The server checks the cookie on every team request, and a team
can only read or change its own kind of report. Each IP may try 10
passwords in 15 minutes. Changing `AUTH_SECRET` logs every team out;
changing a password stops new logins with the old one.

The page itself (`dashboard.html` and its script) is a static file that
anyone could download, but it holds only the demo samples: live reports,
status changes and Ask AI all need the login.

### API

- `POST /api/report` - JSON body `{ section, image, lat, lng, place_text?,
  details?, type?, species?, condition?, force? }`, where `image` is a
  `data:image/jpeg|png|webp;base64,...` URL under 4 MB. Answers
  `{ saved: true, report }`, or `{ saved: false, analysis }` when the photo
  is not relevant and `force` is not set. Errors come back as
  `{ error: "<code>" }` and the page turns them into plain words.
- `GET /api/reports?section=pollution|wildlife` - `{ reports: [...] }`,
  newest first.
- `GET /api/track?codes=3F9A1B2C,...` - up to 10 tracking codes;
  `{ reports: [...] }` with the code, section, status and what the map
  shows. Each IP may look up 60 times an hour.
- `GET|POST|DELETE /api/team` - who is logged in (401 if nobody), log in
  with `{ team, password }`, log out.
- `GET /api/team-reports` - the logged-in team's live reports (latest
  300). `PATCH /api/team-reports` with `{ id, status }` changes a report's
  status (`new`, `in_progress` or `cleared`). `DELETE /api/team-reports`
  with `{ id }` removes a duplicate or spam report and its photo.
- `POST /api/ask` - teams only. JSON body `{ question, lang, history, context }` from
  the dashboard's Ask AI. `context` is a summary of the reports the
  dashboard shows (counts by type, status, kind and place for the last 7
  and 30 days and the 30 before, plus the latest 40 reports); `history` is
  up to 8 earlier turns. Answers `{ answer }` in the language of the
  question. If it fails, the page shows a quick answer worked out in the
  browser instead and says so (this is also what happens on a plain local
  server, which has no `/api`).

Ask AI protection: only logged-in teams may ask, bodies over 64 KB and calls from other websites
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

Teams mark progress on the dashboard (see *Team logins*). It can also be
done in the table editor: set `status` to `in_progress` (amber on the
map) or `cleared` (green).

### 2. Vercel environment variables

In the Vercel project, **Settings > Environment Variables**, add these for
Production and Preview:

| Name | Value |
|------|-------|
| `OPENAI_API_KEY` | An OpenAI API key |
| `OPENAI_MODEL` | Optional; defaults to `gpt-5.5` |
| `SUPABASE_URL` | e.g. `https://abcd1234.supabase.co` |
| `SUPABASE_SERVICE_ROLE_KEY` | The service_role / secret key |
| `TEAM_PASSWORD_WASTE` | Dashboard password for the waste team |
| `TEAM_PASSWORD_WILDLIFE` | Dashboard password for the wildlife rescue team |
| `TEAM_PASSWORD_AUTHORITY` | Dashboard password for the environmental authority |
| `AUTH_SECRET` | A random string of at least 32 characters that signs the login cookie |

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
- The dashboard mixes live reports with demo sample reports (see
  *Pages*); only live reports' status changes are saved for everyone.
- The team names on the dashboard logins are examples, not real
  government bodies.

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
track.html        Track a report by its tracking code
volunteer.html    Get Involved: Overview and Join (sign-up) views
dashboard.html    Team dashboard behind a team login: Overview, Reports,
                  Map, Analytics, Ask AI and Settings views
favicon.svg       Tab icon (the logo mark)
vercel.json       Function time limits
.env.example      The environment variables, empty
api/
  report.js       POST /api/report: check, analyse, route, save
  reports.js      GET /api/reports: latest reports for the map
  ask.js          POST /api/ask: dashboard questions answered by the AI
  track.js        GET /api/track: report status by tracking code
  team.js         /api/team: team login, logout and who is logged in
  team-reports.js /api/team-reports: a team's live reports, status changes, removal
  _lib/           Shared code (OpenAI, Supabase, image checks, rules,
                  team logins);
                  the underscore keeps Vercel from serving these as routes
docs/
  clean-al-dhafra-demo.mp4  Demo video of the live site
  system-overview.png       System overview diagram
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

"Team login" on the home page opens the dashboard login, and "Learn More" opens the Get Involved page.
