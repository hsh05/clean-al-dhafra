import 'package:flutter/material.dart';

/// Fades a box in and slides it up 18px the first time 15% of it scrolls
/// into view, like the `.rv` / `.rv.in` reveal of the Discover Al Dhafra app
/// (opacity + transform, 600ms ease, IntersectionObserver threshold .15).
///
/// [index] staggers neighbours the same way: (index % 3) × 90ms.
/// With reduced motion (MediaQuery.disableAnimations) the child shows at once.
class Reveal extends StatefulWidget {
  const Reveal({super.key, required this.child, this.index = 0});

  final Widget child;
  final int index;

  @override
  State<Reveal> createState() => _RevealState();
}

class _RevealState extends State<Reveal> {
  static const _threshold = 0.15;
  static const _offset = 18.0;

  ScrollPosition? _position;
  bool _shown = false;

  @override
  void didChangeDependencies() {
    super.didChangeDependencies();
    if (_shown) return;
    final position = Scrollable.maybeOf(context)?.position;
    if (position != _position) {
      _position?.removeListener(_check);
      _position = position?..addListener(_check);
    }
  }

  @override
  void dispose() {
    _position?.removeListener(_check);
    super.dispose();
  }

  void _check() {
    if (_shown || !mounted) return;
    final box = context.findRenderObject() as RenderBox?;
    if (box == null || !box.attached || !box.hasSize || box.size.height == 0) {
      return;
    }

    // The visible area: the scroll viewport, or the screen if not scrolling.
    final scrollable = Scrollable.maybeOf(context);
    final viewport = scrollable?.context.findRenderObject() as RenderBox?;
    final top = viewport != null && viewport.hasSize
        ? viewport.localToGlobal(Offset.zero).dy
        : 0.0;
    final bottom = viewport != null && viewport.hasSize
        ? top + viewport.size.height
        : MediaQuery.sizeOf(context).height;

    final boxTop = box.localToGlobal(Offset.zero).dy;
    final boxBottom = boxTop + box.size.height;
    final visible =
        (boxBottom.clamp(top, bottom) - boxTop.clamp(top, bottom)) /
        box.size.height;
    if (visible >= _threshold) {
      _position?.removeListener(_check);
      _position = null;
      setState(() => _shown = true);
    }
  }

  @override
  Widget build(BuildContext context) {
    if (MediaQuery.disableAnimationsOf(context)) return widget.child;
    // Re-check after every layout too, for boxes already on screen at load
    // or brought into view by a resize rather than a scroll.
    if (!_shown) WidgetsBinding.instance.addPostFrameCallback((_) => _check());
    final delay = (widget.index % 3) * 90;
    return TweenAnimationBuilder<double>(
      tween: Tween(end: _shown ? 1 : 0),
      // The stagger is folded into the curve so it only applies to the
      // reveal itself.
      duration: Duration(milliseconds: _shown ? 600 + delay : 0),
      curve: _shown
          ? Interval(delay / (600 + delay), 1, curve: Curves.ease)
          : Curves.linear,
      builder: (context, t, child) => Opacity(
        opacity: t,
        child: Transform.translate(
          offset: Offset(0, _offset * (1 - t)),
          child: child,
        ),
      ),
      child: widget.child,
    );
  }
}

/// One-off entrance on first build: fades in and rises 16px over 800ms with
/// cubic-bezier(.2,.7,.2,1), after [delay]. Matches the Discover hero's
/// `animation: up .8s` on each of its lines.
class EnterUp extends StatefulWidget {
  const EnterUp({super.key, required this.child, this.delay = Duration.zero});

  final Widget child;
  final Duration delay;

  @override
  State<EnterUp> createState() => _EnterUpState();
}

class _EnterUpState extends State<EnterUp> with SingleTickerProviderStateMixin {
  late final AnimationController _controller = AnimationController(
    vsync: this,
    duration: const Duration(milliseconds: 800),
  );
  late final Animation<double> _t = CurvedAnimation(
    parent: _controller,
    curve: const Cubic(0.2, 0.7, 0.2, 1),
  );

  @override
  void initState() {
    super.initState();
    Future.delayed(widget.delay, () {
      if (mounted) _controller.forward();
    });
  }

  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    if (MediaQuery.disableAnimationsOf(context)) return widget.child;
    return AnimatedBuilder(
      animation: _t,
      builder: (context, child) => Opacity(
        opacity: _t.value,
        child: Transform.translate(
          offset: Offset(0, 16 * (1 - _t.value)),
          child: child,
        ),
      ),
      child: widget.child,
    );
  }
}
