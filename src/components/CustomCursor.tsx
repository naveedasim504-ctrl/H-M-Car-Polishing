import { useEffect, useRef, useState } from 'react';
import { prefersReducedMotion } from '../lib/utils';

export function CustomCursor() {
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (!isFinePointer || prefersReducedMotion()) return;

    setEnabled(true);

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;
    let isVisible = false;
    let isInteractive = false;
    let rafId = 0;

    const handleMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      isVisible = true;

      const target = e.target as HTMLElement | null;
      isInteractive = Boolean(
        target?.closest('a, button, input, select, textarea, [data-cursor="interactive"]')
      );
    };

    const handleLeave = () => {
      isVisible = false;
    };

    const tick = () => {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;

      if (dotRef.current) {
        dotRef.current.style.opacity = isVisible ? '1' : '0';
        dotRef.current.style.transform = `translate3d(${mouseX - 2}px, ${mouseY - 2}px, 0)`;
      }

      if (ringRef.current) {
        const scale = isInteractive ? 1.55 : 1;
        ringRef.current.style.opacity = isVisible ? (isInteractive ? '0.9' : '0.45') : '0';
        ringRef.current.style.transform = `translate3d(${ringX - 16}px, ${ringY - 16}px, 0) scale(${scale})`;
        ringRef.current.style.borderColor = isInteractive ? '#B69A6A' : 'rgba(245, 245, 243, 0.5)';
      }

      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
      <div
        ref={ringRef}
        className="fixed top-0 left-0 h-8 w-8 rounded-full border transition-[border-color,opacity] duration-150 ease-out"
        style={{ opacity: 0 }}
      />
      <div
        ref={dotRef}
        className="fixed top-0 left-0 h-1 w-1 rounded-full bg-[#B69A6A] transition-opacity duration-150"
        style={{ opacity: 0 }}
      />
    </div>
  );
}
