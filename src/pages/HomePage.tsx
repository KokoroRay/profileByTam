import { type MouseEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { PROJECTS } from '../data/projects';
import { useI18n } from '../hooks/useI18n';
import { usePreferences } from '../hooks/usePreferences';
import { useRevealRef, useViewTransitionNavigate } from '../hooks/useMotion';
import { HeroCanvas } from '../components/HeroCanvas';
import { ChapterCards } from '../components/ChapterCards';
import { assetUrl } from '../lib/assetUrl';

export function HomePage() {
  const { t } = useI18n();
  const { avatarMode } = usePreferences();
  const navigate = useViewTransitionNavigate();
  const chaptersRef = useRevealRef<HTMLElement>();
  const spotlightRef = useRevealRef<HTMLElement>();

  const onRoute = (e: MouseEvent<HTMLAnchorElement>, to: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    navigate(to);
  };

  const featuredProjects = PROJECTS.slice(0, 4);
  const userAvatarSrc =
    avatarMode === 'elaina'
      ? assetUrl('assets/avatar-elaina.png')
      : assetUrl('assets/avatar-tam.jpg');

  return (
    <div className="container">
      {/* First Viewport: Clear 3-second positioning + Dual-World Hero Canvas */}
      <section aria-label={t({ vi: 'Giới thiệu tổng quan', en: 'Overview' })}>
        <div className="home-intro-grid">
          <div>
            <h1>{t(PROFILE.headline)}</h1>
            <p className="page-lead" style={{ marginTop: 16 }}>
              {t(PROFILE.subheadline)}
            </p>
            <div className="home-actions">
              <Link
                to="/projects"
                className="btn btn-primary"
                onClick={(e) => onRoute(e, '/projects')}
              >
                <span>{t({ vi: 'Khám phá dự án', en: 'Explore Projects' })}</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link
                to="/contact"
                className="btn btn-secondary"
                onClick={(e) => onRoute(e, '/contact')}
              >
                <span>{t({ vi: 'Liên hệ công việc', en: 'Contact Me' })}</span>
              </Link>
            </div>
          </div>

          <div className="home-side-note">
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <img
                src={userAvatarSrc}
                alt={t({ vi: 'Ảnh đại diện Nguyễn Minh Tâm', en: 'Portrait of Nguyen Minh Tam' })}
                width={48}
                height={48}
                className="side-note-avatar"
              />
              <div>
                <div style={{ fontWeight: 700, fontFamily: 'var(--font-display)', fontSize: '1.02rem' }}>
                  {PROFILE.fullName} · {PROFILE.alias}
                </div>
                <div style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
                  {t(PROFILE.role)}
                </div>
              </div>
            </div>
            <div className="mono" style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
              {t(PROFILE.location)}
            </div>
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: 8,
                paddingTop: 6,
                borderTop: 'var(--border-width) solid var(--border-subtle)',
              }}
            >
              <a
                href={PROFILE.fhubUrl}
                target="_blank"
                rel="noreferrer"
                className="chip"
                style={{ textDecoration: 'none' }}
              >
                <span>fhub.com.vn</span>
                <ExternalLink size={12} aria-hidden="true" />
              </a>
              <a
                href={PROFILE.fhubOpsUrl}
                target="_blank"
                rel="noreferrer"
                className="chip"
                style={{ textDecoration: 'none' }}
              >
                <span>ops.fhub.com.vn</span>
                <ExternalLink size={12} aria-hidden="true" />
              </a>
              <a
                href="https://github.com/KokoroRay"
                target="_blank"
                rel="noreferrer"
                className="chip"
                style={{ textDecoration: 'none' }}
              >
                <span>@KokoroRay</span>
                <ExternalLink size={12} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <HeroCanvas />

        {/* Verified Proof Strip linking to dedicated pages */}
        <div className="snapshot-strip" aria-label={t({ vi: 'Chỉ số tổng quan', en: 'Verified metrics' })}>
          {PROFILE.snapshots.map((item) => (
            <Link
              key={item.id}
              to={item.route}
              className="snapshot-cell"
              onClick={(e) => onRoute(e, item.route)}
            >
              <span className="snapshot-value tabular">{item.value}</span>
              <span style={{ fontWeight: 600, fontSize: '0.92rem' }}>{t(item.label)}</span>
              <span className="mono" style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                {t(item.detail)}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Multi-Page Chapter Directory */}
      <section ref={chaptersRef} className="section-block">
        <div className="section-head">
          <div>
            <h2>{t({ vi: 'Các chuyên mục độc lập', en: 'Dedicated Sections' })}</h2>
            <p className="section-desc">
              {t({
                vi: 'Mỗi mục được tách thành một trang riêng với dữ liệu, biểu đồ và luồng tương tác chuyên biệt thay vì dồn chung vào một trang cuộn dài.',
                en: 'Each topic lives on its own route with purpose-built visualizations and interactions rather than a single crowded scroll.',
              })}
            </p>
          </div>
        </div>
        <ChapterCards />
      </section>

      {/* Flagship Work Spotlight */}
      <section ref={spotlightRef} className="section-block">
        <div className="section-head">
          <div>
            <h2>{t({ vi: 'Hệ thống trọng điểm', en: 'Flagship Systems' })}</h2>
            <p className="section-desc">
              {t({
                vi: '4 hệ thống trọng điểm xuyên suốt các mảng Kubernetes/AI RAG, AWS Enterprise Multi-AZ, K3s Microservices và AWS Serverless Go.',
                en: 'Four flagship systems spanning Kubernetes/AI RAG, AWS Enterprise Multi-AZ, K3s Microservices, and AWS Serverless Go.',
              })}
            </p>
          </div>
          <Link
            to="/projects"
            className="btn btn-secondary"
            onClick={(e) => onRoute(e, '/projects')}
          >
            <span>{t({ vi: 'Xem tất cả dự án', en: 'All Projects' })}</span>
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>

        <div className="spotlight-list">
          {featuredProjects.map((proj) => (
            <Link
              key={proj.slug}
              to={`/projects/${proj.slug}`}
              className="spotlight-item interactive-row"
              onClick={(e) => onRoute(e, `/projects/${proj.slug}`)}
            >
              <span className="mono" style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                {proj.period}
              </span>
              <div className="row-shift" style={{ minWidth: 0 }}>
                <h3 style={{ fontSize: '1.14rem' }}>{proj.name}</h3>
                <p style={{ fontSize: '0.9rem', marginTop: 4 }}>{t(proj.summary)}</p>
              </div>
              <span className="mono" style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--accent-1)', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <span>{t({ vi: 'Case Study', en: 'Case Study' })}</span>
                <ArrowRight size={14} aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
