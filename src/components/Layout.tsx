import { useEffect, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { PreferencesDrawer } from './PreferencesDrawer';
import { ScrollProgressButton } from './ScrollProgressButton';
import { RegionBackdrop } from './RegionBackdrop';
import { usePreferences } from '../hooks/usePreferences';
import { useI18n } from '../hooks/useI18n';

export function Layout({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const { toast } = usePreferences();
  const { t } = useI18n();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);

  return (
    <>
      <RegionBackdrop />
      <a href="#main-content" className="skip-link">
        {t({ vi: 'Bỏ qua tới nội dung chính', en: 'Skip to main content' })}
      </a>

      <Navbar />

      <main id="main-content" className="page-shell">
        {children}
      </main>

      <Footer />
      <PreferencesDrawer />
      <ScrollProgressButton />

      <div aria-live="polite" aria-atomic="true">
        {toast && <div className="toast-bar">{toast}</div>}
      </div>
    </>
  );
}
