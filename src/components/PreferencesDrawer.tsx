import { type MouseEvent } from 'react';
import { X } from 'lucide-react';
import { SANZO_PLATES } from '../data/sanzoWada';
import { useTheme } from '../hooks/useTheme';
import { useI18n } from '../hooks/useI18n';
import { usePreferences } from '../hooks/usePreferences';
import { assetUrl } from '../lib/assetUrl';

export function PreferencesDrawer() {
  const { drawerOpen, closeDrawer, avatarMode, setAvatarMode, showToast } = usePreferences();
  const { theme, plate, setThemeWorld, setPlate } = useTheme();
  const { t } = useI18n();

  if (!drawerOpen) return null;

  const pickOrigin = (e: MouseEvent<HTMLButtonElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
  };

  return (
    <div
      className="drawer-backdrop"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeDrawer();
      }}
    >
      <aside
        className="drawer-panel"
        role="dialog"
        aria-modal="true"
        aria-label={t({ vi: 'Tùy chỉnh hiển thị', en: 'Display preferences' })}
      >
        <div className="drawer-header">
          <div>
            <h2 style={{ fontSize: '1.15rem' }}>
              {t({ vi: 'Tùy chỉnh hiển thị', en: 'Display Preferences' })}
            </h2>
            <p className="mono" style={{ fontSize: '0.74rem', marginTop: 4 }}>
              Ctrl + Shift + P
            </p>
          </div>
          <button
            type="button"
            className="btn-ghost"
            onClick={closeDrawer}
            aria-label={t({ vi: 'Đóng bảng tùy chỉnh', en: 'Close preferences' })}
            style={{ padding: 8, borderRadius: 'var(--radius-sm)' }}
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        {/* Visual World Switch */}
        <div className="drawer-section">
          <div className="drawer-section-title">
            {t({ vi: 'Trường phái giao diện', en: 'Visual World' })}
          </div>
          <div className="segmented" style={{ width: '100%' }}>
            <button
              type="button"
              className="segmented-btn"
              style={{ flex: 1 }}
              aria-pressed={theme === 'sanzo-wada'}
              onClick={(e) => setThemeWorld('sanzo-wada', pickOrigin(e))}
            >
              Sanzo Wada Vol. 1
            </button>
            <button
              type="button"
              className="segmented-btn"
              style={{ flex: 1 }}
              aria-pressed={theme === 'bad-apple'}
              onClick={(e) => setThemeWorld('bad-apple', pickOrigin(e))}
            >
              Bad Apple!!
            </button>
          </div>
        </div>

        {/* Sanzo Wada Vol. 1 Plates */}
        <div className="drawer-section">
          <div className="drawer-section-title">
            {t({ vi: 'Tổ hợp màu Sanzo Wada Vol. 1', en: 'Sanzo Wada Vol. 1 Plates' })}
          </div>
          <div className="plate-grid-mini">
            {SANZO_PLATES.map((p) => (
              <button
                key={p.id}
                type="button"
                className="plate-option"
                aria-pressed={theme === 'sanzo-wada' && plate === p.id}
                onClick={(e) => setPlate(p.id, pickOrigin(e))}
              >
                <div className="plate-bars" aria-hidden="true">
                  {p.swatches.map((s) => (
                    <span key={s.name} style={{ backgroundColor: s.hex }} />
                  ))}
                </div>
                <span className="mono" style={{ fontSize: '0.78rem', fontWeight: 600 }}>
                  No. {p.combinationNumber}
                </span>
                <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                  {p.swatches[1].name}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Hidden Avatar Source Switch */}
        <div className="drawer-section">
          <div className="drawer-section-title">
            {t({ vi: 'Nguồn ảnh đại diện', en: 'Avatar Source' })}
          </div>
          <div className="avatar-option-row">
            <button
              type="button"
              className="avatar-option-btn"
              aria-pressed={avatarMode === 'portrait'}
              onClick={() => {
                setAvatarMode('portrait');
                showToast(
                  t({ vi: 'Đã chuyển về ảnh chân dung mặc định', en: 'Switched to default portrait' }),
                );
              }}
            >
              <img
                src={assetUrl('assets/avatar-tam.jpg')}
                alt=""
                width={34}
                height={34}
                className="avatar-option-thumb"
              />
              <span>{t({ vi: 'Chân dung', en: 'Portrait' })}</span>
            </button>

            <button
              type="button"
              className="avatar-option-btn"
              aria-pressed={avatarMode === 'elaina'}
              onClick={() => {
                setAvatarMode('elaina');
                showToast(
                  t({ vi: 'Đã chuyển sang avatar GitHub (Elaina)', en: 'Switched to GitHub persona (Elaina)' }),
                );
              }}
            >
              <img
                src={assetUrl('assets/avatar-elaina.png')}
                alt=""
                width={34}
                height={34}
                loading="lazy"
                className="avatar-option-thumb"
              />
              <span>Elaina</span>
            </button>
          </div>
        </div>
      </aside>
    </div>
  );
}
