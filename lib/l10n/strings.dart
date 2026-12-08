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
  /// (Same filled pill as the Discover Al Dhafra app.)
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

  // How it works.
  String get stepsTitle => _t(
        'Snap, detect, protect: a photo becomes a report',
        'التقط، اكتشف، احمِ: صورة تتحول إلى بلاغ',
      );
  String get stepsSubtitle => _t(
        'How a report reaches the right team in under a minute.',
        'كيف يصل البلاغ إلى الفريق المختص في أقل من دقيقة.',
      );
  String get step1Title => _t('Snap', 'التقط');
  String get step1Body => _t(
        'Take a photo of litter, pollution or a stranded sea animal.',
        'صوّر النفايات أو التلوث أو حيواناً بحرياً عالقاً.',
      );
  String get step2Title => _t('Detect', 'اكتشف');
  String get step2Body => _t(
        'AI identifies the issue, rates how serious it is and pins it on the map.',
        'يتعرّف الذكاء الاصطناعي على المشكلة ويقدّر خطورتها ويضعها على الخريطة.',
      );
  String get step3Title => _t('Respond', 'استجب');
  String get step3Body => _t(
        'The right team (waste, wildlife rescue or the authority) gets it, '
            'and you can follow its progress.',
        'يصل البلاغ إلى الفريق المختص (النفايات أو إنقاذ الحياة البحرية أو الجهة '
            'المعنية) وتتابع تقدّمه.',
      );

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
  String get valueEnvironmentBody =>
      _t('Less plastic on our beaches and seas', 'بلاستيك أقل على شواطئنا وفي بحارنا');
  String get valueWildlife => _t('Protected Wildlife', 'حياة برية محمية');
  String get valueWildlifeBody =>
      _t('Faster help for turtles, dugongs and birds', 'مساعدة أسرع للسلاحف وأبقار البحر والطيور');
  String get valueCommunity => _t('Community Action', 'عمل مجتمعي');
  String get valueCommunityBody =>
      _t('Clean-ups and volunteers across Al Mirfa', 'حملات تنظيف ومتطوعون في أنحاء المرفأ');
  String get valueGreener => _t('A Greener Al Dhafra', 'ظفرة أكثر اخضراراً');
  String get valueGreenerBody =>
      _t('Healthy mangroves and coastlines for the future', 'أشجار قرم وسواحل صحية للمستقبل');
  String get teamCredit => _t(
        'Built by Team Beyond Binary for Tatweer Hackathon',
        'من تطوير فريق Beyond Binary لهاكاثون تطوير',
      );

  // Placeholder message for buttons whose pages do not exist yet.
  String comingSoon(String feature) =>
      _t('$feature is coming soon.', '$feature: قريباً.');
}
