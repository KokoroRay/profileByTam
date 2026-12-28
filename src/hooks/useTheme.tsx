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
const STORAGE_PLATE = 'pbt_plate_v3';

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
    if (saved && ['mediterranean', 'alpine', '190', '216'].includes(saved)) {
      return saved as SanzoPlateId;
    }
  } catch {
    // Ignore storage errors
  }
  return 'mediterranean';
}

function applyDomTheme(theme: ThemeWorld, plate: SanzoPlateId) {
  const root = document.documentElement;
  root.dataset.theme = theme;
  root.dataset.plate = plate;

  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    meta.setAttribute('content', theme === 'bad-apple' ? '#000000' : getSanzoPlate(plate).themeColor);
  }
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
