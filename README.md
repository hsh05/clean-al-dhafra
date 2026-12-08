# Clean Al Dhafra

An AI-powered environmental protection platform for Al Dhafra's coastline
(Al Mirfa and surrounding beaches): report pollution, log marine wildlife
sightings, and connect residents with conservation teams.

This repo currently holds the **homepage** (Flutter, responsive for web,
tablet and phone), in **English and Arabic**. It opens in the device's
language (English if that is neither) and the language button in the top
bar switches between them, flipping the layout right-to-left for Arabic.

## Run

```bash
flutter pub get
flutter run -d chrome
```

## Structure

```
lib/
  main.dart                    App entry, theme, language switching
  l10n/strings.dart            All homepage text in English and Arabic
  theme/app_theme.dart         Colours, fonts, breakpoints, helpers
  screens/home_page.dart       Homepage layout
  widgets/nav_bar.dart         Logo, top navigation, phone bottom tab bar
  widgets/hero_section.dart    "Clean Al Dhafra" hero with wave edge
  widgets/feature_cards.dart   Pollution reporting + Marine Life Watch cards
  widgets/how_it_works.dart    Snap -> Detect -> Respond steps
  widgets/community_sections.dart  Sustainability banner, values strip, footer
  widgets/decorations.dart     Waves, turtle, coral, fish painters, photo fallback
assets/
  fonts/                       Fraunces + DM Sans, Amiri + Tajawal for Arabic (bundled)
  images/                      Homepage photos - see assets/images/README.md
```

Buttons currently show a "coming soon" message; the Report, Wildlife, Map
and About pages come next.
