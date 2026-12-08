import 'dart:math' as math;

import 'package:flutter/material.dart';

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
    this.mirrorInRtl = false,
  });

  final String asset;
  final Widget fallback;
  final AlignmentGeometry alignment;

  /// Flip the photo horizontally when the page is right-to-left (Arabic).
  final bool mirrorInRtl;

  @override
  Widget build(BuildContext context) {
    return Image.asset(
      asset,
      fit: BoxFit.cover,
      alignment: alignment,
      matchTextDirection: mirrorInRtl,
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

/// Drawn beach scene with a washed-up plastic bottle; used when the
/// pollution photo is absent.
class BeachArt extends StatelessWidget {
  const BeachArt({super.key});

  @override
  Widget build(BuildContext context) {
    return const CustomPaint(painter: _BeachPainter(), size: Size.infinite);
  }
}

class _BeachPainter extends CustomPainter {
  const _BeachPainter();

  @override
  void paint(Canvas canvas, Size size) {
    final w = size.width, h = size.height;
    final rect = Offset.zero & size;

    // Sky.
    canvas.drawRect(
        rect,
        Paint()
          ..shader = const LinearGradient(
            begin: Alignment.topCenter,
            end: Alignment.bottomCenter,
            colors: [Color(0xFFCDEBF7), Color(0xFFF1F9FC)],
          ).createShader(rect));

    // Sea band with a foam line.
    final seaTop = h * 0.30, shore = h * 0.50;
    final sea = Path()
      ..moveTo(0, seaTop)
      ..lineTo(w, seaTop)
      ..lineTo(w, shore - h * 0.04)
      ..quadraticBezierTo(w * 0.7, shore + h * 0.03, w * 0.4, shore - h * 0.01)
      ..quadraticBezierTo(w * 0.15, shore - h * 0.04, 0, shore)
      ..close();
    canvas.drawPath(
        sea,
        Paint()
          ..shader = const LinearGradient(
            begin: Alignment.topCenter,
            end: Alignment.bottomCenter,
            colors: [Color(0xFF2E9FC8), Color(0xFF7FD0E6)],
          ).createShader(Rect.fromLTRB(0, seaTop, w, shore)));

    // Sand.
    final sand = Path()
      ..moveTo(0, shore)
      ..quadraticBezierTo(w * 0.15, shore - h * 0.04, w * 0.4, shore - h * 0.01)
      ..quadraticBezierTo(w * 0.7, shore + h * 0.03, w, shore - h * 0.04)
      ..lineTo(w, h)
      ..lineTo(0, h)
      ..close();
    canvas.drawPath(
        sand,
        Paint()
          ..shader = const LinearGradient(
            begin: Alignment.topCenter,
            end: Alignment.bottomCenter,
            colors: [Color(0xFFF0DFC0), Color(0xFFD8B583)],
          ).createShader(Rect.fromLTRB(0, shore, w, h)));
    canvas.drawPath(
        sand,
        Paint()
          ..color = Colors.white.withValues(alpha: 0.7)
          ..style = PaintingStyle.stroke
          ..strokeWidth = 3);

    // Sand speckles (fixed pattern so it does not flicker on rebuild).
    final speck = Paint()..color = const Color(0x339C7A4A);
    for (var i = 0; i < 70; i++) {
      final x = (i * 97.3) % w;
      final y = shore + h * 0.06 + ((i * 53.7) % (h * 0.44));
      canvas.drawCircle(Offset(x, y), 1.2 + (i % 3) * 0.5, speck);
    }

    // Plastic bottle lying on the sand.
    final s = math.min(w * 0.42, h * 0.75);
    canvas.save();
    canvas.translate(w * 0.5, h * 0.7);
    canvas.rotate(-0.22);
    // Shadow.
    canvas.drawOval(
        Rect.fromCenter(center: Offset(0, s * 0.16), width: s * 1.05, height: s * 0.12),
        Paint()
          ..color = const Color(0x40654A25)
          ..maskFilter = const MaskFilter.blur(BlurStyle.normal, 6));
    final body = RRect.fromRectAndRadius(
        Rect.fromCenter(center: Offset(-s * 0.08, 0), width: s * 0.72, height: s * 0.26),
        Radius.circular(s * 0.1));
    final neck = Path()
      ..moveTo(s * 0.27, -s * 0.13)
      ..quadraticBezierTo(s * 0.38, -s * 0.06, s * 0.4, -s * 0.05)
      ..lineTo(s * 0.4, s * 0.05)
      ..quadraticBezierTo(s * 0.38, s * 0.06, s * 0.27, s * 0.13)
      ..close();
    final plastic = Paint()..color = const Color(0xCCE6F4FA);
    canvas.drawRRect(body, plastic);
    canvas.drawPath(neck, plastic);
    final outline = Paint()
      ..color = const Color(0x99A9CBDA)
      ..style = PaintingStyle.stroke
      ..strokeWidth = 1.5;
    canvas.drawRRect(body, outline);
    // Ridges.
    for (final dx in [-0.3, -0.2, 0.12]) {
      canvas.drawLine(Offset(s * dx, -s * 0.12), Offset(s * dx, s * 0.12), outline);
    }
    // Label band.
    canvas.drawRect(
        Rect.fromLTWH(-s * 0.14, -s * 0.13, s * 0.22, s * 0.26), Paint()..color = const Color(0xCC3F9BD1));
    // Cap.
    canvas.drawRRect(
        RRect.fromRectAndRadius(
            Rect.fromLTWH(s * 0.4, -s * 0.06, s * 0.08, s * 0.12), Radius.circular(s * 0.02)),
        Paint()..color = const Color(0xFF1C7FC4));
    // Highlight.
    canvas.drawLine(Offset(-s * 0.38, -s * 0.07), Offset(s * 0.2, -s * 0.07),
        Paint()
          ..color = Colors.white.withValues(alpha: 0.9)
          ..strokeWidth = 3
          ..strokeCap = StrokeCap.round);
    canvas.restore();

    // A few scattered bits of debris.
    final debris = [
      (0.16, 0.78, const Color(0xFFE76F51)),
      (0.84, 0.66, const Color(0xFF4CB87A)),
      (0.78, 0.9, const Color(0xFFF4A261)),
    ];
    for (final (dx, dy, c) in debris) {
      canvas.save();
      canvas.translate(w * dx, h * dy);
      canvas.rotate(dx * 3);
      canvas.drawRRect(
          RRect.fromRectAndRadius(
              Rect.fromCenter(center: Offset.zero, width: s * 0.12, height: s * 0.05),
              const Radius.circular(2)),
          Paint()..color = c.withValues(alpha: 0.85));
      canvas.restore();
    }
  }

  @override
  bool shouldRepaint(covariant CustomPainter oldDelegate) => false;
}
