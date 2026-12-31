import { type MouseEvent } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ExternalLink } from 'lucide-react';
import { getProjectBySlug, PROJECTS } from '../data/projects';
import { useI18n } from '../hooks/useI18n';
import { useViewTransitionNavigate } from '../hooks/useMotion';
import { ArchitectureDiagram } from '../components/ArchitectureDiagram';
import { BenchmarkPanel } from '../components/BenchmarkPanel';

export function ProjectDetailPage() {
  const { slug = '' } = useParams();
  const { t } = useI18n();
  const navigate = useViewTransitionNavigate();
  const project = getProjectBySlug(slug);

  const onRoute = (e: MouseEvent<HTMLAnchorElement>, to: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    navigate(to);
  };

  if (!project) {
    return (
      <div className="container">
        <header className="page-header">
          <h1>{t({ vi: 'Không tìm thấy dự án', en: 'Project Not Found' })}</h1>
          <p className="page-lead">
            {t({
              vi: 'Đường dẫn dự án bạn truy cập không tồn tại. Quay lại danh sách để chọn dự án hợp lệ.',
              en: 'The requested project slug does not exist. Return to the directory to explore available case studies.',
            })}
          </p>
          <div style={{ marginTop: 12 }}>
            <Link to="/projects" className="btn btn-primary" onClick={(e) => onRoute(e, '/projects')}>
              <ArrowLeft size={15} aria-hidden="true" />
              <span>{t({ vi: 'Về trang Dự án', en: 'Back to Projects' })}</span>
            </Link>
          </div>
        </header>
      </div>
    );
  }

  const currentIndex = PROJECTS.findIndex((p) => p.slug === project.slug);
  const prevProj = PROJECTS[(currentIndex - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProj = PROJECTS[(currentIndex + 1) % PROJECTS.length];

  return (
    <div className="container">
      <div style={{ marginBottom: 20 }}>
        <Link
          to="/projects"
          className="btn btn-ghost"
          style={{ paddingLeft: 0 }}
          onClick={(e) => onRoute(e, '/projects')}
        >
          <ArrowLeft size={15} aria-hidden="true" />
          <span>{t({ vi: 'Tất cả dự án', en: 'All Projects' })}</span>
        </Link>
      </div>

      <header className="page-header">
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
          <span className="mono" style={{ fontSize: '0.84rem', color: 'var(--accent-1)', fontWeight: 600 }}>
            {project.period}
          </span>
          <span style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
            {t(project.organization)}
          </span>
        </div>

        <h1>{project.name}</h1>

        <p style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--text-primary)' }}>
          {t(project.role)}
        </p>

        <p className="page-lead">{t(project.overview)}</p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 6 }}>
          {project.links.map((lk, idx) => (
            <a
              key={lk.href}
              href={lk.href}
              target="_blank"
              rel="noreferrer"
              className={idx === 0 ? 'btn btn-primary' : 'btn btn-secondary'}
            >
              <span>{t(lk.label)}</span>
              <ExternalLink size={14} aria-hidden="true" />
            </a>
          ))}
        </div>

        <div className="detail-meta-grid">
          {project.metrics.map((m) => (
            <div key={m.label.en} className="metric-mini-box">
              <div className="mono" style={{ fontWeight: 700, fontSize: '1.25rem', color: 'var(--accent-1)' }}>
                {m.value}
              </div>
              <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginTop: 4 }}>
                {t(m.label)}
              </div>
            </div>
          ))}
        </div>
      </header>

      {/* Interactive SVG Architecture Diagram */}
      {project.architecture && (
        <section style={{ marginBottom: 48 }}>
          <ArchitectureDiagram architecture={project.architecture} />
        </section>
      )}

      {/* Production k6 Load Test & Resource Telemetry */}
      {project.benchmark && (
        <div style={{ marginBottom: 48 }}>
          <BenchmarkPanel benchmark={project.benchmark} />
        </div>
      )}

      {/* Detailed Engineering Highlights + Architectural Decisions */}
      <section className="detail-two-col">
        <div>
          <h2 style={{ marginBottom: 18 }}>
            {t({ vi: 'Đóng góp kỹ thuật trực tiếp', en: 'Direct Engineering Contributions' })}
          </h2>
          <ul className="bullet-list" style={{ fontSize: '0.96rem', lineHeight: 1.65 }}>
            {project.highlights.map((item, idx) => (
              <li key={idx}>{t(item)}</li>
            ))}
          </ul>

          <div style={{ marginTop: 32 }}>
            <h3 style={{ marginBottom: 14 }}>
              {t({ vi: 'Công nghệ sử dụng', en: 'Technology Stack' })}
            </h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {project.techStack.map((tech) => (
                <span key={tech} className="chip">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div>
          <h2 style={{ marginBottom: 18 }}>
            {t({ vi: 'Bài toán & Quyết định Kiến trúc', en: 'Engineering Trade-Offs & Solutions' })}
          </h2>
          <div className="decision-stack">
            {project.decisions.map((d, idx) => (
              <div key={idx} className="decision-box">
                <div>
                  <strong style={{ fontSize: '0.86rem', color: 'var(--accent-1)' }}>
                    {t({ vi: 'Thách thức', en: 'Challenge' })}
                  </strong>
                  <p style={{ fontSize: '0.92rem', marginTop: 4 }}>{t(d.problem)}</p>
                </div>
                <div style={{ paddingTop: 10, borderTop: 'var(--border-width) solid var(--border-subtle)' }}>
                  <strong style={{ fontSize: '0.86rem', color: 'var(--accent-2)' }}>
                    {t({ vi: 'Giải pháp đã triển khai', en: 'Implemented Solution' })}
                  </strong>
                  <p style={{ fontSize: '0.92rem', marginTop: 4 }}>{t(d.solution)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Post-Defense AI Upgrades / Architectural Evolution Phases */}
      {project.upgrades && project.upgrades.length > 0 && (
        <section className="section-block">
          <div className="section-head">
            <div>
              <h2>
                {project.upgradesHeading
                  ? t(project.upgradesHeading)
                  : t({ vi: 'Nâng cấp & Giai đoạn Nổi bật', en: 'Key Upgrades & Evolution Phases' })}
              </h2>
              {project.upgradesSubtitle && (
                <p className="section-desc">{t(project.upgradesSubtitle)}</p>
              )}
            </div>
          </div>

          <div className="upgrades-grid">
            {project.upgrades.map((mod) => (
              <article key={mod.title.en} className="upgrade-card">
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <span className="mono upgrade-badge">{mod.badge}</span>
                  <h3 style={{ fontSize: '1.12rem' }}>{t(mod.title)}</h3>
                  <p style={{ fontSize: '0.9rem', lineHeight: 1.6 }}>{t(mod.summary)}</p>
                  <ul className="bullet-list" style={{ fontSize: '0.88rem', lineHeight: 1.58, marginTop: 4 }}>
                    {mod.details.map((d, i) => (
                      <li key={i}>{t(d)}</li>
                    ))}
                  </ul>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 14 }}>
                  {mod.tags.map((tag) => (
                    <span key={tag} className="chip">
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Previous / Next Case Study Navigation */}
      <nav className="detail-pager" aria-label={t({ vi: 'Điều hướng dự án', en: 'Project navigation' })}>
        <Link
          to={`/projects/${prevProj.slug}`}
          className="btn btn-secondary"
          onClick={(e) => onRoute(e, `/projects/${prevProj.slug}`)}
        >
          <ArrowLeft size={15} aria-hidden="true" />
          <span>{prevProj.name}</span>
        </Link>
        <Link
          to={`/projects/${nextProj.slug}`}
          className="btn btn-secondary"
          onClick={(e) => onRoute(e, `/projects/${nextProj.slug}`)}
        >
          <span>{nextProj.name}</span>
          <ArrowRight size={15} aria-hidden="true" />
        </Link>
      </nav>
    </div>
  );
}
