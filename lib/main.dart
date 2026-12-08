import 'package:material_ui/material_ui.dart';

import 'screens/home_page.dart';
import 'theme/app_theme.dart';

void main() {
  runApp(const CleanAlDhafraApp());
}

class CleanAlDhafraApp extends StatelessWidget {
  const CleanAlDhafraApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Clean Al Dhafra',
      debugShowCheckedModeBanner: false,
      theme: AppTheme.light,
      home: const HomePage(),
    );
  }
}
