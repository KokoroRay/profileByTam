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

interface PreferencesContextValue {
  avatarMode: AvatarMode;
  setAvatarMode: (mode: AvatarMode) => void;
  toggleAvatarMode: () => void;
  drawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  toast: string | null;
  showToast: (msg: string) => void;
}

const PreferencesContext = createContext<PreferencesContextValue | null>(null);
const STORAGE_AVATAR = 'pbt_avatar_mode';

function readInitialAvatarMode(): AvatarMode {
  try {
    const saved = localStorage.getItem(STORAGE_AVATAR);
    if (saved === 'elaina' || saved === 'portrait') return saved;
  } catch {
    // Ignore
  }
  return 'portrait';
}

export function PreferencesProvider({ children }: { children: ReactNode }) {
  const [avatarMode, setAvatarModeState] = useState<AvatarMode>(readInitialAvatarMode);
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
