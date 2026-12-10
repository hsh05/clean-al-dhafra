import 'package:flutter/material.dart';

import '../theme/app_theme.dart';
import '../widgets/community_sections.dart';
import '../widgets/feature_cards.dart';
import '../widgets/hero_section.dart';
import '../widgets/how_it_works.dart';
import '../widgets/nav_bar.dart';
import '../widgets/smooth_scroll.dart';

class HomePage extends StatelessWidget {
  const HomePage({super.key});

  @override
  Widget build(BuildContext context) {
    final mobile = Breakpoints.isMobile(context);
    final gap = SizedBox(height: mobile ? 36 : 56);
    return Scaffold(
      bottomNavigationBar: Breakpoints.navCollapsed(context) ? const BottomTabBar() : null,
      body: Column(children: [
        const NavBar(),
        Expanded(
          child: SmoothScrollView(
            child: DecoratedBox(
              decoration: const BoxDecoration(
                gradient: LinearGradient(
                  begin: Alignment.topCenter,
                  end: Alignment.bottomCenter,
                  colors: [AppColors.background, AppColors.sky],
                ),
              ),
              child: Column(children: [
                const HeroSection(),
                SizedBox(height: mobile ? 28 : 40),
                const FeatureCardsSection(),
                gap,
                const HowItWorksSection(),
                gap,
                const SustainabilityBanner(),
                gap,
                const ValuesStrip(),
                SizedBox(height: mobile ? 24 : 32),
                const OceanFooter(),
              ]),
            ),
          ),
        ),
      ]),
    );
  }
}
