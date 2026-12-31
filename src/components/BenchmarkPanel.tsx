import { Activity, Cpu } from 'lucide-react';
import type { ProjectBenchmark } from '../data/projects';
import { useI18n } from '../hooks/useI18n';

interface BenchmarkPanelProps {
  benchmark: ProjectBenchmark;
}

export function BenchmarkPanel({ benchmark }: BenchmarkPanelProps) {
  const { t } = useI18n();

  return (
    <section
      className="benchmark-panel"
      aria-label={t(benchmark.title)}
    >
      <div className="benchmark-head">
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            <Activity size={18} style={{ color: 'var(--accent-1)' }} aria-hidden="true" />
            <h2 style={{ fontSize: '1.35rem' }}>{t(benchmark.title)}</h2>
          </div>
          <p style={{ fontSize: '0.9rem', marginTop: 6 }}>{t(benchmark.subtitle)}</p>
        </div>

        <div className="benchmark-meta mono">
          <span className="chip">{benchmark.targetUrl.replace(/^https?:\/\//, '')}</span>
          <span className="chip">{benchmark.date}</span>
        </div>
      </div>

      <div className="benchmark-stat-grid">
        {benchmark.summaryStats.map((stat) => (
          <div key={stat.label.en} className="benchmark-stat-card">
            <div className="mono tabular" style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--accent-1)' }}>
              {stat.value}
            </div>
            <div style={{ fontSize: '0.84rem', fontWeight: 600, color: 'var(--text-primary)', marginTop: 4 }}>
              {t(stat.label)}
            </div>
            {stat.note && (
              <div className="mono" style={{ fontSize: '0.74rem', color: 'var(--text-muted)', marginTop: 4 }}>
                {t(stat.note)}
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="pod-footprint-box">
        <div className="pod-footprint-head">
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}>
            <Cpu size={15} style={{ color: 'var(--accent-2)' }} aria-hidden="true" />
            <h3 style={{ fontSize: '0.98rem' }}>
              {t({
                vi: 'Mức tiêu thụ RAM & CPU từng Pod trong lúc tải đỉnh 100 VUs (Grafana Cloud)',
                en: 'Observed Pod RAM & CPU Footprint Under 100-VU Peak Load (Grafana Cloud)',
              })}
            </h3>
          </div>
          <span className="mono" style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
            MB RAM (Peak)
          </span>
        </div>

        <div className="pod-bars">
          {benchmark.pods.map((pod, idx) => {
            const pct = Math.max(4, Math.min(100, Math.round((pod.ramMb / pod.maxRamRefMb) * 100)));
            return (
              <div key={pod.name} className="pod-row">
                <div className="pod-label">
                  <span className="mono" style={{ fontWeight: 600, fontSize: '0.84rem', color: 'var(--text-primary)' }}>
                    {pod.name}
                  </span>
                  <span className="mono" style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                    {pod.runtime} · {pod.cpuNote}
                  </span>
                </div>

                <div className="bar-track" aria-hidden="true">
                  <div
                    className="bar-inner bar-fill"
                    style={{
                      width: `${pct}%`,
                      ['--bar-i' as string]: idx,
                      backgroundColor: pod.accent === 2 ? 'var(--accent-2)' : 'var(--accent-1)',
                    }}
                  />
                </div>

                <span className="mono tabular" style={{ fontSize: '0.84rem', fontWeight: 700, textAlign: 'right' }}>
                  {pod.ramMb.toLocaleString()} MB
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="rca-callout">
        <p style={{ fontSize: '0.9rem', lineHeight: 1.62, maxWidth: 'none' }}>
          {t(benchmark.rcaNote)}
        </p>
      </div>
    </section>
  );
}
