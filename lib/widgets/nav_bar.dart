import 'package:material_ui/material_ui.dart';

import '../theme/app_theme.dart';

const navItems = ['Home', 'Report', 'Wildlife', 'Map', 'About'];

/// Leaf over ocean waves, plus the two-line wordmark.
class BrandLogo extends StatelessWidget {
  const BrandLogo({super.key, this.compact = false});

  final bool compact;

  @override
  Widget build(BuildContext context) {
    final size = compact ? 40.0 : 52.0;
    return Semantics(
      label: 'Clean Al Dhafra',
      child: Row(mainAxisSize: MainAxisSize.min, children: [
        SizedBox(
          width: size,
          height: size,
          child: Stack(alignment: Alignment.center, children: [
            Positioned(
              top: 0,
              child: Icon(Icons.eco, size: size * 0.62, color: AppColors.leaf),
            ),
            Positioned(
              bottom: size * 0.02,
              child: Icon(Icons.waves, size: size * 0.58, color: AppColors.ocean),
            ),
          ]),
        ),
        const SizedBox(width: 8),
        Text(
          'Clean\nAl Dhafra',
          style: TextStyle(
            fontSize: compact ? 17 : 21,
            height: 1.05,
            fontWeight: FontWeight.w700,
            color: AppColors.navy,
          ),
        ),
      ]),
    );
  }
}

class NavBar extends StatelessWidget {
  const NavBar({super.key});

  @override
  Widget build(BuildContext context) {
    final mobile = Breakpoints.isMobile(context);
    return Material(
      color: Colors.white.withValues(alpha: 0.96),
      elevation: 0,
      child: ContentWidth(
        child: SizedBox(
          height: mobile ? 68 : 84,
          child: Row(children: [
            BrandLogo(compact: mobile),
            const Spacer(),
            if (!mobile) ...[
              for (var i = 0; i < navItems.length; i++)
                _NavLink(label: navItems[i], icon: i == 0 ? Icons.home_rounded : null, active: i == 0),
              const SizedBox(width: 16),
            ],
            IconButton(
              tooltip: 'Search',
              onPressed: () => showComingSoon(context, 'Search'),
              icon: const Icon(Icons.search, color: AppColors.navy),
            ),
            const SizedBox(width: 8),
            if (!mobile)
              FilledButton(
                onPressed: () => showComingSoon(context, 'Login'),
                style: FilledButton.styleFrom(
                  backgroundColor: AppColors.primary,
                  padding: const EdgeInsets.symmetric(horizontal: 26, vertical: 16),
                  textStyle: const TextStyle(fontFamily: AppTheme.sans, fontWeight: FontWeight.w600),
                ),
                child: const Text('Login'),
              )
            else
              IconButton(
                tooltip: 'Menu',
                onPressed: () => Scaffold.of(context).openEndDrawer(),
                icon: const Icon(Icons.menu_rounded, color: AppColors.navy),
              ),
          ]),
        ),
      ),
    );
  }
}

class _NavLink extends StatelessWidget {
  const _NavLink({required this.label, this.icon, this.active = false});

  final String label;
  final IconData? icon;
  final bool active;

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.symmetric(horizontal: 4),
      child: TextButton(
        onPressed: active ? () {} : () => showComingSoon(context, label),
        style: TextButton.styleFrom(
          foregroundColor: AppColors.navy,
          padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 14),
        ),
        child: Column(mainAxisSize: MainAxisSize.min, children: [
          Row(mainAxisSize: MainAxisSize.min, children: [
            if (icon != null) ...[Icon(icon, size: 20), const SizedBox(width: 6)],
            Text(label, style: const TextStyle(fontSize: 15, fontWeight: FontWeight.w500)),
          ]),
          const SizedBox(height: 6),
          Container(
            height: 2.5,
            width: icon != null ? 74 : 0,
            decoration: BoxDecoration(
              color: active ? AppColors.primary : Colors.transparent,
              borderRadius: BorderRadius.circular(2),
            ),
          ),
        ]),
      ),
    );
  }
}

/// Slide-out menu for phones.
class MobileMenu extends StatelessWidget {
  const MobileMenu({super.key});

  @override
  Widget build(BuildContext context) {
    void tap(String label) {
      Navigator.of(context).pop();
      if (label != 'Home') showComingSoon(context, label);
    }

    return Drawer(
      child: SafeArea(
        child: ListView(padding: const EdgeInsets.all(20), children: [
          const BrandLogo(),
          const SizedBox(height: 24),
          for (final item in navItems)
            ListTile(
              title: Text(item,
                  style: TextStyle(
                      fontWeight: item == 'Home' ? FontWeight.w700 : FontWeight.w500,
                      color: AppColors.navy)),
              selected: item == 'Home',
              onTap: () => tap(item),
            ),
          const SizedBox(height: 16),
          FilledButton(
            onPressed: () => tap('Login'),
            style: FilledButton.styleFrom(
              backgroundColor: AppColors.primary,
              padding: const EdgeInsets.symmetric(vertical: 16),
            ),
            child: const Text('Login'),
          ),
        ]),
      ),
    );
  }
}
