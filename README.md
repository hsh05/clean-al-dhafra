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

## Deploy

The site is the repository root as it is: `index.html` plus `assets/` and
`favicon.svg`. On Vercel, use no framework preset, no build command and the
root as the output directory.

## Structure

```
index.html        The page: markup, styles, English/Arabic text, and the
                  scripts for language switching, "coming soon" messages
                  and the reveal-on-scroll animation
favicon.svg       Tab icon (the logo mark)
assets/
  fonts/          Fraunces + DM Sans; Amiri + Tajawal for Arabic (WOFF2)
  images/         Homepage photos - see assets/images/README.md
```

Buttons currently show a "coming soon" message; the Report, Wildlife, Map
and About pages come next.
