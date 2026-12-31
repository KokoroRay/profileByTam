import { type MouseEvent } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, ExternalLink, X } from 'lucide-react';
import {
  OTHER_REPOS,
  OUTSOURCE_PROJECTS,
  PROJECT_CATEGORIES,
  PROJECTS,
  type ProjectCategory,
} from '../data/projects';
import { useI18n } from '../hooks/useI18n';
import { useRevealRef, useViewTransitionNavigate } from '../hooks/useMotion';

export function ProjectsPage() {
  const { t } = useI18n();
  const navigate = useViewTransitionNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const otherRef = useRevealRef<HTMLElement>();

  const rawCat = searchParams.get('category') as ProjectCategory | null;
  const activeCategory: ProjectCategory =
    rawCat && PROJECT_CATEGORIES.some((c) => c.id === rawCat) ? rawCat : 'all';

  const filtered =
    activeCategory === 'all'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  const selectedSlug = searchParams.get('selected');
  const selectedProject =
    filtered.find((p) => p.slug === selectedSlug) ??
    (selectedSlug === '' ? null : filtered[0] ?? null);

  const boardOpen = Boolean(selectedProject);

  const setCategory = (cat: ProjectCategory) => {
    const next = new URLSearchParams(searchParams);
    if (cat === 'all') next.delete('category');
    else next.set('category', cat);
    next.delete('selected');
    setSearchParams(next, { replace: true });
  };

  const toggleSelect = (slug: string) => {
    const next = new URLSearchParams(searchParams);
    if (selectedProject?.slug === slug) {
      next.set('selected', '');
    } else {
      next.set('selected', slug);
    }
    setSearchParams(next, { replace: true });
  };

  const onRoute = (e: MouseEvent<HTMLAnchorElement>, to: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    navigate(to);
  };

  return (
    <div className="container">
      <header className="page-header">
        <h1>{t({ vi: 'Dự án & Kiến trúc Hệ thống', en: 'Projects & System Architectures' })}</h1>
        <p className="page-lead">
          {t({
            vi: 'Chọn bất kỳ dự án nào bên dưới để bung bảng xem nhanh kiến trúc, thông số triển khai và mở trang phân tích chi tiết kèm sơ đồ tương tác.',
            en: 'Select any project below to expand its live architectural summary and jump into full interactive case studies.',
          })}
        </p>

        <div
          className="segmented"
          role="tablist"
          aria-label={t({ vi: 'Lọc dự án theo nhóm', en: 'Filter projects by category' })}
          style={{ flexWrap: 'wrap', alignSelf: 'flex-start', marginTop: 6 }}
        >
          {PROJECT_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              className="segmented-btn"
              aria-selected={activeCategory === cat.id}
              onClick={() => setCategory(cat.id)}
            >
              {t(cat.label)}
            </button>
          ))}
        </div>
      </header>

      {/* Cloudflare Radar-style CSS Grid Split Expansion Board */}
      <section aria-label={t({ vi: 'Danh sách dự án chính', en: 'Flagship project board' })}>
        <div className="split-board" data-open={boardOpen ? 'true' : 'false'}>
          <div className="project-roster">
            {filtered.map((proj) => {
              const isSelected = selectedProject?.slug === proj.slug;
              return (
                <button
                  key={proj.slug}
                  type="button"
                  className="project-row-btn interactive-row"
                  data-active={isSelected ? 'true' : 'false'}
                  aria-expanded={isSelected}
                  onClick={() => toggleSelect(proj.slug)}
                >
                  <div className="project-row-top row-shift">
                    <h2 style={{ fontSize: '1.16rem' }}>{proj.name}</h2>
                    <span className="mono" style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                      {proj.period}
                    </span>
                  </div>
                  <div className="row-shift" style={{ fontSize: '0.84rem', fontWeight: 600, color: 'var(--accent-1)' }}>
                    {t(proj.role)}
                  </div>
                  <p className="row-shift" style={{ fontSize: '0.88rem', lineHeight: 1.55 }}>
                    {t(proj.summary)}
                  </p>
                  <div className="row-shift" style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 4 }}>
                    {proj.techStack.slice(0, 5).map((tech) => (
                      <span key={tech} className="chip">
                        {tech}
                      </span>
                    ))}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="split-board-preview">
            {selectedProject && (
              <div className="split-board-preview-inner project-preview-panel">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 }}>
                  <div>
                    <h2 style={{ fontSize: '1.35rem' }}>{selectedProject.name}</h2>
                    <p style={{ fontSize: '0.86rem', marginTop: 4, color: 'var(--text-muted)' }}>
                      {t(selectedProject.organization)}
                    </p>
                  </div>
                  <button
                    type="button"
                    className="btn-ghost"
                    style={{ padding: 6 }}
                    onClick={() => toggleSelect(selectedProject.slug)}
                    aria-label={t({ vi: 'Thu gọn khung xem nhanh', en: 'Collapse preview pane' })}
                  >
                    <X size={17} aria-hidden="true" />
                  </button>
                </div>

                <div className="metric-mini-row">
                  {selectedProject.metrics.map((m) => (
                    <div key={m.label.en} className="metric-mini-box">
                      <div className="mono" style={{ fontWeight: 700, fontSize: '1.05rem', color: 'var(--accent-1)' }}>
                        {m.value}
                      </div>
                      <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)', marginTop: 2 }}>
                        {t(m.label)}
                      </div>
                    </div>
                  ))}
                </div>

                <ul className="bullet-list" style={{ fontSize: '0.9rem' }}>
                  {selectedProject.highlights.slice(0, 3).map((hl, idx) => (
                    <li key={idx}>{t(hl)}</li>
                  ))}
                </ul>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, paddingTop: 6 }}>
                  <Link
                    to={`/projects/${selectedProject.slug}`}
                    className="btn btn-primary"
                    onClick={(e) => onRoute(e, `/projects/${selectedProject.slug}`)}
                  >
                    <span>
                      {selectedProject.architecture
                        ? t({ vi: 'Mở Case Study & Sơ đồ Kiến trúc', en: 'Open Case Study & Architecture' })
                        : t({ vi: 'Mở Case Study chi tiết', en: 'Open Full Case Study' })}
                    </span>
                    <ArrowRight size={15} aria-hidden="true" />
                  </Link>

                  {selectedProject.links.map((lk) => (
                    <a
                      key={lk.href}
                      href={lk.href}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-secondary"
                    >
                      <span>{t(lk.label)}</span>
                      <ExternalLink size={14} aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Dedicated Outsource & Client Projects */}
      <section className="section-block" aria-label={t({ vi: 'Dự án Outsource thực tế', en: 'Outsource Projects' })}>
        <div className="section-head">
          <div>
            <h2>{t({ vi: 'Dự án Outsource Thực tế', en: 'Outsource Projects' })}</h2>
            <p className="section-desc">
              {t({
                vi: 'Các sản phẩm web phát triển độc lập hoặc theo đơn đặt hàng bên ngoài, triển khai chạy thực tế kèm mã nguồn công khai.',
                en: 'Client and external web systems delivered to live production with public repositories.',
              })}
            </p>
          </div>
        </div>

        <div className="outsource-grid">
          {OUTSOURCE_PROJECTS.map((item) => (
            <article key={item.id} className="outsource-card">
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', justifyContent: 'space-between', gap: 8 }}>
                  <h3 style={{ fontSize: '1.18rem' }}>{item.name}</h3>
                  <span className="mono" style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                    {item.period}
                  </span>
                </div>
                <div style={{ fontSize: '0.84rem', fontWeight: 600, color: 'var(--accent-1)' }}>
                  {t(item.role)}
                </div>
                <p style={{ fontSize: '0.9rem', lineHeight: 1.6 }}>{t(item.summary)}</p>
                <ul className="bullet-list" style={{ fontSize: '0.87rem', lineHeight: 1.56, marginTop: 4 }}>
                  {item.highlights.map((hl, idx) => (
                    <li key={idx}>{t(hl)}</li>
                  ))}
                </ul>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginTop: 14 }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {item.techStack.map((tech) => (
                    <span key={tech} className="chip">
                      {tech}
                    </span>
                  ))}
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                  {item.liveHref && (
                    <a
                      href={item.liveHref}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-primary"
                      style={{ padding: '8px 15px', fontSize: '0.84rem' }}
                    >
                      <span>{t({ vi: 'Mở Live Demo', en: 'Open Live Demo' })}</span>
                      <ExternalLink size={14} aria-hidden="true" />
                    </a>
                  )}
                  <a
                    href={item.repoHref}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-secondary"
                    style={{ padding: '8px 15px', fontSize: '0.84rem' }}
                  >
                    <span>GitHub</span>
                    <ExternalLink size={14} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Additional Verified GitHub Repositories */}
      <section ref={otherRef} className="section-block">
        <div className="section-head">
          <div>
            <h2>{t({ vi: 'Các kho mã nguồn chọn lọc khác trên GitHub', en: 'Other Selected GitHub Repositories' })}</h2>
            <p className="section-desc">
              {t({
                vi: 'Trích từ 28 kho công khai trên tài khoản @KokoroRay.',
                en: 'Curated from 28 public repositories under @KokoroRay.',
              })}
            </p>
          </div>
          <a
            href="https://github.com/KokoroRay?tab=repositories"
            target="_blank"
            rel="noreferrer"
            className="btn btn-secondary"
          >
            <span>{t({ vi: 'Xem đủ 28 repos', en: 'View all 28 repos' })}</span>
            <ExternalLink size={14} aria-hidden="true" />
          </a>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table className="repo-table">
            <thead>
              <tr>
                <th>{t({ vi: 'Kho lưu trữ', en: 'Repository' })}</th>
                <th>{t({ vi: 'Ngôn ngữ', en: 'Language' })}</th>
                <th>{t({ vi: 'Mô tả', en: 'Summary' })}</th>
                <th>{t({ vi: 'Liên kết', en: 'Link' })}</th>
              </tr>
            </thead>
            <tbody>
              {OTHER_REPOS.map((repo) => (
                <tr key={repo.name}>
                  <td style={{ fontWeight: 700, fontFamily: 'var(--font-display)', whiteSpace: 'nowrap' }}>
                    <span translate="no">{repo.name}</span>
                  </td>
                  <td className="mono" style={{ fontSize: '0.82rem', color: 'var(--accent-2)', whiteSpace: 'nowrap' }}>
                    {repo.language}
                  </td>
                  <td style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{t(repo.summary)}</td>
                  <td style={{ whiteSpace: 'nowrap' }}>
                    <a
                      href={repo.href}
                      target="_blank"
                      rel="noreferrer"
                      style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: '0.84rem', fontWeight: 600, color: 'var(--accent-1)' }}
                    >
                      <span>GitHub</span>
                      <ExternalLink size={13} aria-hidden="true" />
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
