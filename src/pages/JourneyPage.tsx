import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink, Pause, Play, RotateCcw } from 'lucide-react';
import { JOURNEY_MILESTONES } from '../data/journey';
import { PROFILE } from '../data/profile';
import { useI18n } from '../hooks/useI18n';
import { useReducedMotion, useViewTransitionNavigate } from '../hooks/useMotion';

const CYCLE_DURATION_MS = 12000;

export function JourneyPage() {
  const { t } = useI18n();
  const reduced = useReducedMotion();
  const navigate = useViewTransitionNavigate();

  const [activeIndex, setActiveIndex] = useState<number>(JOURNEY_MILESTONES.length - 1);
  const [progress, setProgress] = useState<number>(1);
  const [playing, setPlaying] = useState<boolean>(false);
  const progressRef = useRef<number>(1);

  useEffect(() => {
    if (!playing || reduced) return;
    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = now - lastTime;
      lastTime = now;
      let next = progressRef.current + dt / CYCLE_DURATION_MS;
      if (next >= 1) {
        next = 1;
        progressRef.current = 1;
        setProgress(1);
        setActiveIndex(JOURNEY_MILESTONES.length - 1);
        setPlaying(false);
        return;
      }
      progressRef.current = next;
      setProgress(next);
      const idx = Math.min(
        JOURNEY_MILESTONES.length - 1,
        Math.floor(next * JOURNEY_MILESTONES.length),
      );
      setActiveIndex(idx);
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [playing, reduced]);

  const selectStop = (index: number) => {
    setPlaying(false);
    setActiveIndex(index);
    const ratio = index / (JOURNEY_MILESTONES.length - 1);
    progressRef.current = ratio;
    setProgress(ratio);
  };

  const togglePlay = () => {
    if (reduced) return;
    if (!playing && progressRef.current >= 0.99) {
      progressRef.current = 0;
      setProgress(0);
      setActiveIndex(0);
    }
    setPlaying((p) => !p);
  };

  const resetTimeline = () => {
    setPlaying(false);
    progressRef.current = 0;
    setProgress(0);
    setActiveIndex(0);
  };

  const current = JOURNEY_MILESTONES[activeIndex] ?? JOURNEY_MILESTONES[0];

  const onRoute = (e: MouseEvent<HTMLAnchorElement>, to: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    navigate(to);
  };

  return (
    <div className="container">
      <header className="page-header">
        <h1>{t({ vi: 'Hành trình, Kinh nghiệm & Chứng chỉ', en: 'Journey, Experience & Credentials' })}</h1>
        <p className="page-lead">
          {t({
            vi: 'Từ những dòng code nền tảng tại Đại học FPT Cần Thơ đến kỳ thực tập AWS Cloud tại Rikkeisoft HCM, chứng chỉ AWS DVA-C02 và đồ án tốt nghiệp FHub.',
            en: 'From computer science foundations at FPT University Can Tho to AWS cloud engineering at Rikkeisoft HCM, AWS DVA-C02 certification, and FHub capstone delivery.',
          })}
        </p>
      </header>

      {/* Cloudflare Radar-style Interactive Timeline Scrubber */}
      <section className="scrubber-shell" aria-label={t({ vi: 'Thanh dòng thời gian tương tác', en: 'Interactive timeline scrubber' })}>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
          <div className="mono" style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--accent-1)' }}>
            2022 ────────── 2026 · {current.period}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            {!reduced && (
              <button type="button" className="btn btn-primary" style={{ padding: '7px 14px', fontSize: '0.82rem' }} onClick={togglePlay}>
                {playing ? <Pause size={14} aria-hidden="true" /> : <Play size={14} aria-hidden="true" />}
                <span>{playing ? t({ vi: 'Tạm dừng', en: 'Pause' }) : t({ vi: 'Chạy dòng thời gian', en: 'Play Timeline' })}</span>
              </button>
            )}
            <button
              type="button"
              className="btn btn-ghost"
              style={{ padding: '7px 10px' }}
              onClick={resetTimeline}
              aria-label={t({ vi: 'Quay về mốc 2022', en: 'Reset timeline to 2022' })}
            >
              <RotateCcw size={15} aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="scrubber-track-wrap">
          <div className="scrubber-rail" aria-hidden="true">
            <div
              className="scrubber-progress"
              style={{ transform: `scaleX(${Math.max(0.04, progress)})` }}
            />
          </div>

          <div className="scrubber-stops">
            {JOURNEY_MILESTONES.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                className="scrubber-stop-btn"
                aria-pressed={activeIndex === idx}
                onClick={() => selectStop(idx)}
              >
                <span className="mono" style={{ fontSize: '0.78rem', fontWeight: 700 }}>
                  {item.yearLabel}
                </span>
                <span style={{ fontSize: '0.82rem', fontWeight: 600, lineHeight: 1.3 }}>
                  {t(item.title)}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Active Milestone Narrative Card */}
        <article
          style={{
            paddingTop: 20,
            borderTop: 'var(--border-width) solid var(--border-subtle)',
            display: 'flex',
            flexDirection: 'column',
            gap: 14,
          }}
          aria-live="polite"
        >
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', justifyContent: 'space-between', gap: 10 }}>
            <h2 style={{ fontSize: '1.45rem' }}>{t(current.title)}</h2>
            <span className="mono" style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
              {current.period}
            </span>
          </div>
          <div style={{ fontWeight: 600, color: 'var(--accent-2)', fontSize: '0.94rem' }}>
            {t(current.organization)}
          </div>
          <p style={{ fontSize: '0.98rem', lineHeight: 1.65 }}>{t(current.summary)}</p>

          <ul className="bullet-list" style={{ fontSize: '0.92rem' }}>
            {current.outcomes.map((out, i) => (
              <li key={i}>{t(out)}</li>
            ))}
          </ul>

          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 14, marginTop: 6 }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {current.tags.map((tag) => (
                <span key={tag} className="chip">
                  {tag}
                </span>
              ))}
            </div>
            {current.linkedRoute && (
              <Link
                to={current.linkedRoute}
                className="btn btn-secondary"
                style={{ padding: '8px 14px', fontSize: '0.84rem' }}
                onClick={(e) => onRoute(e, current.linkedRoute!)}
              >
                <span>{t({ vi: 'Xem kiến trúc dự án', en: 'Inspect Project Case Study' })}</span>
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            )}
          </div>
        </article>
      </section>

      {/* Certifications & Education Split */}
      <section className="section-block cert-split">
        <div className="cert-card">
          <img
            src={PROFILE.certification.badgeSrc}
            alt="AWS Certified Developer – Associate Badge"
            width={118}
            height={118}
            loading="lazy"
            style={{ width: 118, height: 118, objectFit: 'contain', flexShrink: 0 }}
          />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, flex: '1 1 220px' }}>
            <h2 style={{ fontSize: '1.28rem' }}>{PROFILE.certification.title}</h2>
            <div className="mono" style={{ fontSize: '0.82rem', color: 'var(--accent-1)', fontWeight: 600 }}>
              {PROFILE.certification.code} · {PROFILE.certification.issuedDate}
            </div>
            <p style={{ fontSize: '0.88rem' }}>{PROFILE.certification.issuer}</p>
            <div style={{ marginTop: 6 }}>
              <a
                href={PROFILE.certification.verifyUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary"
                style={{ padding: '8px 16px', fontSize: '0.84rem' }}
              >
                <span>{t({ vi: 'Xác thực trên Credly', en: 'Verify on Credly' })}</span>
                <ExternalLink size={14} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="panel" style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div>
            <h2 style={{ fontSize: '1.24rem' }}>{t({ vi: 'Học vấn & Ngoại ngữ', en: 'Education & Languages' })}</h2>
            <p style={{ fontSize: '0.92rem', marginTop: 6, color: 'var(--text-primary)', fontWeight: 600 }}>
              {t(PROFILE.university)}
            </p>
            <p style={{ fontSize: '0.86rem', marginTop: 4 }}>
              {t({
                vi: 'Học phần trọng tâm: Cấu trúc dữ liệu & Giải thuật, Kiến trúc hệ thống, Lập trình hướng đối tượng, Thiết kế Cơ sở dữ liệu.',
                en: 'Core coursework: Data Structures & Algorithms, System Architecture, Object-Oriented Programming, Database Design.',
              })}
            </p>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {PROFILE.languages.map((l) => (
              <span key={l.name.en} className="chip">
                <strong>{t(l.name)}:</strong> {t(l.level)}
              </span>
            ))}
          </div>

          <div style={{ paddingTop: 12, borderTop: 'var(--border-width) solid var(--border-subtle)' }}>
            <div className="mono" style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
              GitHub Achievements ({PROFILE.githubStats.plan})
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 8 }}>
              {PROFILE.githubStats.achievements.map((a) => (
                <span key={a} className="chip">
                  {a}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
