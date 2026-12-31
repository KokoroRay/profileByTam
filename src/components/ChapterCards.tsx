import { type MouseEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useI18n, type Bilingual } from '../hooks/useI18n';
import { useViewTransitionNavigate } from '../hooks/useMotion';
import { OUTSOURCE_PROJECTS, PROJECTS } from '../data/projects';

interface ChapterDef {
  to: string;
  spanWide?: boolean;
  title: Bilingual;
  description: Bilingual;
  cta: Bilingual;
  kind: 'projects' | 'skills' | 'journey' | 'about' | 'contact';
}

const CHAPTERS: ChapterDef[] = [
  {
    to: '/projects',
    spanWide: true,
    title: { vi: 'Dự án & Kiến trúc Hệ thống', en: 'Projects & System Architectures' },
    description: {
      vi: 'Khám phá FHub (8 microservices trên Kubernetes + Proxmox VE & AI RAG), LMS Rikkeisoft trên AWS Multi-AZ, BioPestControl (K3s + HPA), OrchaWeb (AWS Serverless Go) và các dự án outsource kèm sơ đồ SVG tương tác.',
      en: 'Inspect FHub (8 microservices on Kubernetes + Proxmox VE & AI RAG), Rikkeisoft AWS Multi-AZ LMS, BioPestControl (K3s + HPA), OrchaWeb (AWS Serverless Go), and outsource projects with interactive SVG topologies.',
    },
    cta: {
      vi: `Xem ${PROJECTS.length} dự án chính & ${OUTSOURCE_PROJECTS.length} outsource`,
      en: `Inspect ${PROJECTS.length} case studies & ${OUTSOURCE_PROJECTS.length} outsource`,
    },
    kind: 'projects',
  },
  {
    to: '/skills',
    spanWide: true,
    title: { vi: 'Ma trận Năng lực & Công nghệ', en: 'Capabilities & Stack Matrix' },
    description: {
      vi: 'Chuyển đổi giữa góc nhìn theo Lĩnh vực và Độ sâu thực chiến bằng hiệu ứng FLIP native, kết hợp biểu đồ 4 góc phần tư nối thẳng sang dự án chứng minh.',
      en: 'Switch between Domain and Production Depth views via native FLIP morphing alongside an interactive four-quadrant capability plot.',
    },
    cta: { vi: 'Mở ma trận kỹ năng', en: 'Open skills matrix' },
    kind: 'skills',
  },
  {
    to: '/journey',
    title: { vi: 'Hành trình & Chứng chỉ', en: 'Journey & Credentials' },
    description: {
      vi: 'Timeline tương tác 6 mốc từ 2022 đến 12/2026: Đại học FPT, ChillStore, Rikkeisoft HCM, AWS DVA-C02, BioPestControl K3s và FHub.',
      en: 'Interactive 6-stop timeline from 2022 to Dec 2026: FPT University, ChillStore, Rikkeisoft HCM, AWS DVA-C02, BioPestControl K3s, and FHub.',
    },
    cta: { vi: 'Xem dòng thời gian', en: 'Explore timeline' },
    kind: 'journey',
  },
  {
    to: '/about',
    title: { vi: 'Giới thiệu & Bảng màu Vol. 1', en: 'About & Sanzo Wada Lab' },
    description: {
      vi: 'Tư duy kỹ sư đằng sau các hệ thống và phòng thử nghiệm 6 tổ hợp màu Sanzo Wada Vol. 1 đối chiếu cùng ảo ảnh Bad Apple.',
      en: 'Engineering principles plus an interactive specimen lab showcasing 6 Sanzo Wada Vol. 1 plates beside the Bad Apple illusion.',
    },
    cta: { vi: 'Mở phòng mẫu màu', en: 'Open specimen lab' },
    kind: 'about',
  },
  {
    to: '/contact',
    title: { vi: 'Kết nối & Trao đổi', en: 'Direct Contact' },
    description: {
      vi: 'Sao chép nhanh Email, số điện thoại / Zalo, liên kết GitHub, LinkedIn, Facebook hoặc gửi lời nhắn trực tiếp.',
      en: 'One-click Email and Phone / Zalo copy, verified GitHub, LinkedIn, and Facebook channels, plus a quick message form.',
    },
    cta: { vi: 'Liên hệ ngay', en: 'Get in touch' },
    kind: 'contact',
  },
];

function MiniVisual({ kind }: { kind: ChapterDef['kind'] }) {
  if (kind === 'projects') {
    return (
      <svg className="chapter-mini-svg" viewBox="0 0 68 44" aria-hidden="true">
        <path
          d="M10 22 H28 L38 10 H58 M28 22 L38 34 H58"
          fill="none"
          stroke="var(--accent-1)"
          strokeWidth="1.8"
          className="svg-flow"
        />
        <rect x="4" y="16" width="12" height="12" rx="2" fill="var(--bg-surface)" stroke="var(--text-primary)" strokeWidth="1.5" />
        <rect x="52" y="4" width="12" height="12" rx="2" fill="var(--accent-1)" />
        <rect x="52" y="28" width="12" height="12" rx="2" fill="var(--accent-2)" />
      </svg>
    );
  }
  if (kind === 'skills') {
    return (
      <svg className="chapter-mini-svg" viewBox="0 0 68 44" aria-hidden="true">
        <rect x="4" y="6" width="54" height="6" rx="2" fill="var(--accent-1)" className="bar-fill" />
        <rect x="4" y="19" width="42" height="6" rx="2" fill="var(--accent-2)" className="bar-fill" />
        <rect x="4" y="32" width="48" height="6" rx="2" fill="var(--text-primary)" opacity="0.7" className="bar-fill" />
      </svg>
    );
  }
  if (kind === 'journey') {
    return (
      <svg className="chapter-mini-svg" viewBox="0 0 68 44" aria-hidden="true">
        <line x1="6" y1="22" x2="62" y2="22" stroke="var(--border-strong)" strokeWidth="1.5" />
        <circle cx="14" cy="22" r="4" fill="var(--bg-base)" stroke="var(--text-primary)" strokeWidth="1.6" />
        <circle cx="34" cy="22" r="4.5" fill="var(--accent-2)" />
        <circle cx="54" cy="22" r="5.5" fill="var(--accent-1)" className="mini-pulse" />
      </svg>
    );
  }
  if (kind === 'about') {
    return (
      <svg className="chapter-mini-svg" viewBox="0 0 68 44" aria-hidden="true">
        <rect x="6" y="7" width="14" height="30" rx="2" fill="var(--bg-surface)" stroke="var(--border-strong)" strokeWidth="1.4" />
        <rect x="26" y="7" width="14" height="30" rx="2" fill="var(--accent-1)" />
        <rect x="46" y="7" width="14" height="30" rx="2" fill="var(--accent-2)" />
      </svg>
    );
  }
  return (
    <svg className="chapter-mini-svg" viewBox="0 0 68 44" aria-hidden="true">
      <path
        d="M6 30 Q20 8 34 22 T62 14"
        fill="none"
        stroke="var(--accent-1)"
        strokeWidth="2"
        className="svg-flow-slow"
      />
      <circle cx="62" cy="14" r="4" fill="var(--accent-1)" />
    </svg>
  );
}

export function ChapterCards() {
  const { t } = useI18n();
  const navigate = useViewTransitionNavigate();

  const onNav = (e: MouseEvent<HTMLAnchorElement>, to: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    navigate(to);
  };

  return (
    <div className="chapter-grid">
      {CHAPTERS.map((ch) => (
        <Link
          key={ch.to}
          to={ch.to}
          className={`chapter-card ${ch.spanWide ? 'span-6' : ''}`}
          onClick={(e) => onNav(e, ch.to)}
        >
          <div className="chapter-card-top">
            <h3 style={{ fontSize: '1.18rem' }}>{t(ch.title)}</h3>
            <MiniVisual kind={ch.kind} />
          </div>
          <p style={{ fontSize: '0.9rem', lineHeight: 1.58 }}>{t(ch.description)}</p>
          <span className="chapter-card-link">
            <span>{t(ch.cta)}</span>
            <ArrowRight size={15} aria-hidden="true" />
          </span>
        </Link>
      ))}
    </div>
  );
}
