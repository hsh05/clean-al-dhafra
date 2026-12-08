import 'package:flutter/material.dart';

import '../l10n/strings.dart';
import '../theme/app_theme.dart';

/// Leaf over ocean waves, plus the two-line wordmark.
class BrandLogo extends StatelessWidget {
  const BrandLogo({super.key, this.compact = false});

  final bool compact;

  @override
  Widget build(BuildContext context) {
    final s = S.of(context);
    final size = compact ? 40.0 : 52.0;
    return Semantics(
      label: s.appTitle,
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
          s.brandTwoLines,
          style: TextStyle(
            fontSize: compact ? 17 : 21,
            height: s.isArabic ? 1.2 : 1.05,
            fontWeight: FontWeight.w700,
            color: AppColors.navy,
          ),
        ),
      ]),
    );
  }
}

/// Switches the whole app between English and Arabic. The label names the
/// language it switches to, written in that language.
class LanguageButton extends StatelessWidget {
  const LanguageButton({super.key, this.compact = false});

  final bool compact;

  @override
  Widget build(BuildContext context) {
    final s = S.of(context);
    return Tooltip(
      message: s.languageTooltip,
      child: OutlinedButton.icon(
        onPressed: () => toggleLanguage(context),
        icon: const Icon(Icons.translate_rounded, size: 18),
        label: Text(compact ? (s.isArabic ? 'EN' : 'ع') : s.otherLanguage),
        style: OutlinedButton.styleFrom(
          foregroundColor: AppColors.navy,
          side: const BorderSide(color: Color(0xFFC9D8E5), width: 1.2),
          shape: const StadiumBorder(),
          padding: EdgeInsets.symmetric(horizontal: compact ? 12 : 18, vertical: 14),
          textStyle: const TextStyle(
            fontFamily: AppTheme.sans,
            fontFamilyFallback: AppTheme.sansFallback,
            fontWeight: FontWeight.w600,
            fontSize: 15,
          ),
        ),
      ),
    );
  }
}

class NavBar extends StatelessWidget {
  const NavBar({super.key});

  @override
  Widget build(BuildContext context) {
    final s = S.of(context);
    final mobile = Breakpoints.isMobile(context);
    final collapsed = Breakpoints.navCollapsed(context);
    final items = s.navItems;
    return Material(
      color: Colors.white.withValues(alpha: 0.96),
      elevation: 0,
      child: ContentWidth(
        child: SizedBox(
          height: mobile ? 68 : 84,
          child: Row(children: [
            BrandLogo(compact: mobile),
            const Spacer(),
            if (!collapsed) ...[
              for (var i = 0; i < items.length; i++)
                _NavLink(label: items[i], icon: i == 0 ? Icons.home_rounded : null, active: i == 0),
              const SizedBox(width: 12),
            ],
            IconButton(
              tooltip: s.search,
              onPressed: () => showComingSoon(context, s.search),
              icon: const Icon(Icons.search, color: AppColors.navy),
            ),
            const SizedBox(width: 6),
            LanguageButton(compact: mobile),
            const SizedBox(width: 8),
            if (!collapsed)
              FilledButton(
                onPressed: () => showComingSoon(context, s.login),
                style: FilledButton.styleFrom(
                  backgroundColor: AppColors.primary,
                  padding: const EdgeInsets.symmetric(horizontal: 26, vertical: 16),
                  textStyle: const TextStyle(
                    fontFamily: AppTheme.sans,
                    fontFamilyFallback: AppTheme.sansFallback,
                    fontWeight: FontWeight.w600,
                  ),
                ),
                child: Text(s.login),
              )
            else
              IconButton(
                tooltip: s.menu,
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
      padding: const EdgeInsets.symmetric(horizontal: 2),
      child: TextButton(
        onPressed: active ? () {} : () => showComingSoon(context, label),
        style: TextButton.styleFrom(
          foregroundColor: AppColors.navy,
          padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 14),
        ),
        // IntrinsicWidth makes the underline exactly as wide as the label,
        // whatever the language.
        child: IntrinsicWidth(
          child: Column(
            mainAxisSize: MainAxisSize.min,
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              Row(mainAxisSize: MainAxisSize.min, children: [
                if (icon != null) ...[Icon(icon, size: 20), const SizedBox(width: 6)],
                Text(label, style: const TextStyle(fontSize: 15, fontWeight: FontWeight.w500)),
              ]),
              const SizedBox(height: 6),
              Container(
                height: 2.5,
                decoration: BoxDecoration(
                  color: active ? AppColors.primary : Colors.transparent,
                  borderRadius: BorderRadius.circular(2),
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}

/// Slide-out menu for phones.
class MobileMenu extends StatelessWidget {
  const MobileMenu({super.key});

  @override
  Widget build(BuildContext context) {
    final s = S.of(context);
    void tap(String label) {
      Navigator.of(context).pop();
      if (label != s.navHome) showComingSoon(context, label);
    }

    return Drawer(
      child: SafeArea(
        child: ListView(padding: const EdgeInsets.all(20), children: [
          const BrandLogo(),
          const SizedBox(height: 24),
          for (final item in s.navItems)
            ListTile(
              title: Text(item,
                  style: TextStyle(
                      fontWeight: item == s.navHome ? FontWeight.w700 : FontWeight.w500,
                      color: AppColors.navy)),
              selected: item == s.navHome,
              onTap: () => tap(item),
            ),
          const SizedBox(height: 16),
          FilledButton(
            onPressed: () => tap(s.login),
            style: FilledButton.styleFrom(
              backgroundColor: AppColors.primary,
              padding: const EdgeInsets.symmetric(vertical: 16),
            ),
            child: Text(s.login),
          ),
          const SizedBox(height: 12),
          const Align(alignment: AlignmentDirectional.centerStart, child: LanguageButton()),
        ]),
      ),
    );
  }
}
