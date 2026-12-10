import 'package:flutter/material.dart';

import '../l10n/strings.dart';
import '../theme/app_theme.dart';
import 'reveal.dart';

/// "Snap, detect, protect": three numbered steps showing how a report
/// travels, laid out like the steps section of the Discover Al Dhafra app.
class HowItWorksSection extends StatelessWidget {
  const HowItWorksSection({super.key});

  @override
  Widget build(BuildContext context) {
    final s = S.of(context);
    final mobile = Breakpoints.isMobile(context);
    final steps = [
      _Step(number: 1, icon: Icons.photo_camera_outlined, title: s.step1Title, body: s.step1Body),
      _Step(number: 2, icon: Icons.auto_awesome_outlined, title: s.step2Title, body: s.step2Body),
      _Step(number: 3, icon: Icons.groups_outlined, title: s.step3Title, body: s.step3Body),
    ];

    return ContentWidth(
      child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
        Text(s.stepsTitle, style: AppTheme.heading(mobile ? 26 : 32, weight: FontWeight.w800)),
        const SizedBox(height: 8),
        Text(s.stepsSubtitle, style: const TextStyle(fontSize: 16, height: 1.5, color: AppColors.muted)),
        SizedBox(height: mobile ? 20 : 28),
        LayoutBuilder(builder: (context, c) {
          if (c.maxWidth < 760) {
            return Column(children: [
              for (var i = 0; i < steps.length; i++) ...[
                if (i > 0) const SizedBox(height: 16),
                Reveal(index: i, child: steps[i]),
              ],
            ]);
          }
          return IntrinsicHeight(
            child: Row(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
              for (var i = 0; i < steps.length; i++) ...[
                if (i > 0) const SizedBox(width: 20),
                Expanded(child: Reveal(index: i, child: steps[i])),
              ],
            ]),
          );
        }),
      ]),
    );
  }
}

class _Step extends StatelessWidget {
  const _Step({required this.number, required this.icon, required this.title, required this.body});

  final int number;
  final IconData icon;
  final String title;
  final String body;

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.all(22),
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.circular(18),
        border: Border.all(color: const Color(0xFFE3ECF3)),
        boxShadow: [
          BoxShadow(
            color: AppColors.navy.withValues(alpha: 0.05),
            blurRadius: 18,
            offset: const Offset(0, 6),
          ),
        ],
      ),
      child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
        Row(children: [
          Container(
            width: 34,
            height: 34,
            alignment: Alignment.center,
            decoration: const BoxDecoration(color: AppColors.navy, shape: BoxShape.circle),
            child: Text('$number',
                style: const TextStyle(color: Colors.white, fontWeight: FontWeight.w700, fontSize: 15)),
          ),
          const Spacer(),
          Icon(icon, color: AppColors.ocean, size: 26),
        ]),
        const SizedBox(height: 16),
        Text(title, style: AppTheme.heading(22)),
        const SizedBox(height: 6),
        Text(body, style: const TextStyle(fontSize: 15, height: 1.55, color: AppColors.muted)),
      ]),
    );
  }
}
