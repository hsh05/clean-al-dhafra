import 'package:flutter/material.dart';

import '../l10n/strings.dart';
import '../theme/app_theme.dart';
import 'decorations.dart';
import 'reveal.dart';

class HeroSection extends StatelessWidget {
  const HeroSection({super.key});

  static const _photo = PhotoOrArt(
    asset: 'assets/images/hero.jpg',
    alignment: AlignmentDirectional(0.35, 0),
    // In Arabic the text sits on the right, so the photo is mirrored to keep
    // the mangroves on the open side.
    mirrorInRtl: true,
    fallback: UnderwaterArt(turtleScale: 0.36, turtleAlign: Alignment(0.62, -0.05)),
  );

  @override
  Widget build(BuildContext context) {
    // Phones use the same layout as wider screens, text over the photo, as
    // in the Discover Al Dhafra app; only the size and the wash change.
    final mobile = Breakpoints.isMobile(context);
    final desktop = Breakpoints.isDesktop(context);
    return SizedBox(
      height: mobile ? 600 : (desktop ? 560 : 500),
      child: Stack(children: [
        Positioned.fill(
          child: ClipPath(
            clipper: const WaveClipper(depth: 60),
            child: LayoutBuilder(builder: (context, c) {
              // Full-width photo, like the mockup. A soft wash sized to the
              // text column keeps the headline readable without leaving an
              // empty white half on wide screens.
              final w = c.maxWidth;
              final contentLeft = (w - Breakpoints.maxContentWidth).clamp(0.0, w) / 2 +
                  Breakpoints.hPad(context);
              final textEnd = ((contentLeft + 540) / w).clamp(0.3, 0.85);
              return Stack(children: [
                const Positioned.fill(child: _photo),
                Positioned.fill(
                  child: DecoratedBox(
                    decoration: BoxDecoration(
                      gradient: mobile
                          // On phones the text covers the whole width, so
                          // the wash is even, a little lighter lower down.
                          ? const LinearGradient(
                              begin: Alignment.topCenter,
                              end: Alignment.bottomCenter,
                              colors: [Color(0xD9F5FAFD), Color(0xC7F5FAFD), Color(0x99F5FAFD)],
                            )
                          : LinearGradient(
                              // Directional, so the wash follows the text to
                              // the right-hand side in Arabic.
                              begin: AlignmentDirectional.centerStart,
                              end: AlignmentDirectional.centerEnd,
                              colors: const [
                                // Lighter at the outer edge so the photo
                                // still shows behind the text; clear on the
                                // far side.
                                Color(0xB8F5FAFD),
                                Color(0xA6F5FAFD),
                                Color(0x59F5FAFD),
                                Color(0x00F5FAFD),
                              ],
                              stops: [0, textEnd * 0.75, textEnd, (textEnd + 0.2).clamp(0.0, 1.0)],
                            ),
                    ),
                  ),
                ),
              ]);
            }),
          ),
        ),
        // Blue wave line along the bottom edge.
        Positioned(
          left: 0,
          right: 0,
          bottom: 0,
          height: 70,
          child: ClipPath(
            clipper: const _BottomBandClipper(),
            child: const CustomPaint(
              painter: WavesPainter(colors: [Color(0x553FB8D6), Color(0xAA1C7FC4), AppColors.primary]),
            ),
          ),
        ),
        Positioned.fill(
          child: ContentWidth(
            child: Align(
              alignment: AlignmentDirectional.centerStart,
              child: ConstrainedBox(
                constraints: const BoxConstraints(maxWidth: 520),
                child: const _HeroText(),
              ),
            ),
          ),
        ),
      ]),
    );
  }
}

class _HeroText extends StatelessWidget {
  const _HeroText();

  @override
  Widget build(BuildContext context) {
    final mobile = Breakpoints.isMobile(context);
    final desktop = Breakpoints.isDesktop(context);
    final s = S.of(context);
    final titleSize = mobile ? 52.0 : (desktop ? 84.0 : 68.0);
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      mainAxisSize: MainAxisSize.min,
      children: [
        EnterUp(
          child: Text(
            s.brandTwoLines,
            style: TextStyle(
              fontFamily: AppTheme.serif,
              fontFamilyFallback: AppTheme.serifFallback,
              fontWeight: FontWeight.w800,
              fontSize: titleSize,
              // Arabic letters need more room above and below.
              height: s.isArabic ? 1.3 : 1.0,
              color: AppColors.navy,
            ),
          ),
        ),
        SizedBox(height: mobile ? 16 : 22),
        EnterUp(
          delay: const Duration(milliseconds: 100),
          child: Text(
            s.heroTagline,
            style: AppTheme.heading(mobile ? 21 : 26, height: 1.25),
          ),
        ),
        const SizedBox(height: 14),
        EnterUp(
          delay: const Duration(milliseconds: 200),
          child: Text(
            s.heroBody,
            style: TextStyle(
              fontSize: mobile ? 15 : 16.5,
              height: 1.6,
              fontWeight: FontWeight.w600,
              color: AppColors.navy,
            ),
          ),
        ),
        SizedBox(height: mobile ? 22 : 30),
        EnterUp(
          delay: const Duration(milliseconds: 300),
          child: FilledButton.icon(
            onPressed: () => showComingSoon(context, s.reporting),
            iconAlignment: IconAlignment.end,
            icon: const Icon(Icons.arrow_forward_rounded, size: 20),
            label: Text(s.reportIssue),
            style: FilledButton.styleFrom(
              backgroundColor: AppColors.primary,
              padding: const EdgeInsets.symmetric(horizontal: 26, vertical: 20),
              textStyle: const TextStyle(fontFamily: AppTheme.sans, fontFamilyFallback: AppTheme.sansFallback, fontSize: 16, fontWeight: FontWeight.w600),
              shape: const StadiumBorder(),
              elevation: 4,
              shadowColor: AppColors.primary.withValues(alpha: 0.4),
            ),
          ),
        ),
      ],
    );
  }
}

/// Keeps only the strip under the hero's wavy edge, so the painted waves
/// follow the same curve as the photo.
class _BottomBandClipper extends CustomClipper<Path> {
  const _BottomBandClipper();

  @override
  Path getClip(Size size) {
    final h = size.height, w = size.width;
    const depth = 60.0;
    // Same curve as WaveClipper(depth: 60) on the hero, expressed in this
    // band's coordinates (band bottom == hero bottom).
    return Path()
      ..moveTo(0, h - depth * 0.4)
      ..cubicTo(w * 0.25, h + depth * 0.2, w * 0.45, h - depth * 1.3,
          w * 0.7, h - depth * 0.7)
      ..cubicTo(w * 0.85, h - depth * 0.35, w * 0.95, h - depth, w, h - depth * 1.1)
      ..lineTo(w, h)
      ..lineTo(0, h)
      ..close();
  }

  @override
  bool shouldReclip(covariant CustomClipper<Path> oldClipper) => false;
}
