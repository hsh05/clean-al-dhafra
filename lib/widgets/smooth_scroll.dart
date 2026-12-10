import 'package:flutter/material.dart';

/// A [SingleChildScrollView] whose mouse-wheel scrolling glides instead of
/// jumping a fixed step per notch, the way browsers scroll ordinary pages
/// such as the Discover Al Dhafra app.
///
/// Wheel ticks add to a target offset and the view eases towards it, so
/// quick ticks in a row build into one smooth, decelerating motion. Touch
/// dragging and flinging are left to Flutter as they are. With reduced
/// motion (MediaQuery.disableAnimations) the wheel scrolls in steps again.
class SmoothScrollView extends StatefulWidget {
  const SmoothScrollView({super.key, required this.child});

  final Widget child;

  @override
  State<SmoothScrollView> createState() => _SmoothScrollViewState();
}

class _SmoothScrollViewState extends State<SmoothScrollView> {
  late final _controller = _SmoothScrollController(
    smooth: () => mounted && !MediaQuery.disableAnimationsOf(context),
  );

  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return SingleChildScrollView(controller: _controller, child: widget.child);
  }
}

class _SmoothScrollController extends ScrollController {
  _SmoothScrollController({required this.smooth});

  final bool Function() smooth;

  @override
  ScrollPosition createScrollPosition(
    ScrollPhysics physics,
    ScrollContext context,
    ScrollPosition? oldPosition,
  ) =>
      _SmoothScrollPosition(physics: physics, context: context, oldPosition: oldPosition, smooth: smooth);
}

/// The scroll view hands every wheel tick to [pointerScroll], which normally
/// jumps straight there; this eases there instead.
class _SmoothScrollPosition extends ScrollPositionWithSingleContext {
  _SmoothScrollPosition({
    required super.physics,
    required super.context,
    super.oldPosition,
    required this.smooth,
  });

  static const _duration = Duration(milliseconds: 420);
  static const _curve = Curves.easeOutCubic;

  final bool Function() smooth;

  /// Where the current glide is heading; null when not gliding.
  double? _target;

  @override
  void pointerScroll(double delta) {
    if (delta == 0 || !smooth()) {
      super.pointerScroll(delta);
      return;
    }
    // Keep adding to a glide that is still running; otherwise start from
    // where the page is (an interrupted glide, e.g. by dragging the
    // scrollbar, clears its target when it ends).
    final target = ((_target ?? pixels) + delta).clamp(minScrollExtent, maxScrollExtent);
    if (target == pixels) return;
    _target = target;
    animateTo(target, duration: _duration, curve: _curve).whenComplete(() {
      if (_target == target) _target = null;
    });
  }
}
