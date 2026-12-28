import { useEffect, useState, type MouseEvent } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';
import { useI18n, type Bilingual } from '../hooks/useI18n';
import { useViewTransitionNavigate } from '../hooks/useMotion';
import { getSanzoPlate } from '../data/sanzoWada';

interface NavRoute {
  to: string;
  label: Bilingual;
}

const NAV_ROUTES: NavRoute[] = [
  { to: '/', label: { vi: 'Trang chủ', en: 'Home' } },
  { to: '/projects', label: { vi: 'Dự án', en: 'Projects' } },
  { to: '/skills', label: { vi: 'Kỹ năng', en: 'Skills' } },
  { to: '/journey', label: { vi: 'Hành trình', en: 'Journey' } },
  { to: '/about', label: { vi: 'Giới thiệu', en: 'About' } },
  { to: '/contact', label: { vi: 'Liên hệ', en: 'Contact' } },
];

export function Navbar() {
  const { pathname } = useLocation();
  const { theme, plate, toggleTheme } = useTheme();
  const { lang, toggleLang, t } = useI18n();
  const navigate = useViewTransitionNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const currentPlate = getSanzoPlate(plate);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const handleLinkClick = (e: MouseEvent<HTMLAnchorElement>, to: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    setMenuOpen(false);
    if (pathname !== to) {
      navigate(to);
    }
  };

  const handleThemeToggle = (e: MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    toggleTheme({ x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 });
  };

  const isActive = (to: string) => {
    if (to === '/') return pathname === '/';
    return pathname === to || pathname.startsWith(`${to}/`);
  };

  const nextThemeLabel =
    theme === 'sanzo-wada'
      ? t({ vi: 'Chuyển sang trường phái Bad Apple (Đen–Trắng)', en: 'Switch to Bad Apple monochrome illusion theme' })
      : t({ vi: `Chuyển sang Sanzo Wada Vol. 1 (#${plate})`, en: `Switch to Sanzo Wada Vol. 1 (#${plate}) theme` });

  return (
    <>
      <header className="site-nav">
        <div className="container site-nav-inner">
          <Link
            to="/"
            className="brand-mark"
            onClick={(e) => handleLinkClick(e, '/')}
            aria-label="Nguyễn Minh Tâm (Ray) — Home"
          >
            <span className="brand-monogram" translate="no" aria-hidden="true">
              RAY
            </span>
            <span translate="no">Tam Nguyen</span>
          </Link>

          <nav className="nav-links" aria-label={t({ vi: 'Điều hướng chính', en: 'Primary navigation' })}>
            {NAV_ROUTES.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="nav-link"
                aria-current={isActive(item.to) ? 'page' : undefined}
                onClick={(e) => handleLinkClick(e, item.to)}
              >
                {t(item.label)}
              </Link>
            ))}
          </nav>

          <div className="nav-controls">
            <button
              type="button"
              className="theme-switch"
              onClick={handleThemeToggle}
              aria-label={nextThemeLabel}
              title={nextThemeLabel}
            >
              {theme === 'sanzo-wada' ? (
                <span className="theme-swatch-preview" aria-hidden="true">
                  {currentPlate.swatches.slice(0, 3).map((s) => (
                    <span key={s.name} style={{ backgroundColor: s.hex }} />
                  ))}
                </span>
              ) : (
                <span className="theme-swatch-preview" aria-hidden="true">
                  <span style={{ backgroundColor: '#000000' }} />
                  <span style={{ backgroundColor: '#ffffff' }} />
                </span>
              )}
              <span className="theme-switch-label" translate="no">
                {theme === 'sanzo-wada' ? `Vol. 1 #${plate}` : 'Bad Apple'}
              </span>
            </button>

            <button
              type="button"
              className="lang-switch"
              onClick={toggleLang}
              aria-label={
                lang === 'vi'
                  ? 'Chuyển ngôn ngữ sang tiếng Anh'
                  : 'Switch language to Vietnamese'
              }
            >
              {lang === 'vi' ? 'VI' : 'EN'}
            </button>

            <button
              type="button"
              className="nav-menu-btn"
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={
                menuOpen
                  ? t({ vi: 'Đóng menu điều hướng', en: 'Close navigation menu' })
                  : t({ vi: 'Mở menu điều hướng', en: 'Open navigation menu' })
              }
            >
              {menuOpen ? <X size={19} aria-hidden="true" /> : <Menu size={19} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <nav
          id="mobile-nav-drawer"
          className="mobile-nav-panel"
          aria-label={t({ vi: 'Điều hướng di động', en: 'Mobile navigation' })}
        >
          {NAV_ROUTES.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="nav-link"
              aria-current={isActive(item.to) ? 'page' : undefined}
              onClick={(e) => handleLinkClick(e, item.to)}
            >
              {t(item.label)}
            </Link>
          ))}
        </nav>
      )}
    </>
  );
}
