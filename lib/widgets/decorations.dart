import 'dart:math' as math;

import 'package:material_ui/material_ui.dart';

import '../theme/app_theme.dart';

/// Clips the bottom of a box into a soft wave.
class WaveClipper extends CustomClipper<Path> {
  const WaveClipper({this.depth = 48});

  final double depth;

  @override
  Path getClip(Size size) {
    final h = size.height, w = size.width;
    return Path()
      ..lineTo(0, h - depth * 0.4)
      ..cubicTo(w * 0.25, h + depth * 0.2, w * 0.45, h - depth * 1.3,
          w * 0.7, h - depth * 0.7)
      ..cubicTo(w * 0.85, h - depth * 0.35, w * 0.95, h - depth, w, h - depth * 1.1)
      ..lineTo(w, 0)
      ..close();
  }

  @override
  bool shouldReclip(covariant WaveClipper old) => old.depth != depth;
}

/// Layered ocean waves, used under the hero and at the page footer.
class WavesPainter extends CustomPainter {
  const WavesPainter({this.colors = const [
    Color(0x553FB8D6),
    Color(0x881C7FC4),
    AppColors.primary,
  ]});

  final List<Color> colors;

  @override
  void paint(Canvas canvas, Size size) {
    final w = size.width, h = size.height;
    for (var i = 0; i < colors.length; i++) {
      final top = h * (0.15 + i * 0.28);
      final amp = h * 0.18;
      final phase = i * 1.3;
      final path = Path()..moveTo(0, top);
      for (double x = 0; x <= w; x += 8) {
        final y = top + math.sin(x / w * 2 * math.pi * 1.2 + phase) * amp;
        path.lineTo(x, y);
      }
      path
        ..lineTo(w, h)
        ..lineTo(0, h)
        ..close();
      canvas.drawPath(path, Paint()..color = colors[i]);
    }
  }

  @override
  bool shouldRepaint(covariant WavesPainter old) => old.colors != colors;
}

/// A simple top-down sea turtle silhouette.
class TurtlePainter extends CustomPainter {
  const TurtlePainter({required this.color, this.shellPattern});

  final Color color;
  final Color? shellPattern;

  @override
  void paint(Canvas canvas, Size size) {
    final s = math.min(size.width, size.height);
    canvas.save();
    canvas.translate(size.width / 2, size.height / 2);
    final paint = Paint()..color = color;

    void flipper(double dx, double dy, double angle, double len) {
      canvas.save();
      canvas.translate(dx * s, dy * s);
      canvas.rotate(angle);
      canvas.drawOval(
          Rect.fromCenter(center: Offset(len * s / 2, 0), width: len * s, height: s * 0.13),
          paint);
      canvas.restore();
    }

    // Front flippers (long) and back flippers (short).
    flipper(0.12, -0.12, -0.75, 0.42);
    flipper(0.12, 0.12, 0.75, 0.42);
    flipper(-0.22, -0.12, -2.4, 0.2);
    flipper(-0.22, 0.12, 2.4, 0.2);
    // Head.
    canvas.drawOval(
        Rect.fromCenter(center: Offset(s * 0.34, 0), width: s * 0.2, height: s * 0.15),
        paint);
    // Shell.
    final shell = Rect.fromCenter(center: Offset.zero, width: s * 0.58, height: s * 0.42);
    canvas.drawOval(shell, paint);
    if (shellPattern != null) {
      final p = Paint()
        ..color = shellPattern!
        ..style = PaintingStyle.stroke
        ..strokeWidth = s * 0.012;
      canvas.drawOval(shell.deflate(s * 0.05), p);
      for (final dx in [-0.12, 0.0, 0.12]) {
        canvas.drawOval(
            Rect.fromCenter(center: Offset(dx * s, 0), width: s * 0.1, height: s * 0.12), p);
      }
    }
    canvas.restore();
  }

  @override
  bool shouldRepaint(covariant TurtlePainter old) => old.color != color;
}

/// Branching coral silhouette.
class CoralPainter extends CustomPainter {
  const CoralPainter({required this.color});

  final Color color;

  @override
  void paint(Canvas canvas, Size size) {
    final paint = Paint()
      ..color = color
      ..style = PaintingStyle.stroke
      ..strokeCap = StrokeCap.round
      ..strokeWidth = size.width * 0.05;

    void branch(Offset from, double angle, double len, int depth) {
      final to = from + Offset(math.cos(angle), math.sin(angle)) * len;
      paint.strokeWidth = size.width * 0.012 * (depth + 1.5);
      canvas.drawLine(from, to, paint);
      if (depth == 0) {
        canvas.drawCircle(to, size.width * 0.025, Paint()..color = color);
        return;
      }
      branch(to, angle - 0.45, len * 0.72, depth - 1);
      branch(to, angle + 0.4, len * 0.7, depth - 1);
    }

    branch(Offset(size.width / 2, size.height), -math.pi / 2, size.height * 0.34, 3);
  }

  @override
  bool shouldRepaint(covariant CoralPainter old) => old.color != color;
}

/// A tiny fish shape.
class FishPainter extends CustomPainter {
  const FishPainter({required this.color});

  final Color color;

  @override
  void paint(Canvas canvas, Size size) {
    final w = size.width, h = size.height;
    final paint = Paint()..color = color;
    canvas.drawOval(Rect.fromLTWH(0, h * 0.15, w * 0.75, h * 0.7), paint);
    canvas.drawPath(
        Path()
          ..moveTo(w * 0.65, h * 0.5)
          ..lineTo(w, 0)
          ..lineTo(w, h)
          ..close(),
        paint);
  }

  @override
  bool shouldRepaint(covariant FishPainter old) => old.color != color;
}

/// Shows a photo from assets, or a drawn ocean scene if the file is missing,
/// so the page always looks finished.
class PhotoOrArt extends StatelessWidget {
  const PhotoOrArt({
    super.key,
    required this.asset,
    required this.fallback,
    this.alignment = Alignment.center,
  });

  final String asset;
  final Widget fallback;
  final Alignment alignment;

  @override
  Widget build(BuildContext context) {
    return Image.asset(
      asset,
      fit: BoxFit.cover,
      alignment: alignment,
      width: double.infinity,
      height: double.infinity,
      errorBuilder: (_, _, _) => fallback,
    );
  }
}

/// Drawn underwater scene with a turtle; used when a wildlife photo is absent.
class UnderwaterArt extends StatelessWidget {
  const UnderwaterArt({super.key, this.turtleScale = 0.55, this.turtleAlign = const Alignment(0.3, -0.1)});

  final double turtleScale;
  final Alignment turtleAlign;

  @override
  Widget build(BuildContext context) {
    return DecoratedBox(
      decoration: const BoxDecoration(
        gradient: LinearGradient(
          begin: Alignment.topCenter,
          end: Alignment.bottomCenter,
          colors: [Color(0xFF7FD3EA), Color(0xFF2AA3C9), Color(0xFF0E6E9E)],
        ),
      ),
      child: LayoutBuilder(builder: (context, c) {
        final t = math.min(c.maxWidth, c.maxHeight * 1.6) * turtleScale;
        return Stack(children: [
          // Light rays.
          Positioned.fill(child: CustomPaint(painter: _RaysPainter())),
          Positioned(
            left: c.maxWidth * 0.05,
            bottom: 0,
            child: SizedBox(
                width: c.maxHeight * 0.35,
                height: c.maxHeight * 0.4,
                child: const CustomPaint(painter: CoralPainter(color: Color(0x66FFFFFF)))),
          ),
          Positioned(
            right: c.maxWidth * 0.08,
            bottom: 0,
            child: SizedBox(
                width: c.maxHeight * 0.28,
                height: c.maxHeight * 0.3,
                child: const CustomPaint(painter: CoralPainter(color: Color(0x55FFFFFF)))),
          ),
          Align(
            alignment: turtleAlign,
            child: Transform.rotate(
              angle: -0.35,
              child: SizedBox(
                width: t,
                height: t,
                child: const CustomPaint(
                  painter: TurtlePainter(
                    color: Color(0xFF2F6F4F),
                    shellPattern: Color(0xFF8BC79F),
                  ),
                ),
              ),
            ),
          ),
        ]);
      }),
    );
  }
}

class _RaysPainter extends CustomPainter {
  @override
  void paint(Canvas canvas, Size size) {
    final paint = Paint()..color = const Color(0x18FFFFFF);
    for (var i = 0; i < 5; i++) {
      final x = size.width * (0.1 + i * 0.2);
      canvas.drawPath(
          Path()
            ..moveTo(x, 0)
            ..lineTo(x + size.width * 0.06, 0)
            ..lineTo(x - size.width * 0.1, size.height)
            ..lineTo(x - size.width * 0.2, size.height)
            ..close(),
          paint);
    }
  }

  @override
  bool shouldRepaint(covariant CustomPainter oldDelegate) => false;
}

/// Drawn beach scene with a bottle; used when the pollution photo is absent.
class BeachArt extends StatelessWidget {
  const BeachArt({super.key});

  @override
  Widget build(BuildContext context) {
    return DecoratedBox(
      decoration: const BoxDecoration(
        gradient: LinearGradient(
          begin: Alignment.topCenter,
          end: Alignment.bottomCenter,
          stops: [0, 0.45, 0.46, 1],
          colors: [Color(0xFFBFE6F5), Color(0xFFE9F6FB), Color(0xFFE8D3AE), Color(0xFFD9B98A)],
        ),
      ),
      child: Center(
        child: Transform.rotate(
          angle: -0.25,
          child: Icon(Icons.local_drink_rounded,
              size: 72, color: Colors.white.withValues(alpha: 0.85)),
        ),
      ),
    );
  }
}
