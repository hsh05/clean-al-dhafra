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

Report forms do not send anything yet; on submit they say so and clear.

## Deploy

The site is the repository root as it is: the HTML pages plus `assets/`,
`favicon.svg` and `flutter_service_worker.js`. On Vercel, use no framework
preset, no build command and the root as the output directory.

## Structure

```
index.html        Main page
pollution.html    Pollution section: Home, Report and Map views
wildlife.html     Wildlife section: Home, Report and Map views
favicon.svg       Tab icon (the logo mark)
flutter_service_worker.js
                  Clears the offline cache the old Flutter version of the
                  site left in returning visitors' browsers. Keep it for a
                  few months after the switch to HTML, then delete it.
assets/
  css/site.css    Styles shared by all pages
  js/site.js      English/Arabic text, language switching, section views,
                  report forms, "coming soon" messages, reveal-on-scroll
  fonts/          Fraunces + DM Sans; Amiri + Tajawal for Arabic (WOFF2)
  images/         Photos - see assets/images/README.md
```

Search, Login and Learn More still show a "coming soon" message.
