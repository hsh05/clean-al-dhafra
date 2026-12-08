import 'package:flutter/material.dart';

import '../l10n/strings.dart';
import '../theme/app_theme.dart';
import 'decorations.dart';

/// "Together for a Sustainable Al Dhafra" call-to-action banner.
class SustainabilityBanner extends StatelessWidget {
  const SustainabilityBanner({super.key});

  @override
  Widget build(BuildContext context) {
    final s = S.of(context);
    final mobile = Breakpoints.isMobile(context);
    return ContentWidth(
      child: Container(
        clipBehavior: Clip.antiAlias,
        decoration: BoxDecoration(
          borderRadius: BorderRadius.circular(20),
          gradient: const LinearGradient(
            begin: AlignmentDirectional.centerStart,
            end: AlignmentDirectional.centerEnd,
            colors: [Color(0xFFE6F2FA), Color(0xFFD3EAF7), Color(0xFFBFE0F2)],
          ),
        ),
        child: Stack(children: [
          // Soft sea floor along the bottom.
          const Positioned(
            left: 0,
            right: 0,
            bottom: 0,
            height: 40,
            child: CustomPaint(
              painter: WavesPainter(colors: [Color(0x33FFFFFF), Color(0x553FB8D6)]),
            ),
          ),
          if (!mobile)
            const PositionedDirectional(end: 24, top: 0, bottom: 0, width: 340, child: _ReefArt()),
          Padding(
            padding: EdgeInsetsDirectional.fromSTEB(mobile ? 22 : 36, 28, mobile ? 22 : 380, 32),
            child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
              Text(s.bannerTitle,
                  style: TextStyle(
                      fontSize: mobile ? 20 : 24,
                      fontWeight: FontWeight.w600,
                      color: AppColors.navy)),
              const SizedBox(height: 10),
              Text(
                s.bannerBody,
                style: const TextStyle(fontSize: 15, height: 1.6, color: AppColors.text),
              ),
              const SizedBox(height: 20),
              FilledButton.icon(
                onPressed: () => showComingSoon(context, s.aboutPage),
                iconAlignment: IconAlignment.end,
                icon: const Icon(Icons.arrow_forward_rounded, size: 18),
                label: Text(s.learnMore),
                style: FilledButton.styleFrom(
                  backgroundColor: AppColors.navy,
                  shape: const StadiumBorder(),
                  padding: const EdgeInsets.symmetric(horizontal: 22, vertical: 16),
                  textStyle: const TextStyle(fontFamily: AppTheme.sans, fontFamilyFallback: AppTheme.sansFallback, fontWeight: FontWeight.w600),
                ),
              ),
            ]),
          ),
        ]),
      ),
    );
  }
}

class _ReefArt extends StatelessWidget {
  const _ReefArt();

  @override
  Widget build(BuildContext context) {
    // Mirrored in Arabic so the turtle swims toward the text.
    return Transform.flip(
      flipX: Directionality.of(context) == TextDirection.rtl,
      child: _art(),
    );
  }

  static const ink = Color(0xFF1D5F99);

  Widget _art() {
    return Stack(children: [
      const Positioned(
        left: 10,
        top: 30,
        width: 170,
        height: 120,
        child: CustomPaint(painter: TurtlePainter(color: ink, shellPattern: Color(0xFF6FA8D6))),
      ),
      for (final (x, y, s) in [(200.0, 26.0, 20.0), (230.0, 52.0, 14.0), (180.0, 70.0, 12.0)])
        Positioned(
          left: x,
          top: y,
          width: s * 1.6,
          height: s,
          child: const CustomPaint(painter: FishPainter(color: ink)),
        ),
      const Positioned(right: 0, bottom: 0, width: 110, height: 150,
          child: CustomPaint(painter: CoralPainter(color: ink))),
      const Positioned(right: 120, bottom: 0, width: 60, height: 70,
          child: CustomPaint(painter: CoralPainter(color: Color(0xFF3F86C2)))),
    ]);
  }
}

/// Row of three values, separated by thin dividers.
class ValuesStrip extends StatelessWidget {
  const ValuesStrip({super.key});

  @override
  Widget build(BuildContext context) {
    final s = S.of(context);
    final mobile = Breakpoints.isMobile(context);
    final items = [
      (Icons.eco_rounded, AppColors.leaf, s.valueEnvironment),
      (Icons.pets_rounded, AppColors.navy, s.valueWildlife),
      (Icons.public_rounded, AppColors.primary, s.valueGreener),
    ];
    final tiles = [
      for (final (icon, color, label) in items)
        Row(mainAxisSize: MainAxisSize.min, children: [
          Icon(icon, color: color, size: 34),
          const SizedBox(width: 12),
          Text(label,
              style: const TextStyle(
                  fontSize: 15, fontWeight: FontWeight.w600, color: AppColors.navy)),
        ]),
    ];
    return ContentWidth(
      child: mobile
          ? Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                for (final t in tiles)
                  Padding(padding: const EdgeInsets.symmetric(vertical: 10), child: t),
              ],
            )
          : Row(children: [
              for (var i = 0; i < tiles.length; i++) ...[
                if (i > 0)
                  Container(width: 1, height: 44, color: const Color(0xFFC9D8E5)),
                Expanded(child: Center(child: tiles[i])),
              ],
            ]),
    );
  }
}

/// Layered ocean waves closing the page.
class OceanFooter extends StatelessWidget {
  const OceanFooter({super.key});

  @override
  Widget build(BuildContext context) {
    return Column(children: [
      const SizedBox(height: 90, width: double.infinity, child: CustomPaint(painter: WavesPainter())),
      Container(
        width: double.infinity,
        color: AppColors.primary,
        padding: const EdgeInsets.fromLTRB(20, 4, 20, 24),
        child: Text(
          S.of(context).footer(DateTime.now().year),
          textAlign: TextAlign.center,
          style: TextStyle(color: Colors.white.withValues(alpha: 0.85), fontSize: 13),
        ),
      ),
    ]);
  }
}
