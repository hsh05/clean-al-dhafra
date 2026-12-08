import 'package:flutter/material.dart';
import 'package:flutter_localizations/flutter_localizations.dart';

import 'l10n/strings.dart';
import 'screens/home_page.dart';
import 'theme/app_theme.dart';

void main() {
  runApp(const CleanAlDhafraApp());
}

class CleanAlDhafraApp extends StatelessWidget {
  const CleanAlDhafraApp({super.key});

  @override
  Widget build(BuildContext context) {
    // Rebuilds when the language button is pressed. While no language has
    // been chosen (null), Flutter picks the system language if it is
    // English or Arabic, and English otherwise.
    return ValueListenableBuilder<Locale?>(
      valueListenable: chosenLocale,
      builder: (context, locale, _) => MaterialApp(
        onGenerateTitle: (context) => S.of(context).appTitle,
        debugShowCheckedModeBanner: false,
        theme: AppTheme.light,
        locale: locale,
        supportedLocales: supportedLocales,
        localizationsDelegates: GlobalMaterialLocalizations.delegates,
        // Tajawal's letters run small, so Arabic text is scaled up a little
        // to read at the same size as the English.
        builder: (context, child) {
          if (!S.of(context).isArabic) return child!;
          final media = MediaQuery.of(context);
          return MediaQuery(
            data: media.copyWith(
              // Keeps any text-size setting the user already has.
              textScaler: TextScaler.linear(media.textScaler.scale(1) * 1.08),
            ),
            child: child!,
          );
        },
        home: const HomePage(),
      ),
    );
  }
}
