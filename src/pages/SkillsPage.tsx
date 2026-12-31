import { useEffect, useMemo, useState, type MouseEvent } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, Pause, Play } from 'lucide-react';
import {
  QUADRANT_ZONES,
  SKILL_DOMAINS,
  SKILLS,
  type QuadrantZone,
  type SkillEntry,
} from '../data/skills';
import { getProjectBySlug } from '../data/projects';
import { useI18n } from '../hooks/useI18n';
import { useFlipGroup, useReducedMotion, useViewTransitionNavigate } from '../hooks/useMotion';

type SkillsViewMode = 'domain' | 'proficiency';

const ZONE_ORDER: QuadrantZone[] = [
  'core-production',
  'cloud-ops',
  'rapid-delivery',
  'exploration',
];

export function SkillsPage() {
  const { t } = useI18n();
  const reduced = useReducedMotion();
  const navigate = useViewTransitionNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  const viewMode: SkillsViewMode =
    searchParams.get('view') === 'proficiency' ? 'proficiency' : 'domain';

  const { containerRef, captureBeforeChange } = useFlipGroup(viewMode);
  const [selectedSkillId, setSelectedSkillId] = useState<string>('aws'); // AWS DVA-C02 default

  // Quadrant focus & auto-cycle (Cloudflare Radar Model usage style, interruptible + pauseable)
  const [activeZone, setActiveZone] = useState<QuadrantZone>('core-production');
  const [autoCycle, setAutoCycle] = useState<boolean>(() => !reduced);

  useEffect(() => {
    if (reduced || !autoCycle) return;
    const id = window.setInterval(() => {
      setActiveZone((prev) => {
        const idx = ZONE_ORDER.indexOf(prev);
        return ZONE_ORDER[(idx + 1) % ZONE_ORDER.length];
      });
    }, 4200);
    return () => window.clearInterval(id);
  }, [autoCycle, reduced]);

  const sortedByScore = useMemo(
    () => [...SKILLS].sort((a, b) => b.score - a.score),
    [],
  );

  const selectedSkill: SkillEntry =
    SKILLS.find((s) => s.id === selectedSkillId) ?? SKILLS[0];

  const switchView = (next: SkillsViewMode) => {
    if (next === viewMode) return;
    captureBeforeChange();
    const params = new URLSearchParams(searchParams);
    if (next === 'domain') params.delete('view');
    else params.set('view', 'proficiency');
    setSearchParams(params, { replace: true });
  };

  const onRoute = (e: MouseEvent<HTMLAnchorElement>, to: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    navigate(to);
  };

  return (
    <div className="container">
      <header className="page-header">
        <h1>{t({ vi: 'Ma trận Năng lực & Công nghệ', en: 'Capabilities & Technology Matrix' })}</h1>
        <p className="page-lead">
          {t({
            vi: 'Chuyển đổi giữa góc nhìn theo Lĩnh vực và Xếp hạng thực chiến (sử dụng hiệu ứng FLIP bằng Web Animations API). Nhấn vào từng công nghệ để xem dự án chứng minh thực tế.',
            en: 'Toggle between Domain grouping and Production Depth ranking via native Web Animations FLIP morphing. Select any skill to inspect its real project evidence.',
          })}
        </p>

        <div
          className="segmented"
          role="tablist"
          aria-label={t({ vi: 'Chế độ hiển thị kỹ năng', en: 'Skills layout mode' })}
          style={{ alignSelf: 'flex-start', marginTop: 6 }}
        >
          <button
            type="button"
            role="tab"
            className="segmented-btn"
            aria-selected={viewMode === 'domain'}
            onClick={() => switchView('domain')}
          >
            {t({ vi: 'Theo Lĩnh vực', en: 'By Domain' })}
          </button>
          <button
            type="button"
            role="tab"
            className="segmented-btn"
            aria-selected={viewMode === 'proficiency'}
            onClick={() => switchView('proficiency')}
          >
            {t({ vi: 'Độ sâu Thực chiến', en: 'By Production Depth' })}
          </button>
        </div>
      </header>

      {/* Active Skill Evidence Inspector */}
      <section
        className="panel"
        style={{ padding: '18px 22px', marginBottom: 24, display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}
        aria-live="polite"
      >
        <div style={{ minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, flexWrap: 'wrap' }}>
            <h2 style={{ fontSize: '1.18rem' }}>{selectedSkill.name}</h2>
            <span className="mono" style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--accent-1)' }}>
              {selectedSkill.score}/100
            </span>
          </div>
          <p style={{ fontSize: '0.9rem', marginTop: 4 }}>{t(selectedSkill.evidence)}</p>
        </div>

        {selectedSkill.projectSlugs.length > 0 && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {selectedSkill.projectSlugs.map((slug) => {
              const proj = getProjectBySlug(slug);
              if (!proj) return null;
              return (
                <Link
                  key={slug}
                  to={`/projects/${slug}`}
                  className="btn btn-secondary"
                  style={{ padding: '7px 14px', fontSize: '0.8rem' }}
                  onClick={(e) => onRoute(e, `/projects/${slug}`)}
                >
                  <span>{proj.name.split(' — ')[0]}</span>
                  <ArrowRight size={13} aria-hidden="true" />
                </Link>
              );
            })}
          </div>
        )}
      </section>

      {/* FLIP Animated Container */}
      <div ref={containerRef}>
        {viewMode === 'domain' ? (
          <div className="skills-domain-grid">
            {SKILL_DOMAINS.map((domain) => {
              const domainSkills = SKILLS.filter((s) => s.domain === domain.id);
              return (
                <section key={domain.id} className="domain-column">
                  <div>
                    <h3>{t(domain.label)}</h3>
                    <p style={{ fontSize: '0.86rem', marginTop: 4 }}>{t(domain.summary)}</p>
                  </div>
                  <div className="skill-chip-list">
                    {domainSkills.map((skill) => (
                      <button
                        key={skill.id}
                        type="button"
                        data-flip-id={skill.id}
                        className="skill-tile-btn"
                        aria-pressed={selectedSkillId === skill.id}
                        onClick={() => setSelectedSkillId(skill.id)}
                      >
                        <span>{skill.name}</span>
                        <span className="mono" style={{ fontSize: '0.74rem', opacity: 0.78 }}>
                          {skill.score}
                        </span>
                      </button>
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        ) : (
          <div className="proficiency-list">
            {sortedByScore.map((skill, idx) => (
              <button
                key={skill.id}
                type="button"
                data-flip-id={skill.id}
                className="proficiency-row"
                aria-pressed={selectedSkillId === skill.id}
                onClick={() => setSelectedSkillId(skill.id)}
              >
                <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>{skill.name}</span>
                <div className="bar-track" aria-hidden="true">
                  <div
                    className="bar-inner bar-fill"
                    style={{
                      width: `${skill.score}%`,
                      ['--bar-i' as string]: Math.min(idx, 12),
                      backgroundColor: idx % 3 === 1 ? 'var(--accent-2)' : 'var(--accent-1)',
                    }}
                  />
                </div>
                <span className="mono" style={{ fontSize: '0.82rem', textAlign: 'right', fontWeight: 600 }}>
                  {skill.score}%
                </span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Cloudflare Radar-Inspired Quadrant Scatter Plot */}
      <section className="section-block">
        <div className="section-head">
          <div>
            <h2>{t({ vi: 'Bản đồ phân bố thực chiến (4 góc phần tư)', en: 'Capability Quadrant Distribution' })}</h2>
            <p className="section-desc">
              {t({
                vi: 'Đối chiếu giữa tần suất sử dụng hàng ngày (trục ngang) và chiều sâu kiến trúc production (trục dọc).',
                en: 'Mapping daily delivery velocity (horizontal axis) against production architectural depth (vertical axis).',
              })}
            </p>
          </div>
          {!reduced && (
            <button
              type="button"
              className="btn btn-secondary"
              style={{ padding: '8px 14px', fontSize: '0.82rem' }}
              onClick={() => setAutoCycle((v) => !v)}
              aria-label={
                autoCycle
                  ? t({ vi: 'Tạm dừng tự động chuyển vùng', en: 'Pause quadrant auto-cycle' })
                  : t({ vi: 'Tiếp tục tự động chuyển vùng', en: 'Resume quadrant auto-cycle' })
              }
            >
              {autoCycle ? <Pause size={14} aria-hidden="true" /> : <Play size={14} aria-hidden="true" />}
              <span>{autoCycle ? t({ vi: 'Tạm dừng xoay vòng', en: 'Pause Cycle' }) : t({ vi: 'Tự động xoay vòng', en: 'Auto Cycle' })}</span>
            </button>
          )}
        </div>

        <div className="quadrant-layout">
          <div className="quadrant-svg-box">
            <svg
              viewBox="0 0 560 360"
              style={{ width: '100%', height: 'auto' }}
              role="img"
              aria-label={t({ vi: 'Biểu đồ 4 góc phần tư năng lực kỹ thuật', en: 'Four-quadrant technical capability chart' })}
            >
              {/* Subtle Quadrant Grid */}
              <rect x="44" y="26" width="496" height="294" fill="none" stroke="var(--border-subtle)" strokeWidth="1.2" />
              <line x1="292" y1="26" x2="292" y2="320" stroke="var(--border-strong)" strokeDasharray="4 4" />
              <line x1="44" y1="173" x2="540" y2="173" stroke="var(--border-strong)" strokeDasharray="4 4" />

              {/* Quadrant Corner Labels (above plot border so never overlapping dots) */}
              <text x="46" y="16" fill="var(--text-muted)" fontSize="10.5" fontFamily="var(--font-mono)">
                {t(QUADRANT_ZONES['cloud-ops'].title)}
              </text>
              <text x="538" y="16" textAnchor="end" fill="var(--accent-1)" fontSize="10.5" fontFamily="var(--font-mono)" fontWeight="600">
                {t(QUADRANT_ZONES['core-production'].title)}
              </text>
              <text x="54" y="310" fill="var(--text-muted)" fontSize="10.5" fontFamily="var(--font-mono)">
                {t(QUADRANT_ZONES['exploration'].title)}
              </text>
              <text x="530" y="310" textAnchor="end" fill="var(--text-muted)" fontSize="10.5" fontFamily="var(--font-mono)">
                {t(QUADRANT_ZONES['rapid-delivery'].title)}
              </text>

              {/* Axis captions */}
              <text x="292" y="348" textAnchor="middle" fill="var(--text-secondary)" fontSize="11" fontFamily="var(--font-mono)">
                {t({ vi: 'Tần suất sử dụng (Velocity) →', en: 'Daily Velocity →' })}
              </text>
              <text
                x="16"
                y="173"
                textAnchor="middle"
                fill="var(--text-secondary)"
                fontSize="11"
                fontFamily="var(--font-mono)"
                transform="rotate(-90 16 173)"
              >
                {t({ vi: 'Chiều sâu Production →', en: 'Production Depth →' })}
              </text>

              {/* Skill Dots */}
              {SKILLS.map((skill, idx) => {
                const cx = 44 + (skill.velocity / 100) * 496;
                const cy = 320 - (skill.depth / 100) * 294;
                const inActiveZone = skill.zone === activeZone;
                const isSelected = skill.id === selectedSkillId;
                const labelY = cy < 62 ? cy + 18 : cy - 11;

                return (
                  <g
                    key={skill.id}
                    className="dot-pop"
                    style={{
                      cursor: 'pointer',
                      opacity: inActiveZone || isSelected ? 1 : 0.25,
                      transition: 'opacity 260ms var(--ease-out)',
                      ['--dot-i' as string]: idx,
                    }}
                    role="button"
                    tabIndex={0}
                    aria-label={`${skill.name} (${skill.score}%)`}
                    onClick={() => {
                      setAutoCycle(false);
                      setActiveZone(skill.zone);
                      setSelectedSkillId(skill.id);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setAutoCycle(false);
                        setActiveZone(skill.zone);
                        setSelectedSkillId(skill.id);
                      }
                    }}
                  >
                    <circle
                      cx={cx}
                      cy={cy}
                      r={isSelected ? 8.5 : inActiveZone ? 6.5 : 5}
                      fill={isSelected ? 'var(--accent-1)' : inActiveZone ? 'var(--accent-2)' : 'var(--text-muted)'}
                      stroke="var(--bg-base)"
                      strokeWidth="1.5"
                    />
                    {(inActiveZone || isSelected) && (
                      <text
                        x={cx}
                        y={labelY}
                        textAnchor={cx > 450 ? 'end' : cx < 110 ? 'start' : 'middle'}
                        fill="var(--text-primary)"
                        fontSize="10.5"
                        fontFamily="var(--font-mono)"
                        fontWeight={isSelected ? '700' : '500'}
                      >
                        {skill.name.split(' ')[0].replace(/,$/, '')}
                      </text>
                    )}
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="quadrant-takeaway">
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {ZONE_ORDER.map((z) => (
                <button
                  key={z}
                  type="button"
                  className="chip"
                  style={{
                    backgroundColor: activeZone === z ? 'var(--accent-1)' : undefined,
                    color: activeZone === z ? 'var(--text-on-accent)' : undefined,
                    borderColor: activeZone === z ? 'var(--accent-1)' : undefined,
                  }}
                  onClick={() => {
                    setAutoCycle(false);
                    setActiveZone(z);
                  }}
                >
                  {t(QUADRANT_ZONES[z].title)}
                </button>
              ))}
            </div>

            <div>
              <h3 style={{ fontSize: '1.25rem' }}>{t(QUADRANT_ZONES[activeZone].title)}</h3>
              <p style={{ fontSize: '0.92rem', marginTop: 8 }}>{t(QUADRANT_ZONES[activeZone].note)}</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 16 }}>
                {SKILLS.filter((s) => s.zone === activeZone).map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    className="skill-tile-btn"
                    style={{ padding: '6px 10px', fontSize: '0.8rem' }}
                    aria-pressed={selectedSkillId === s.id}
                    onClick={() => setSelectedSkillId(s.id)}
                  >
                    {s.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="mono" style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
              {t({
                vi: 'Nhấn vào chấm tròn bất kỳ để khóa góc phần tư và xem dự án liên quan.',
                en: 'Select any node to lock the quadrant and inspect linked projects.',
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
