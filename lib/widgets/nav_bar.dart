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
/// language it switches to, written in that language. Same filled pill as
/// the Discover Al Dhafra app.
class LanguageButton extends StatelessWidget {
  const LanguageButton({super.key});

  @override
  Widget build(BuildContext context) {
    final s = S.of(context);
    return Tooltip(
      message: s.languageTooltip,
      child: FilledButton(
        onPressed: () => toggleLanguage(context),
        style: FilledButton.styleFrom(
          backgroundColor: AppColors.navy,
          foregroundColor: Colors.white,
          shape: const StadiumBorder(),
          padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 14),
          textStyle: const TextStyle(
            fontFamily: AppTheme.sans,
            fontFamilyFallback: AppTheme.sansFallback,
            fontWeight: FontWeight.w700,
            fontSize: 15,
          ),
        ),
        child: Text(s.otherLanguage),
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
            if (!collapsed) ...[
              IconButton(
                tooltip: s.search,
                onPressed: () => showComingSoon(context, s.search),
                icon: const Icon(Icons.search, color: AppColors.navy),
              ),
              const SizedBox(width: 6),
            ],
            const LanguageButton(),
            if (!collapsed) ...[
              const SizedBox(width: 8),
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
              ),
            ],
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

/// App-style bottom tab bar for phones and small tablets, like the
/// Discover Al Dhafra app. Only Home exists so far; the other tabs show the
/// "coming soon" message.
class BottomTabBar extends StatelessWidget {
  const BottomTabBar({super.key});

  static const _icons = [
    (Icons.home_outlined, Icons.home_rounded),
    (Icons.report_outlined, Icons.report_rounded),
    (Icons.pets_outlined, Icons.pets_rounded),
    (Icons.map_outlined, Icons.map_rounded),
    (Icons.info_outline_rounded, Icons.info_rounded),
  ];

  @override
  Widget build(BuildContext context) {
    final s = S.of(context);
    final labels = s.navItems;
    return Container(
      decoration: const BoxDecoration(
        color: Colors.white,
        border: Border(top: BorderSide(color: Color(0xFFE3ECF3))),
      ),
      child: SafeArea(
        top: false,
        child: SizedBox(
          height: 64,
          child: Row(children: [
            for (var i = 0; i < labels.length; i++)
              Expanded(
                child: InkWell(
                  onTap: i == 0 ? null : () => showComingSoon(context, labels[i]),
                  child: Column(mainAxisAlignment: MainAxisAlignment.center, children: [
                    Icon(i == 0 ? _icons[i].$2 : _icons[i].$1,
                        size: 24, color: i == 0 ? AppColors.navy : AppColors.muted),
                    const SizedBox(height: 4),
                    Text(
                      labels[i],
                      maxLines: 1,
                      overflow: TextOverflow.ellipsis,
                      style: TextStyle(
                        fontSize: 12,
                        fontWeight: i == 0 ? FontWeight.w700 : FontWeight.w500,
                        color: i == 0 ? AppColors.navy : AppColors.muted,
                      ),
                    ),
                  ]),
                ),
              ),
          ]),
        ),
      ),
    );
  }
}
