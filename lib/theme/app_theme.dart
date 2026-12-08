import 'package:flutter/material.dart';

import '../l10n/strings.dart';

/// Brand colours taken from the Clean Al Dhafra mockup.
class AppColors {
  static const navy = Color(0xFF0D2B4E); // headings
  static const primary = Color(0xFF0B4A8B); // buttons, links
  static const ocean = Color(0xFF1C7FC4);
  static const turquoise = Color(0xFF3FB8D6);
  static const leaf = Color(0xFF1E8E5A);
  static const leafLight = Color(0xFF4CB87A);
  static const sky = Color(0xFFEAF5FC);
  static const background = Color(0xFFF5FAFD);
  static const text = Color(0xFF2B3A4A);
  static const muted = Color(0xFF5B6B7B);
  static const card = Colors.white;
}

class AppTheme {
  // Same pairing as the Discover Al Dhafra app, so both tracks feel like
  // one product: Fraunces for headings, DM Sans for everything else.
  static const serif = 'Fraunces';
  static const sans = 'DMSans';

  /// Fraunces and DM Sans have no Arabic letters, so Arabic text
  /// falls back to these bundled fonts.
  static const sansFallback = ['Tajawal'];
  static const serifFallback = ['AmiriBold'];

  /// Serif heading style used for section, card and step titles.
  static TextStyle heading(double size,
          {FontWeight weight = FontWeight.w700, double height = 1.2, Color color = AppColors.navy}) =>
      TextStyle(
        fontFamily: serif,
        fontFamilyFallback: serifFallback,
        fontSize: size,
        fontWeight: weight,
        height: height,
        color: color,
      );

  static ThemeData get light {
    final base = ThemeData(
      useMaterial3: true,
      fontFamily: sans,
      fontFamilyFallback: sansFallback,
      scaffoldBackgroundColor: AppColors.background,
      colorScheme: ColorScheme.fromSeed(
        seedColor: AppColors.primary,
        primary: AppColors.primary,
        secondary: AppColors.leaf,
        surface: Colors.white,
      ),
    );
    return base.copyWith(
      textTheme: base.textTheme.apply(
        bodyColor: AppColors.text,
        displayColor: AppColors.navy,
      ),
      snackBarTheme: const SnackBarThemeData(
        behavior: SnackBarBehavior.floating,
        backgroundColor: AppColors.navy,
      ),
    );
  }
}

/// Screen-size helpers so every section adapts the same way.
class Breakpoints {
  static const mobile = 700.0;
  static const desktop = 1100.0;

  /// Below this width the nav links move into the slide-out menu, so the
  /// top bar never overflows (Arabic labels are wider than English ones).
  static const navCollapse = 960.0;
  static const maxContentWidth = 1200.0;

  static bool isMobile(BuildContext c) => MediaQuery.sizeOf(c).width < mobile;
  static bool navCollapsed(BuildContext c) => MediaQuery.sizeOf(c).width < navCollapse;
  static bool isDesktop(BuildContext c) => MediaQuery.sizeOf(c).width >= desktop;

  static double hPad(BuildContext c) {
    final w = MediaQuery.sizeOf(c).width;
    if (w < mobile) return 20;
    if (w < desktop) return 40;
    return 64;
  }
}

/// Centers content and caps its width on very wide screens.
class ContentWidth extends StatelessWidget {
  const ContentWidth({super.key, required this.child, this.padding});

  final Widget child;
  final EdgeInsetsGeometry? padding;

  @override
  Widget build(BuildContext context) {
    return Center(
      child: ConstrainedBox(
        constraints: const BoxConstraints(maxWidth: Breakpoints.maxContentWidth),
        child: Padding(
          padding: padding ??
              EdgeInsets.symmetric(horizontal: Breakpoints.hPad(context)),
          child: child,
        ),
      ),
    );
  }
}

/// Placeholder behaviour for buttons until the real pages exist.
void showComingSoon(BuildContext context, String feature) {
  ScaffoldMessenger.of(context)
    ..hideCurrentSnackBar()
    ..showSnackBar(SnackBar(content: Text(S.of(context).comingSoon(feature))));
}
