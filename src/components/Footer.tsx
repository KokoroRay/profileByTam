import { type MouseEvent } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { SlidersHorizontal } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { getSanzoPlate } from '../data/sanzoWada';
import { useI18n } from '../hooks/useI18n';
import { useTheme } from '../hooks/useTheme';
import { usePreferences } from '../hooks/usePreferences';
import { useViewTransitionNavigate } from '../hooks/useMotion';

export function Footer() {
  const { lang, t } = useI18n();
  const { theme, plate } = useTheme();
  const { openDrawer } = usePreferences();
  const { pathname } = useLocation();
  const navigate = useViewTransitionNavigate();
  const activePlate = getSanzoPlate(plate);

  const onRoute = (e: MouseEvent<HTMLAnchorElement>, to: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    if (pathname !== to) navigate(to);
  };

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-meta">
            <div className="footer-title" translate="no">
              {PROFILE.fullName} ({PROFILE.alias})
            </div>
            <div className="footer-sub">{t(PROFILE.university)}</div>
            <div className="footer-sub mono">
              {PROFILE.email} · {PROFILE.phoneDisplay}
            </div>
          </div>

          <div className="footer-links" aria-label={t({ vi: 'Liên kết nhanh', en: 'Quick links' })}>
            <Link to="/projects" onClick={(e) => onRoute(e, '/projects')}>
              {t({ vi: 'Dự án', en: 'Projects' })}
            </Link>
            <Link to="/skills" onClick={(e) => onRoute(e, '/skills')}>
              {t({ vi: 'Kỹ năng', en: 'Skills' })}
            </Link>
            <Link to="/journey" onClick={(e) => onRoute(e, '/journey')}>
              {t({ vi: 'Hành trình', en: 'Journey' })}
            </Link>
            <Link to="/about" onClick={(e) => onRoute(e, '/about')}>
              {t({ vi: 'Giới thiệu', en: 'About' })}
            </Link>
            <Link to="/contact" onClick={(e) => onRoute(e, '/contact')}>
              {t({ vi: 'Liên hệ', en: 'Contact' })}
            </Link>
            <a href="https://github.com/KokoroRay" target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a href="https://www.linkedin.com/in/tam-nguyen-se-0503se/" target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <a href="https://fhub.com.vn" target="_blank" rel="noreferrer">
              FHub
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © 2026 {PROFILE.fullName}.{' '}
            {theme === 'sanzo-wada'
              ? lang === 'vi'
                ? `Bối cảnh: ${activePlate.regionLabelVi} · Sanzo Wada Vol. 1 #${activePlate.combinationNumber}.`
                : `Atmosphere: ${activePlate.regionLabelEn} · Sanzo Wada Vol. 1 #${activePlate.combinationNumber}.`
              : t({
                  vi: 'Trường phái: Bad Apple!! Monochrome Optical Illusion.',
                  en: 'World: Bad Apple!! Monochrome Optical Illusion.',
                })}
          </span>

          <button
            type="button"
            className="pref-trigger"
            onClick={openDrawer}
            aria-label={t({ vi: 'Mở tùy chỉnh hiển thị', en: 'Open display preferences' })}
            title="Ctrl + Shift + P"
          >
            <SlidersHorizontal size={15} aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
