import 'package:flutter/material.dart';

import '../l10n/strings.dart';
import '../theme/app_theme.dart';
import 'decorations.dart';
import 'reveal.dart';

List<FeatureCard> _cards(S s) => [
      FeatureCard(
        image: const PhotoOrArt(
          asset: 'assets/images/pollution.jpg',
          alignment: Alignment(0, 0.55),
          fallback: BeachArt(),
        ),
        icon: Icons.delete_outline_rounded,
        accent: AppColors.leaf,
        title: s.pollutionTitle,
        body: s.pollutionBody,
        action: s.reportNow,
      ),
      FeatureCard(
        image: const PhotoOrArt(
          asset: 'assets/images/wildlife.jpg',
          fallback: UnderwaterArt(turtleScale: 0.7, turtleAlign: Alignment(0.2, -0.1)),
        ),
        icon: Icons.water_rounded,
        accent: AppColors.ocean,
        title: s.wildlifeTitle,
        body: s.wildlifeBody,
        action: s.shareSighting,
      ),
    ];

class FeatureCardsSection extends StatelessWidget {
  const FeatureCardsSection({super.key});

  @override
  Widget build(BuildContext context) {
    final cards = _cards(S.of(context));
    return ContentWidth(
      child: LayoutBuilder(builder: (context, c) {
        if (c.maxWidth < 640) {
          return Column(children: [
            Reveal(child: cards[0]),
            const SizedBox(height: 24),
            Reveal(index: 1, child: cards[1]),
          ]);
        }
        return IntrinsicHeight(
          child: Row(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
            Expanded(child: Reveal(child: cards[0])),
            const SizedBox(width: 28),
            Expanded(child: Reveal(index: 1, child: cards[1])),
          ]),
        );
      }),
    );
  }
}

class FeatureCard extends StatefulWidget {
  const FeatureCard({
    super.key,
    required this.image,
    required this.icon,
    required this.accent,
    required this.title,
    required this.body,
    required this.action,
  });

  final Widget image;
  final IconData icon;
  final Color accent;
  final String title;
  final String body;
  final String action;

  @override
  State<FeatureCard> createState() => _FeatureCardState();
}

class _FeatureCardState extends State<FeatureCard> {
  bool _hover = false;

  @override
  Widget build(BuildContext context) {
    const imageHeight = 190.0;
    const badge = 50.0;
    return MouseRegion(
      onEnter: (_) => setState(() => _hover = true),
      onExit: (_) => setState(() => _hover = false),
      child: AnimatedContainer(
        duration: const Duration(milliseconds: 200),
        transform: Matrix4.translationValues(0, _hover ? -4 : 0, 0),
        decoration: BoxDecoration(
          color: AppColors.card,
          borderRadius: BorderRadius.circular(18),
          boxShadow: [
            BoxShadow(
              color: AppColors.navy.withValues(alpha: _hover ? 0.14 : 0.08),
              blurRadius: _hover ? 30 : 22,
              offset: const Offset(0, 10),
            ),
          ],
        ),
        clipBehavior: Clip.antiAlias,
        child: Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
          SizedBox(
            height: imageHeight + badge / 2,
            child: Stack(children: [
              SizedBox(
                height: imageHeight,
                width: double.infinity,
                child: ClipPath(clipper: const WaveClipper(depth: 22), child: widget.image),
              ),
              PositionedDirectional(
                start: 18,
                bottom: 0,
                child: Container(
                  width: badge,
                  height: badge,
                  decoration: BoxDecoration(
                    color: widget.accent,
                    shape: BoxShape.circle,
                    border: Border.all(color: Colors.white, width: 4),
                  ),
                  child: Icon(widget.icon, color: Colors.white, size: 24),
                ),
              ),
            ]),
          ),
          Padding(
            padding: const EdgeInsetsDirectional.fromSTEB(22, 14, 22, 22),
            child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
              Text(widget.title, style: AppTheme.heading(22)),
              const SizedBox(height: 8),
              Text(widget.body,
                  style: const TextStyle(fontSize: 14.5, height: 1.6, color: AppColors.text)),
              const SizedBox(height: 18),
              OutlinedButton.icon(
                onPressed: () => showComingSoon(context, widget.action),
                iconAlignment: IconAlignment.end,
                icon: const Icon(Icons.arrow_forward_rounded, size: 18),
                label: Text(widget.action),
                style: OutlinedButton.styleFrom(
                  foregroundColor: widget.accent == AppColors.leaf
                      ? AppColors.leaf
                      : AppColors.primary,
                  side: BorderSide(
                      color: widget.accent == AppColors.leaf
                          ? AppColors.leaf
                          : AppColors.primary,
                      width: 1.5),
                  shape: const StadiumBorder(),
                  padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 14),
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
