import React, { useEffect, useRef, useState } from 'react';

export const CustomCursor: React.FC = () => {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const finePointerQuery = window.matchMedia('(pointer: fine)');

    const evaluateSupport = () => {
      const shouldEnable = finePointerQuery.matches && !reducedMotionQuery.matches;
      setEnabled(shouldEnable);
      if (shouldEnable) {
        document.body.classList.add('custom-cursor-active');
      } else {
        document.body.classList.remove('custom-cursor-active');
      }
    };

    evaluateSupport();
    reducedMotionQuery.addEventListener('change', evaluateSupport);
    finePointerQuery.addEventListener('change', evaluateSupport);

    return () => {
      document.body.classList.remove('custom-cursor-active');
      reducedMotionQuery.removeEventListener('change', evaluateSupport);
      finePointerQuery.removeEventListener('change', evaluateSupport);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    const label = labelRef.current;
    if (!dot || !ring) return;

    let mouseX = -120;
    let mouseY = -120;
    let ringX = -120;
    let ringY = -120;
    let isVisible = false;
    let rafId = 0;
    let activeMagneticEl: HTMLElement | null = null;

    const updateHoverState = (target: EventTarget | null) => {
      if (!(target instanceof Element)) return;

      const cursorLabeled = target.closest<HTMLElement>('[data-cursor-label]');
      if (cursorLabeled) {
        const text = cursorLabeled.getAttribute('data-cursor-label') || 'EXPLORE';
        if (label) label.textContent = text;
        ring.classList.add('is-explore');
        ring.classList.remove('is-interactive');
        return;
      }

      ring.classList.remove('is-explore');

      const interactive = target.closest('a, button, input, select, [role="button"]');
      if (interactive) {
        ring.classList.add('is-interactive');
      } else {
        ring.classList.remove('is-interactive');
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      if (!isVisible) {
        isVisible = true;
        dot.style.opacity = '1';
        ring.style.opacity = '1';
      }

      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      updateHoverState(e.target);

      const targetEl = e.target instanceof Element ? e.target.closest<HTMLElement>('[data-magnetic]') : null;
      if (activeMagneticEl && activeMagneticEl !== targetEl) {
        activeMagneticEl.style.transform = 'translate3d(0, 0, 0)';
        activeMagneticEl = null;
      }

      if (targetEl) {
        activeMagneticEl = targetEl;
        const rect = targetEl.getBoundingClientRect();
        const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.16;
        const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.16;
        targetEl.style.transform = `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0)`;
      }
    };

    const handleMouseLeaveWindow = () => {
      isVisible = false;
      dot.style.opacity = '0';
      ring.style.opacity = '0';
      ring.classList.remove('is-interactive', 'is-explore');
      if (activeMagneticEl) {
        activeMagneticEl.style.transform = 'translate3d(0, 0, 0)';
        activeMagneticEl = null;
      }
    };

    const animateRing = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      rafId = window.requestAnimationFrame(animateRing);
    };

    dot.style.opacity = '0';
    ring.style.opacity = '0';
    rafId = window.requestAnimationFrame(animateRing);

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeaveWindow);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeaveWindow);
      if (activeMagneticEl) {
        activeMagneticEl.style.transform = 'translate3d(0, 0, 0)';
      }
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <div ref={dotRef} className="cursor-dot" aria-hidden="true" />
      <div ref={ringRef} className="cursor-ring" aria-hidden="true">
        <span ref={labelRef} className="cursor-label">
          Explore
        </span>
      </div>
    </>
  );
};
