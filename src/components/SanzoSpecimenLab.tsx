import { useState, type MouseEvent, type PointerEvent } from 'react';
import { SANZO_PLATES } from '../data/sanzoWada';
import { useTheme } from '../hooks/useTheme';
import { useI18n } from '../hooks/useI18n';
import { useReducedMotion } from '../hooks/useMotion';

export function SanzoSpecimenLab() {
  const { theme, plate, setPlate, setThemeWorld } = useTheme();
  const { lang, t } = useI18n();
  const reduced = useReducedMotion();
  const [cursor, setCursor] = useState<{ x: number; y: number; active: boolean }>({
    x: 180,
    y: 110,
    active: false,
  });

  const pickOrigin = (e: MouseEvent<HTMLButtonElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
  };

  const handleOpticalMove = (e: PointerEvent<HTMLDivElement>) => {
    if (reduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    setCursor({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 36 }}>
      {/* Part 1: Sanzo Wada Vol. 1 Interactive Plate Specimen */}
      <div>
        <div className="section-head">
          <div>
            <h3>
              {t({
                vi: 'Trường phái 1 — A Dictionary of Color Combinations Vol. 1 (Sanzo Wada)',
                en: 'World 1 — A Dictionary of Color Combinations Vol. 1 (Sanzo Wada)',
              })}
            </h3>
            <p className="section-desc">
              {t({
                vi: 'Bấm vào bất kỳ thẻ mẫu nào trong 6 tổ hợp xác thực trích từ bộ 159 màu / 348 tổ hợp (1933–1934) để áp dụng ngay lên toàn bộ website.',
                en: 'Click any of these 6 verified combinations from Sanzo Wada’s 159-color / 348-combination classic (1933–1934) to apply it live across the site.',
              })}
            </p>
          </div>
        </div>

        <div className="specimen-grid">
          {SANZO_PLATES.map((item) => {
            const isActive = theme === 'sanzo-wada' && plate === item.id;
            return (
              <button
                key={item.id}
                type="button"
                className="specimen-card"
                data-active={isActive ? 'true' : 'false'}
                aria-pressed={isActive}
                onClick={(e) => setPlate(item.id, pickOrigin(e))}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', width: '100%' }}>
                  <span className="mono" style={{ fontSize: '0.86rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                    Plate No. {item.combinationNumber}
                  </span>
                  <span className="mono" style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                    {item.colorCount} {t({ vi: 'màu', en: 'colors' })} · {item.mode === 'light' ? 'Light' : 'Dark'}
                  </span>
                </div>

                <div className="specimen-swatches" aria-hidden="true">
                  {item.swatches.map((sw) => (
                    <span key={sw.name} style={{ backgroundColor: sw.hex }} />
                  ))}
                </div>

                <p style={{ fontSize: '0.84rem', lineHeight: 1.5 }}>
                  {lang === 'vi' ? item.noteVi : item.noteEn}
                </p>

                <div className="specimen-legend">
                  {item.swatches.map((sw) => (
                    <div key={sw.name} className="specimen-legend-row">
                      <span>
                        {sw.name} <span style={{ opacity: 0.65 }}>({sw.jpName})</span>
                      </span>
                      <span className="mono" style={{ fontSize: '0.74rem' }}>
                        {sw.hex}
                      </span>
                    </div>
                  ))}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Part 2: Bad Apple!! Monochrome Figure–Ground Illusion Lab */}
      <div>
        <div className="section-head">
          <div>
            <h3>
              {t({
                vi: 'Trường phái 2 — Bad Apple!! Monochrome Optical Illusion',
                en: 'World 2 — Bad Apple!! Monochrome Optical Illusion',
              })}
            </h3>
            <p className="section-desc">
              {t({
                vi: 'Nhị phân tuyệt đối #000000 và #FFFFFF, không dùng gradient màu hay đổ bóng mờ. Di chuột qua khung dưới để trải nghiệm cơ chế đảo ngược âm–dương (Figure–Ground Inversion).',
                en: 'Strict binary #000000 and #FFFFFF with zero color gradients or soft blur shadows. Move your pointer across the slab below to test real-time figure–ground inversion.',
              })}
            </p>
          </div>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={(e) => setThemeWorld('bad-apple', pickOrigin(e))}
          >
            {theme === 'bad-apple'
              ? t({ vi: 'Đang kích hoạt Bad Apple!!', en: 'Bad Apple!! Active' })
              : t({ vi: 'Kích hoạt toàn trang Bad Apple!!', en: 'Activate Bad Apple!! Site-Wide' })}
          </button>
        </div>

        <div
          className="optical-slab"
          onPointerMove={handleOpticalMove}
          onPointerLeave={() => setCursor((c) => ({ ...c, active: false }))}
        >
          <div className="optical-slab-pattern" aria-hidden="true">
            <div className="optical-slab-half-light" />
            <div className="optical-slab-half-dark" />
          </div>
          <div className="optical-slab-text" translate="no">
            FIGURE ⇄ GROUND
          </div>
          {!reduced && cursor.active && (
            <div
              className="optical-cursor-disc"
              style={{ left: cursor.x, top: cursor.y }}
              aria-hidden="true"
            />
          )}
        </div>
      </div>
    </div>
  );
}
