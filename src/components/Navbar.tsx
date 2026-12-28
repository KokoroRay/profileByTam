import { useEffect, useState, type MouseEvent } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';
import { useI18n, type Bilingual } from '../hooks/useI18n';
import { usePreferences } from '../hooks/usePreferences';
import { useViewTransitionNavigate } from '../hooks/useMotion';
import { getSanzoPlate, SANZO_PLATES } from '../data/sanzoWada';
import { assetUrl } from '../lib/assetUrl';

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
  const { theme, plate, setPlate, setThemeWorld } = useTheme();
  const { lang, toggleLang, t } = useI18n();
  const { avatarMode, brandMarkMode } = usePreferences();
  const navigate = useViewTransitionNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const currentPlate = getSanzoPlate(plate);
  const scenicRegions = SANZO_PLATES.filter((p) => Boolean(p.backdropSrc));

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

  const pickOrigin = (e: MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
  };

  const isActive = (to: string) => {
    if (to === '/') return pathname === '/';
    return pathname === to || pathname.startsWith(`${to}/`);
  };

  const userAvatarSrc =
    avatarMode === 'elaina'
      ? assetUrl('assets/avatar-elaina.png')
      : assetUrl('assets/avatar-tam.jpg');

  const brandThumbSrc =
    brandMarkMode === 'region' && theme === 'sanzo-wada' && currentPlate.backdropSrc
      ? currentPlate.backdropSrc
      : userAvatarSrc;

  return (
    <>
      <header className="site-nav">
        <div className="container site-nav-inner">
          <Link
            to="/"
            className="brand-mark"
            onClick={(e) => handleLinkClick(e, '/')}
            aria-label="Nguyễn Minh Tâm — Home"
          >
            <img
              src={brandThumbSrc}
              alt=""
              width={32}
              height={32}
              className="brand-avatar"
              data-kind={brandMarkMode === 'region' && currentPlate.backdropSrc ? 'region' : 'portrait'}
            />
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
            {/* Unified World & Region Medallion Switcher */}
            <div
              className="world-dock"
              role="group"
              aria-label={t({ vi: 'Chuyển vùng đất hoặc Bad Apple', en: 'Switch scenic region or Bad Apple' })}
            >
              {scenicRegions.map((reg) => {
                const isSelected = theme === 'sanzo-wada' && plate === reg.id;
                const label = lang === 'vi' ? reg.regionLabelVi : reg.regionLabelEn;
                return (
                  <button
                    key={reg.id}
                    type="button"
                    className="world-dock-btn"
                    aria-pressed={isSelected}
                    aria-label={label}
                    title={label}
                    onClick={(e) => setPlate(reg.id, pickOrigin(e))}
                  >
                    {reg.backdropSrc && (
                      <img
                        src={reg.backdropSrc}
                        alt=""
                        width={22}
                        height={22}
                        className="region-pill-thumb"
                      />
                    )}
                    {isSelected && <span className="world-dock-label">{label}</span>}
                  </button>
                );
              })}

              <button
                type="button"
                className="world-dock-btn"
                aria-pressed={theme === 'bad-apple'}
                aria-label="Bad Apple!!"
                title="Bad Apple!! (Monochrome Illusion)"
                onClick={(e) => setThemeWorld('bad-apple', pickOrigin(e))}
              >
                <span className="theme-swatch-preview" aria-hidden="true">
                  <span style={{ backgroundColor: '#000000' }} />
                  <span style={{ backgroundColor: '#ffffff' }} />
                </span>
                {theme === 'bad-apple' && (
                  <span className="world-dock-label" translate="no">
                    Bad Apple
                  </span>
                )}
              </button>
            </div>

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
