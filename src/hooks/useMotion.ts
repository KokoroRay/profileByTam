import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useNavigate, type NavigateOptions, type To } from 'react-router-dom';

/** Reactive media query hook for prefers-reduced-motion */
export function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false,
  );

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return reduced;
}

/**
 * Multi-page navigation wrapped in View Transitions API (route crossfade).
 * Keeps theme switches on Circular Wipe while routes crossfade crisply.
 */
export function useViewTransitionNavigate() {
  const navigate = useNavigate();
  const reduced = useReducedMotion();

  return useCallback(
    (to: To, options?: NavigateOptions) => {
      const doc = document as Document & {
        startViewTransition?: (cb: () => void) => { finished: Promise<void> };
      };

      if (reduced || typeof doc.startViewTransition !== 'function') {
        navigate(to, options);
        return;
      }

      const root = document.documentElement;
      root.dataset.vtKind = 'route';
      const vt = doc.startViewTransition(() => {
        navigate(to, options);
      });
      vt.finished.finally(() => {
        if (root.dataset.vtKind === 'route') {
          delete root.dataset.vtKind;
        }
      });
    },
    [navigate, reduced],
  );
}

/**
 * IntersectionObserver reveal hook — visible by default if reduced-motion,
 * otherwise glides smoothly once on viewport entry.
 */
export function useRevealRef<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reduced) {
      el.dataset.reveal = 'in';
      return;
    }

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.92) {
      el.dataset.reveal = 'in';
      return;
    }

    el.dataset.reveal = 'armed';
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            el.dataset.reveal = 'in';
            observer.unobserve(el);
          }
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -32px 0px' },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [reduced]);

  return ref;
}

/**
 * Genuine Native FLIP (First-Last-Invert-Play) transition via Web Animations API.
 * Mirrors Cloudflare Radar's 750ms cubic-bezier(0.65, 0, 0.25, 1) element morphing
 * between distinct layout modes (e.g., /skills By Domain <-> By Proficiency).
 */
export function useFlipGroup(triggerKey: string) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const snapshotRef = useRef<Map<string, DOMRect>>(new Map());
  const reduced = useReducedMotion();

  const captureBeforeChange = useCallback(() => {
    if (reduced || !containerRef.current) return;
    const map = new Map<string, DOMRect>();
    const nodes = containerRef.current.querySelectorAll<HTMLElement>('[data-flip-id]');
    nodes.forEach((node) => {
      const id = node.dataset.flipId;
      if (id) map.set(id, node.getBoundingClientRect());
    });
    snapshotRef.current = map;
  }, [reduced]);

  useLayoutEffect(() => {
    if (reduced || !containerRef.current || snapshotRef.current.size === 0) {
      snapshotRef.current.clear();
      return;
    }

    const prevMap = snapshotRef.current;
    const nodes = containerRef.current.querySelectorAll<HTMLElement>('[data-flip-id]');

    nodes.forEach((node) => {
      const id = node.dataset.flipId;
      if (!id) return;
      const first = prevMap.get(id);
      if (!first) return;

      const last = node.getBoundingClientRect();
      const dx = first.left - last.left;
      const dy = first.top - last.top;
      const sx = last.width > 0 ? first.width / last.width : 1;
      const sy = last.height > 0 ? first.height / last.height : 1;

      if (Math.abs(dx) < 1 && Math.abs(dy) < 1 && Math.abs(sx - 1) < 0.02) return;

      node.animate(
        [
          {
            transformOrigin: 'top left',
            transform: `translate3d(${dx}px, ${dy}px, 0) scale(${sx}, ${sy})`,
            opacity: 0.72,
          },
          {
            transformOrigin: 'top left',
            transform: 'translate3d(0, 0, 0) scale(1, 1)',
            opacity: 1,
          },
        ],
        {
          duration: 750,
          easing: 'cubic-bezier(0.65, 0, 0.25, 1)',
          fill: 'none',
        },
      );
    });

    snapshotRef.current.clear();
  }, [triggerKey, reduced]);

  return { containerRef, captureBeforeChange };
}
