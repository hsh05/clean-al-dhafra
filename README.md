# Clean Al Dhafra

An AI-powered environmental protection platform for Al Dhafra's coastline
(Al Mirfa and surrounding beaches): report pollution, log marine wildlife
sightings, and connect residents with conservation teams.

This repo currently holds the **homepage** (Flutter, responsive for web,
tablet and phone).

## Run

```bash
flutter pub get
flutter run -d chrome
```

## Structure

```
lib/
  main.dart                    App entry + theme
  theme/app_theme.dart         Colours, fonts, breakpoints, helpers
  screens/home_page.dart       Homepage layout
  widgets/nav_bar.dart         Logo, top navigation, mobile drawer
  widgets/hero_section.dart    "Clean Al Dhafra" hero with wave edge
  widgets/feature_cards.dart   Pollution reporting + Marine Life Watch cards
  widgets/community_sections.dart  Sustainability banner, values strip, footer
  widgets/decorations.dart     Waves, turtle, coral, fish painters, photo fallback
assets/
  fonts/                       DM Serif Display + Poppins (bundled, works offline)
  images/                      Homepage photos - see assets/images/README.md
```

Buttons currently show a "coming soon" message; the Report, Wildlife, Map
and About pages come next.
