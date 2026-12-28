import { useEffect, useRef, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { useI18n } from '../hooks/useI18n';
import { useReducedMotion } from '../hooks/useMotion';

const RADIUS = 19;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export function ScrollProgressButton() {
  const { t } = useI18n();
  const reduced = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const circleRef = useRef<SVGCircleElement | null>(null);

  useEffect(() => {
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const scrollY = window.scrollY;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const progress = maxScroll > 0 ? Math.min(1, Math.max(0, scrollY / maxScroll)) : 0;

      setVisible(scrollY > 280);
      if (circleRef.current) {
        circleRef.current.style.strokeDashoffset = String(CIRCUMFERENCE * (1 - progress));
      }
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
  };

  return (
    <button
      type="button"
      className="scroll-top-btn"
      data-visible={visible ? 'true' : 'false'}
      onClick={scrollToTop}
      aria-label={t({ vi: 'Cuộn lên đầu trang', en: 'Scroll to top' })}
    >
      <svg className="scroll-top-ring" width="44" height="44" viewBox="0 0 44 44" aria-hidden="true">
        <circle
          cx="22"
          cy="22"
          r={RADIUS}
          fill="none"
          stroke="var(--border-subtle)"
          strokeWidth="2"
        />
        <circle
          ref={circleRef}
          cx="22"
          cy="22"
          r={RADIUS}
          fill="none"
          stroke="var(--accent-1)"
          strokeWidth="2.2"
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={CIRCUMFERENCE}
          strokeLinecap="round"
        />
      </svg>
      <ArrowUp size={16} aria-hidden="true" />
    </button>
  );
}
