import { PROFILE } from '../data/profile';
import { useI18n } from '../hooks/useI18n';
import { AvatarFrame } from '../components/AvatarFrame';
import { SanzoSpecimenLab } from '../components/SanzoSpecimenLab';

const PRINCIPLES = [
  {
    title: { vi: 'Hạ tầng có thể tái lập', en: 'Reproducible Infrastructure' },
    body: {
      vi: 'Mọi cấu hình từ cụm Kubernetes (K8s/K3s) trên Proxmox VE đến AWS SAM GitOps đều được mã hóa thành mã nguồn và tự động triển khai không gián đoạn.',
      en: 'From Kubernetes (K8s/K3s) on Proxmox VE to AWS SAM GitOps templates, every environment stays versioned and zero-downtime deployable.',
    },
  },
  {
    title: { vi: 'Đo lường trước khi phỏng đoán', en: 'Observability Before Guesswork' },
    body: {
      vi: 'Xây dựng hệ thống đi kèm log collector gọn nhẹ, metrics và cảnh báo tự động giúp khoanh vùng nguyên nhân gốc trong vài giây.',
      en: 'Ship every production system alongside lightweight collectors, metrics, and automated alerts that shorten root-cause analysis.',
    },
  },
  {
    title: { vi: 'Chuyển động có mục đích', en: 'Purposeful Web Motion' },
    body: {
      vi: 'Ưu tiên Native Web APIs (View Transitions, WAAPI FLIP, Canvas rAF) với đường cong cubic-bezier đầm tay và luôn tôn trọng reduced motion.',
      en: 'Favor Native Web APIs (View Transitions, WAAPI FLIP, Canvas rAF) with weighted cubic-bezier curves and full reduced-motion care.',
    },
  },
];

export function AboutPage() {
  const { t } = useI18n();

  return (
    <div className="container">
      <header className="page-header">
        <h1>{t({ vi: 'Giới thiệu & Hệ thống Thẩm mỹ', en: 'About & Visual Systems' })}</h1>
        <p className="page-lead">
          {t({
            vi: 'Con người phía sau các hệ thống Backend/Cloud và câu chuyện đằng sau hai trường phái thị giác của trang web này.',
            en: 'The engineer behind the backend and cloud systems — plus the dual visual systems powering this site.',
          })}
        </p>
      </header>

      {/* Asymmetric Portrait & Bio Section */}
      <section className="about-hero-grid">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <AvatarFrame width={310} height={388} priority />
          <div className="panel" style={{ padding: '14px 16px', display: 'flex', flexDirection: 'column', gap: 4 }}>
            <strong style={{ fontFamily: 'var(--font-display)', fontSize: '1.02rem' }}>
              {PROFILE.fullName} ({PROFILE.alias})
            </strong>
            <span style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>{t(PROFILE.location)}</span>
            <span className="mono" style={{ fontSize: '0.76rem', color: 'var(--text-muted)', marginTop: 4 }}>
              {PROFILE.tagline}
            </span>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
          <div>
            <h2 style={{ marginBottom: 12 }}>
              {t({ vi: 'Định hướng kỹ sư', en: 'Engineering Focus' })}
            </h2>
            <p style={{ fontSize: '1rem', lineHeight: 1.7 }}>
              {t(PROFILE.subheadline)}
            </p>
          </div>

          <div className="panel" style={{ padding: 22, display: 'grid', gap: 16 }}>
            <div>
              <strong style={{ color: 'var(--accent-1)', fontSize: '0.86rem' }}>
                {t({ vi: 'Mục tiêu ngắn hạn', en: 'Short-Term Objective' })}
              </strong>
              <p style={{ fontSize: '0.94rem', marginTop: 4 }}>{t(PROFILE.objectives.shortTerm)}</p>
            </div>
            <div style={{ paddingTop: 14, borderTop: 'var(--border-width) solid var(--border-subtle)' }}>
              <strong style={{ color: 'var(--accent-2)', fontSize: '0.86rem' }}>
                {t({ vi: 'Mục tiêu dài hạn', en: 'Long-Term Objective' })}
              </strong>
              <p style={{ fontSize: '0.94rem', marginTop: 4 }}>{t(PROFILE.objectives.longTerm)}</p>
            </div>
          </div>

          <div className="principles-grid">
            {PRINCIPLES.map((item) => (
              <div key={item.title.en} className="principle-item">
                <h3 style={{ fontSize: '1rem' }}>{t(item.title)}</h3>
                <p style={{ fontSize: '0.86rem', lineHeight: 1.58 }}>{t(item.body)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dual Visual Systems Lab: Sanzo Wada Vol. 1 + Bad Apple!! */}
      <section className="section-block">
        <div className="section-head">
          <div>
            <h2>{t({ vi: 'Phòng thí nghiệm Hai Trường phái', en: 'Dual-World Visual Laboratory' })}</h2>
            <p className="section-desc">
              {t({
                vi: 'Thử nghiệm trực tiếp các tổ hợp màu gốc từ cuốn A Dictionary of Color Combinations Vol. 1 (Sanzo Wada) hoặc chuyển tức thì sang ảo ảnh thị giác đen–trắng Bad Apple!!.',
                en: 'Test verified plates from Sanzo Wada’s A Dictionary of Color Combinations Vol. 1 live, or invert directly into the Bad Apple!! optical monochrome world.',
              })}
            </p>
          </div>
        </div>

        <SanzoSpecimenLab />
      </section>
    </div>
  );
}
