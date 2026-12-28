import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';

export type AvatarMode = 'portrait' | 'elaina';
export type BrandMarkMode = 'avatar' | 'region';

interface PreferencesContextValue {
  avatarMode: AvatarMode;
  setAvatarMode: (mode: AvatarMode) => void;
  toggleAvatarMode: () => void;
  brandMarkMode: BrandMarkMode;
  setBrandMarkMode: (mode: BrandMarkMode) => void;
  drawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  toast: string | null;
  showToast: (msg: string) => void;
}

const PreferencesContext = createContext<PreferencesContextValue | null>(null);
const STORAGE_AVATAR = 'pbt_avatar_mode';
const STORAGE_BRAND_MARK = 'pbt_brand_mark';

function readInitialAvatarMode(): AvatarMode {
  try {
    const saved = localStorage.getItem(STORAGE_AVATAR);
    if (saved === 'elaina' || saved === 'portrait') return saved;
  } catch {
    // Ignore
  }
  return 'portrait';
}

function readInitialBrandMarkMode(): BrandMarkMode {
  try {
    const saved = localStorage.getItem(STORAGE_BRAND_MARK);
    if (saved === 'region' || saved === 'avatar') return saved;
  } catch {
    // Ignore
  }
  return 'avatar';
}

export function PreferencesProvider({ children }: { children: ReactNode }) {
  const [avatarMode, setAvatarModeState] = useState<AvatarMode>(readInitialAvatarMode);
  const [brandMarkMode, setBrandMarkModeState] = useState<BrandMarkMode>(readInitialBrandMarkMode);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimer = useRef<number | null>(null);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => {
      setToast(null);
    }, 2400);
  }, []);

  const setAvatarMode = useCallback((mode: AvatarMode) => {
    setAvatarModeState(mode);
    try {
      localStorage.setItem(STORAGE_AVATAR, mode);
    } catch {
      // Ignore
    }
  }, []);

  const setBrandMarkMode = useCallback((mode: BrandMarkMode) => {
    setBrandMarkModeState(mode);
    try {
      localStorage.setItem(STORAGE_BRAND_MARK, mode);
    } catch {
      // Ignore
    }
  }, []);

  const toggleAvatarMode = useCallback(() => {
    setAvatarMode(avatarMode === 'portrait' ? 'elaina' : 'portrait');
  }, [avatarMode, setAvatarMode]);

  const openDrawer = useCallback(() => setDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setDrawerOpen(false), []);

  // Discreet keyboard shortcut: Ctrl + Shift + P opens/closes Preferences Drawer
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 'p') {
        e.preventDefault();
        setDrawerOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setDrawerOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <PreferencesContext.Provider
      value={{
        avatarMode,
        setAvatarMode,
        toggleAvatarMode,
        brandMarkMode,
        setBrandMarkMode,
        drawerOpen,
        openDrawer,
        closeDrawer,
        toast,
        showToast,
      }}
    >
      {children}
    </PreferencesContext.Provider>
  );
}

export function usePreferences(): PreferencesContextValue {
  const ctx = useContext(PreferencesContext);
  if (!ctx) throw new Error('usePreferences must be used within PreferencesProvider');
  return ctx;
}
