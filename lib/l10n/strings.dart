import 'package:flutter/material.dart';

/// Languages the app supports. English is used when the system language
/// is anything else.
const supportedLocales = [Locale('en'), Locale('ar')];

/// The language the user picked with the language button, or null to follow
/// the system language (the default on every launch).
final ValueNotifier<Locale?> chosenLocale = ValueNotifier<Locale?>(null);

/// Switches between English and Arabic.
void toggleLanguage(BuildContext context) {
  final isArabic = Localizations.localeOf(context).languageCode == 'ar';
  chosenLocale.value = isArabic ? const Locale('en') : const Locale('ar');
}

/// All user-facing text on the homepage, in English and Arabic.
class S {
  const S._(this.isArabic);

  final bool isArabic;

  static S of(BuildContext context) =>
      S._(Localizations.localeOf(context).languageCode == 'ar');

  String _t(String en, String ar) => isArabic ? ar : en;

  // App and brand.
  String get appTitle => _t('Clean Al Dhafra', 'الظفرة النظيفة');
  String get brandTwoLines => _t('Clean\nAl Dhafra', 'الظفرة\nالنظيفة');

  // Navigation.
  String get navHome => _t('Home', 'الرئيسية');
  String get navReport => _t('Report', 'الإبلاغ');
  String get navWildlife => _t('Wildlife', 'الحياة البرية');
  String get navMap => _t('Map', 'الخريطة');
  String get navAbout => _t('About', 'من نحن');
  List<String> get navItems => [navHome, navReport, navWildlife, navMap, navAbout];
  String get search => _t('Search', 'البحث');
  String get login => _t('Login', 'تسجيل الدخول');
  String get menu => _t('Menu', 'القائمة');

  /// Label of the language button: the language it switches *to*.
  String get otherLanguage => _t('العربية', 'English');
  String get languageTooltip =>
      _t('Switch to Arabic', 'التبديل إلى الإنجليزية');

  // Hero.
  String get heroTagline => _t(
        'Together for a Cleaner,\nGreener Tomorrow',
        'معاً من أجل غدٍ أنظف\nوأكثر اخضراراً',
      );
  String get heroBody => _t(
        'Report pollution, protect marine life, and help keep '
            'Al Dhafra’s natural beauty alive.',
        'أبلغ عن التلوث، واحمِ الحياة البحرية، وساعد في الحفاظ '
            'على جمال الظفرة الطبيعي.',
      );
  String get reportIssue => _t('Report an Issue', 'أبلغ عن مشكلة');
  String get reporting => _t('Reporting', 'الإبلاغ');

  // Feature cards.
  String get pollutionTitle =>
      _t('Pollution Detection & Reporting', 'رصد التلوث والإبلاغ عنه');
  String get pollutionBody => _t(
        'Find and report waste or pollution across Al Dhafra — '
            'beaches, deserts, and public areas.',
        'اكتشف النفايات أو التلوث في أنحاء الظفرة وأبلغ عنها — '
            'على الشواطئ وفي الصحراء والأماكن العامة.',
      );
  String get reportNow => _t('Report Now', 'أبلغ الآن');
  String get wildlifeTitle => _t('Marine Life Watch', 'رصد الحياة البحرية');
  String get wildlifeBody => _t(
        'Spot and report marine wildlife, such as sea turtles, '
            'and help protect our ocean ecosystem.',
        'شاهد الكائنات البحرية مثل السلاحف وأبلغ عنها، '
            'وساعد في حماية نظامنا البيئي البحري.',
      );
  String get shareSighting => _t('Share a Sighting', 'شارك مشاهدة');

  // Banner, values and footer.
  String get bannerTitle =>
      _t('Together for a Sustainable Al Dhafra', 'معاً من أجل ظفرة مستدامة');
  String get bannerBody => _t(
        'Let’s keep our beaches, marine life and natural spaces '
            'clean and healthy for future generations.',
        'لنحافظ على شواطئنا وحياتنا البحرية ومساحاتنا الطبيعية '
            'نظيفة وصحية للأجيال القادمة.',
      );
  String get learnMore => _t('Learn More', 'اعرف المزيد');
  String get aboutPage => _t('About Clean Al Dhafra', 'عن الظفرة النظيفة');
  String get valueEnvironment => _t('Cleaner Environment', 'بيئة أنظف');
  String get valueWildlife => _t('Protected Wildlife', 'حياة برية محمية');
  String get valueGreener => _t('A Greener Al Dhafra', 'ظفرة أكثر اخضراراً');
  String footer(int year) => _t(
        '© $year Clean Al Dhafra · Protecting Al Mirfa’s coast together',
        '© $year الظفرة النظيفة · معاً لحماية ساحل المرفأ',
      );

  // Placeholder message for buttons whose pages do not exist yet.
  String comingSoon(String feature) =>
      _t('$feature is coming soon.', '$feature: قريباً.');
}
