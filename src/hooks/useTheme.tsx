import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import { getSanzoPlate, type SanzoPlateId } from '../data/sanzoWada';

export type ThemeWorld = 'sanzo-wada' | 'bad-apple';

interface ThemeContextValue {
  theme: ThemeWorld;
  plate: SanzoPlateId;
  toggleTheme: (origin?: { x: number; y: number }) => void;
  setThemeWorld: (next: ThemeWorld, origin?: { x: number; y: number }) => void;
  setPlate: (next: SanzoPlateId, origin?: { x: number; y: number }) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

const STORAGE_THEME = 'pbt_theme';
const STORAGE_PLATE = 'pbt_plate_v4';

function readInitialTheme(): ThemeWorld {
  try {
    const saved = localStorage.getItem(STORAGE_THEME);
    if (saved === 'bad-apple' || saved === 'sanzo-wada') return saved;
  } catch {
    // Ignore storage errors
  }
  return 'sanzo-wada';
}

function readInitialPlate(): SanzoPlateId {
  try {
    const saved = localStorage.getItem(STORAGE_PLATE);
    if (saved && ['santorini', 'zermatt', 'kyoto', 'kirkjufell', '190', '216'].includes(saved)) {
      return saved as SanzoPlateId;
    }
  } catch {
    // Ignore storage errors
  }
  return 'santorini';
}

const FAVICON_PALETTES: Record<
  ThemeWorld | SanzoPlateId,
  { bg: string; wave: string; beacon: string }
> = {
  santorini: { bg: '#1A6F82', wave: '#F6F3EC', beacon: '#C56330' },
  zermatt: { bg: '#326989', wave: '#F3F7FB', beacon: '#A8683C' },
  kyoto: { bg: '#275E4B', wave: '#F4F5EE', beacon: '#C34B2D' },
  kirkjufell: { bg: '#101720', wave: '#55BD96', beacon: '#C79EB2' },
  '190': { bg: '#141516', wave: '#F4EFE2', beacon: '#D96629' },
  '216': { bg: '#111314', wave: '#489B6E', beacon: '#EB5324' },
  'bad-apple': { bg: '#000000', wave: '#FFFFFF', beacon: '#FFFFFF' },
  'sanzo-wada': { bg: '#1A6F82', wave: '#F6F3EC', beacon: '#C56330' },
};

function buildFaviconDataUri(theme: ThemeWorld, plate: SanzoPlateId): string {
  const pal = theme === 'bad-apple' ? FAVICON_PALETTES['bad-apple'] : FAVICON_PALETTES[plate];
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">` +
    `<defs>` +
    `<clipPath id="t"><rect width="64" height="64" rx="14"/></clipPath>` +
    `<clipPath id="w"><path d="M0 36 Q20 27 36 35 T64 31 L64 64 L0 64 Z"/></clipPath>` +
    `</defs>` +
    `<g clip-path="url(#t)">` +
    `<rect width="64" height="64" fill="${pal.bg}"/>` +
    `<circle cx="29" cy="34" r="15" fill="${pal.wave}"/>` +
    `<path d="M0 36 Q20 27 36 35 T64 31 L64 64 L0 64 Z" fill="${pal.wave}"/>` +
    `<circle cx="29" cy="34" r="15" fill="${pal.bg}" clip-path="url(#w)"/>` +
    `<circle cx="48" cy="17" r="6" fill="${pal.beacon}"/>` +
    `</g></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

function applyDomTheme(theme: ThemeWorld, plate: SanzoPlateId) {
  const root = document.documentElement;
  root.dataset.theme = theme;
  root.dataset.plate = plate;

  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    meta.setAttribute('content', theme === 'bad-apple' ? '#000000' : getSanzoPlate(plate).themeColor);
  }

  let link = document.querySelector<HTMLLinkElement>('link#app-favicon, link[rel="icon"]');
  if (!link) {
    link = document.createElement('link');
    link.id = 'app-favicon';
    link.rel = 'icon';
    link.type = 'image/svg+xml';
    document.head.appendChild(link);
  }
  link.href = buildFaviconDataUri(theme, plate);
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<ThemeWorld>(readInitialTheme);
  const [plate, setPlateState] = useState<SanzoPlateId>(readInitialPlate);

  useEffect(() => {
    applyDomTheme(theme, plate);
  }, [theme, plate]);

  const runWithCircleWipe = useCallback(
    (applyState: () => void, origin?: { x: number; y: number }) => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const doc = document as Document & {
        startViewTransition?: (cb: () => void) => { finished: Promise<void> };
      };

      if (reduced || typeof doc.startViewTransition !== 'function') {
        applyState();
        return;
      }

      const root = document.documentElement;
      const x = origin ? `${Math.round(origin.x)}px` : '50vw';
      const y = origin ? `${Math.round(origin.y)}px` : '34px';
      root.style.setProperty('--vt-x', x);
      root.style.setProperty('--vt-y', y);
      root.dataset.vtKind = 'theme';

      const vt = doc.startViewTransition(() => {
        applyState();
      });
      vt.finished.finally(() => {
        if (root.dataset.vtKind === 'theme') {
          delete root.dataset.vtKind;
        }
      });
    },
    [],
  );

  const setThemeWorld = useCallback(
    (next: ThemeWorld, origin?: { x: number; y: number }) => {
      if (next === theme) return;
      runWithCircleWipe(() => {
        setTheme(next);
        applyDomTheme(next, plate);
        try {
          localStorage.setItem(STORAGE_THEME, next);
        } catch {
          // Ignore
        }
      }, origin);
    },
    [plate, runWithCircleWipe, theme],
  );

  const toggleTheme = useCallback(
    (origin?: { x: number; y: number }) => {
      setThemeWorld(theme === 'sanzo-wada' ? 'bad-apple' : 'sanzo-wada', origin);
    },
    [setThemeWorld, theme],
  );

  const setPlate = useCallback(
    (next: SanzoPlateId, origin?: { x: number; y: number }) => {
      runWithCircleWipe(() => {
        setTheme('sanzo-wada');
        setPlateState(next);
        applyDomTheme('sanzo-wada', next);
        try {
          localStorage.setItem(STORAGE_THEME, 'sanzo-wada');
          localStorage.setItem(STORAGE_PLATE, next);
        } catch {
          // Ignore
        }
      }, origin);
    },
    [runWithCircleWipe],
  );

  return (
    <ThemeContext.Provider value={{ theme, plate, toggleTheme, setThemeWorld, setPlate }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
  return ctx;
}
