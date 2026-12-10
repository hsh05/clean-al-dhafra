import 'package:flutter/material.dart';

import '../l10n/strings.dart';
import '../theme/app_theme.dart';
import 'decorations.dart';
import 'reveal.dart';

/// "Together for a Sustainable Al Dhafra" call-to-action banner.
class SustainabilityBanner extends StatelessWidget {
  const SustainabilityBanner({super.key});

  @override
  Widget build(BuildContext context) {
    final s = S.of(context);
    final mobile = Breakpoints.isMobile(context);
    return ContentWidth(
      child: Reveal(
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
                Text(s.bannerTitle, style: AppTheme.heading(mobile ? 24 : 28, weight: FontWeight.w800)),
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
                // On phones the illustration sits under the text, as in the
                // Discover app's community banner.
                if (mobile) const SizedBox(height: 170, width: 340, child: _ReefArt()),
              ]),
            ),
          ]),
        ),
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

/// Four values with a one-line description each: a 2×2 grid with thin
/// dividers on phones, one row on wider screens (like the Discover app).
class ValuesStrip extends StatelessWidget {
  const ValuesStrip({super.key});

  @override
  Widget build(BuildContext context) {
    final s = S.of(context);
    final items = [
      (Icons.eco_outlined, s.valueEnvironment, s.valueEnvironmentBody),
      (Icons.pets_outlined, s.valueWildlife, s.valueWildlifeBody),
      (Icons.groups_outlined, s.valueCommunity, s.valueCommunityBody),
      (Icons.public_outlined, s.valueGreener, s.valueGreenerBody),
    ];
    final tiles = [
      for (final (i, (icon, title, body)) in items.indexed)
        Reveal(
          index: i,
          child: Padding(
            padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 14),
            child: Column(children: [
              Icon(icon, color: AppColors.primary, size: 32),
              const SizedBox(height: 10),
              Text(title,
                  textAlign: TextAlign.center,
                  style: const TextStyle(fontSize: 16, fontWeight: FontWeight.w700, color: AppColors.navy)),
              const SizedBox(height: 4),
              Text(body,
                  textAlign: TextAlign.center,
                  style: const TextStyle(fontSize: 14, height: 1.45, color: AppColors.muted)),
            ]),
          ),
        ),
    ];
    const divider = VerticalDivider(width: 1, thickness: 1, color: Color(0xFFD5E2EC));

    Widget row(List<Widget> cells) => IntrinsicHeight(
          child: Row(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
            for (var i = 0; i < cells.length; i++) ...[
              if (i > 0) divider,
              Expanded(child: cells[i]),
            ],
          ]),
        );

    return ContentWidth(
      child: LayoutBuilder(builder: (context, c) {
        if (c.maxWidth < 760) {
          return Column(children: [
            row(tiles.sublist(0, 2)),
            const SizedBox(height: 8),
            row(tiles.sublist(2)),
          ]);
        }
        return row(tiles);
      }),
    );
  }
}

/// Layered ocean waves closing the page, with the team credit (same line
/// as the Discover Al Dhafra app).
class OceanFooter extends StatelessWidget {
  const OceanFooter({super.key});

  @override
  Widget build(BuildContext context) {
    return Column(children: [
      const SizedBox(height: 90, width: double.infinity, child: CustomPaint(painter: WavesPainter())),
      Container(
        width: double.infinity,
        color: AppColors.primary,
        padding: const EdgeInsets.only(top: 6, bottom: 28),
        child: ContentWidth(
          child: SizedBox(
            width: double.infinity,
            child: Text(
            S.of(context).teamCredit,
            textAlign: TextAlign.start,
              style: TextStyle(color: Colors.white.withValues(alpha: 0.9), fontSize: 14),
            ),
          ),
        ),
      ),
    ]);
  }
}
