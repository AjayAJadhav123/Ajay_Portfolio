import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

/** Minimal hairline scroll-progress bar + smooth desktop editorial cursor follower */
export function EditorialChrome() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [hovering, setHovering] = useState(false);
  const [visible, setVisible] = useState(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  useEffect(() => {
    const isFine = window.matchMedia('(pointer: fine)').matches;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isFine && !prefersReduced) {
      setEnabled(true);
    }
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    const xDot = gsap.quickTo(dot, 'x', { duration: 0.1, ease: 'power3.out' });
    const yDot = gsap.quickTo(dot, 'y', { duration: 0.1, ease: 'power3.out' });
    const xRing = gsap.quickTo(ring, 'x', { duration: 0.34, ease: 'power3.out' });
    const yRing = gsap.quickTo(ring, 'y', { duration: 0.34, ease: 'power3.out' });

    const onMove = (e: PointerEvent) => {
      setVisible(true);
      xDot(e.clientX);
      yDot(e.clientY);
      xRing(e.clientX);
      yRing(e.clientY);

      const target = e.target as HTMLElement | null;
      const interactive = Boolean(
        target?.closest('a, button, [role="button"], input, textarea, select')
      );
      setHovering(interactive);
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
    };
  }, [enabled]);

  return (
    <>
      {/* Top 3px scroll progress hairline */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-[3px] z-[115] pointer-events-none bg-transparent"
      >
        <div
          className="h-full origin-left bg-[#E8EE26] mix-blend-difference transition-transform duration-75"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>

      {/* Desktop custom cursor follower (hidden until first mouse movement) */}
      {enabled && (
        <>
          <div
            ref={dotRef}
            aria-hidden="true"
            style={{ opacity: visible ? 1 : 0 }}
            className="fixed top-0 left-0 -ml-1.5 -mt-1.5 w-3 h-3 rounded-full bg-[#E8EE26] mix-blend-difference pointer-events-none z-[130] will-change-transform transition-opacity duration-150"
          />
          <div
            ref={ringRef}
            aria-hidden="true"
            style={{ opacity: visible ? (hovering ? 0.9 : 0.55) : 0 }}
            className={`fixed top-0 left-0 rounded-full border border-[#ECE8DC] mix-blend-difference pointer-events-none z-[129] will-change-transform transition-[width,height,margin,opacity] duration-200 ease-out ${
              hovering
                ? 'w-12 h-12 -ml-6 -mt-6'
                : 'w-7 h-7 -ml-3.5 -mt-3.5'
            }`}
          />
        </>
      )}
    </>
  );
}
