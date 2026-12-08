import 'package:material_ui/material_ui.dart';

import '../theme/app_theme.dart';
import 'decorations.dart';

class HeroSection extends StatelessWidget {
  const HeroSection({super.key});

  static const _photo = PhotoOrArt(
    asset: 'assets/images/hero.jpg',
    alignment: Alignment(0.2, 0),
    fallback: UnderwaterArt(turtleScale: 0.36, turtleAlign: Alignment(0.62, -0.05)),
  );

  @override
  Widget build(BuildContext context) {
    final mobile = Breakpoints.isMobile(context);
    return mobile ? _mobile(context) : _wide(context);
  }

  Widget _wide(BuildContext context) {
    final desktop = Breakpoints.isDesktop(context);
    return SizedBox(
      height: desktop ? 560 : 500,
      child: Stack(children: [
        Positioned.fill(
          child: ClipPath(
            clipper: const WaveClipper(depth: 60),
            child: LayoutBuilder(builder: (context, c) {
              // The photo takes the right part only, so the whole subject
              // stays visible instead of being cropped to the full width.
              final photoWidth = c.maxWidth * (desktop ? 0.62 : 0.7);
              return Stack(children: [
                const Positioned.fill(child: ColoredBox(color: AppColors.background)),
                Positioned(top: 0, bottom: 0, right: 0, width: photoWidth, child: _photo),
                // Fades the photo's left edge into the page behind the headline.
                Positioned(
                  top: 0,
                  bottom: 0,
                  right: 0,
                  width: photoWidth + 4, // overlap hides the photo's edge seam
                  child: const DecoratedBox(
                    decoration: BoxDecoration(
                      gradient: LinearGradient(
                        colors: [
                          Color(0xFFF5FAFD),
                          Color(0xFFF5FAFD),
                          Color(0x99F5FAFD),
                          Color(0x00F5FAFD),
                        ],
                        stops: [0, 0.01, 0.12, 0.3],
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
              alignment: Alignment.centerLeft,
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

  Widget _mobile(BuildContext context) {
    return Column(children: [
      SizedBox(
        height: 240,
        child: ClipPath(clipper: const WaveClipper(depth: 36), child: _photo),
      ),
      const ContentWidth(
        padding: EdgeInsets.fromLTRB(20, 12, 20, 8),
        child: _HeroText(),
      ),
    ]);
  }
}

class _HeroText extends StatelessWidget {
  const _HeroText();

  @override
  Widget build(BuildContext context) {
    final mobile = Breakpoints.isMobile(context);
    final desktop = Breakpoints.isDesktop(context);
    final titleSize = mobile ? 52.0 : (desktop ? 84.0 : 68.0);
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      mainAxisSize: MainAxisSize.min,
      children: [
        Text(
          'Clean\nAl Dhafra',
          style: TextStyle(
            fontFamily: AppTheme.serif,
            fontSize: titleSize,
            height: 1.0,
            color: AppColors.navy,
          ),
        ),
        SizedBox(height: mobile ? 16 : 22),
        Text(
          'Together for a Cleaner,\nGreener Tomorrow',
          style: TextStyle(
            fontSize: mobile ? 21 : 26,
            height: 1.25,
            fontWeight: FontWeight.w600,
            color: AppColors.navy,
          ),
        ),
        const SizedBox(height: 14),
        Text(
          'Report pollution, protect marine life, and help keep '
          'Al Dhafra’s natural beauty alive.',
          style: TextStyle(fontSize: mobile ? 15 : 16, height: 1.6, color: AppColors.text),
        ),
        SizedBox(height: mobile ? 22 : 30),
        FilledButton.icon(
          onPressed: () => showComingSoon(context, 'Reporting'),
          iconAlignment: IconAlignment.end,
          icon: const Icon(Icons.arrow_forward_rounded, size: 20),
          label: const Text('Report an Issue'),
          style: FilledButton.styleFrom(
            backgroundColor: AppColors.primary,
            padding: const EdgeInsets.symmetric(horizontal: 26, vertical: 20),
            textStyle: const TextStyle(fontFamily: AppTheme.sans, fontSize: 16, fontWeight: FontWeight.w600),
            shape: const StadiumBorder(),
            elevation: 4,
            shadowColor: AppColors.primary.withValues(alpha: 0.4),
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
