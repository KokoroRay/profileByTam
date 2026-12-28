import { useMemo, useState } from 'react';
import { type ArchNode, type ProjectArchitecture } from '../data/projects';
import { useI18n } from '../hooks/useI18n';
import { useReducedMotion } from '../hooks/useMotion';

interface ArchitectureDiagramProps {
  architecture: ProjectArchitecture;
}

export function ArchitectureDiagram({ architecture }: ArchitectureDiagramProps) {
  const { t } = useI18n();
  const reduced = useReducedMotion();
  const [selectedId, setSelectedId] = useState<string | null>(architecture.nodes[0]?.id ?? null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const activeId = hoveredId ?? selectedId;

  const nodeMap = useMemo(() => {
    const map = new Map<string, ArchNode>();
    for (const n of architecture.nodes) map.set(n.id, n);
    return map;
  }, [architecture.nodes]);

  // Highlight connected nodes & edges, dimming unrelated ones (Cloudflare Radar pattern)
  const connectedSet = useMemo(() => {
    const set = new Set<string>();
    if (!activeId) return set;
    set.add(activeId);
    for (const edge of architecture.edges) {
      if (edge.from === activeId) set.add(edge.to);
      if (edge.to === activeId) set.add(edge.from);
    }
    return set;
  }, [activeId, architecture.edges]);

  const inspectedNode = (activeId ? nodeMap.get(activeId) : null) ?? architecture.nodes[0];

  const computePath = (from: ArchNode, to: ArchNode) => {
    const x1 = from.x + from.w;
    const y1 = from.y + from.h / 2;
    const x2 = to.x;
    const y2 = to.y + to.h / 2;

    // Handle vertical / backward edges cleanly (e.g. S3 -> CloudFront)
    if (x2 <= from.x) {
      const mx = (from.x + from.w / 2 + to.x + to.w / 2) / 2;
      const bottomY = Math.max(from.y + from.h, to.y + to.h) + 34;
      return `M ${from.x + from.w / 2} ${from.y + from.h} C ${from.x + from.w / 2} ${bottomY}, ${mx} ${bottomY}, ${to.x + to.w / 2} ${to.y + to.h}`;
    }

    const dx = Math.max(24, (x2 - x1) * 0.5);
    return `M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`;
  };

  return (
    <div className="arch-wrapper">
      <div className="arch-toolbar">
        <div>
          <h3 style={{ fontSize: '1.08rem' }}>{t(architecture.title)}</h3>
          <p style={{ fontSize: '0.84rem', marginTop: 4 }}>{t(architecture.caption)}</p>
        </div>
        {selectedId && (
          <button
            type="button"
            className="btn-ghost mono"
            style={{ fontSize: '0.76rem' }}
            onClick={() => {
              setSelectedId(null);
              setHoveredId(null);
            }}
          >
            {t({ vi: 'Hiện toàn bộ luồng', en: 'Show all flows' })}
          </button>
        )}
      </div>

      <div className="arch-canvas-scroll">
        <svg
          className="arch-svg"
          viewBox={architecture.viewBox}
          role="img"
          aria-label={t(architecture.title)}
        >
          {/* Edges with Cloudflare-style packet flow */}
          {architecture.edges.map((edge, idx) => {
            const from = nodeMap.get(edge.from);
            const to = nodeMap.get(edge.to);
            if (!from || !to) return null;

            const isRelated = !activeId || edge.from === activeId || edge.to === activeId;
            const d = computePath(from, to);

            return (
              <g key={`${edge.from}-${edge.to}-${idx}`} className="arch-edge" data-dim={isRelated ? 'false' : 'true'}>
                <path
                  d={d}
                  fill="none"
                  stroke="var(--border-strong)"
                  strokeWidth={isRelated && activeId ? 2 : 1.3}
                />
                {!reduced && (
                  <path
                    d={d}
                    fill="none"
                    stroke={isRelated && activeId ? 'var(--accent-1)' : 'var(--accent-2)'}
                    strokeWidth={isRelated && activeId ? 2.2 : 1.5}
                    className="svg-flow"
                  />
                )}
              </g>
            );
          })}

          {/* Interactive Nodes */}
          {architecture.nodes.map((node) => {
            const isSelected = activeId === node.id;
            const isConnected = !activeId || connectedSet.has(node.id);
            const strokeColor =
              isSelected
                ? 'var(--accent-1)'
                : node.accent === 1
                  ? 'var(--accent-1)'
                  : node.accent === 2
                    ? 'var(--accent-2)'
                    : 'var(--border-strong)';

            return (
              <g
                key={node.id}
                className="arch-node"
                data-dim={isConnected ? 'false' : 'true'}
                role="button"
                tabIndex={0}
                aria-label={`${node.label} — ${node.sublabel}`}
                aria-pressed={selectedId === node.id}
                onMouseEnter={() => setHoveredId(node.id)}
                onMouseLeave={() => setHoveredId(null)}
                onFocus={() => setHoveredId(node.id)}
                onBlur={() => setHoveredId(null)}
                onClick={() => setSelectedId((prev) => (prev === node.id ? null : node.id))}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedId((prev) => (prev === node.id ? null : node.id));
                  }
                }}
              >
                <rect
                  x={node.x}
                  y={node.y}
                  width={node.w}
                  height={node.h}
                  rx="6"
                  fill={isSelected ? 'var(--accent-1)' : 'var(--bg-surface)'}
                  stroke={strokeColor}
                  strokeWidth={isSelected ? 2.2 : 1.5}
                />
                <text
                  x={node.x + node.w / 2}
                  y={node.y + node.h / 2 - 6}
                  textAnchor="middle"
                  fill={isSelected ? 'var(--text-on-accent)' : 'var(--text-primary)'}
                  fontFamily="var(--font-display)"
                  fontWeight="700"
                  fontSize="12.5"
                >
                  {node.label}
                </text>
                <text
                  x={node.x + node.w / 2}
                  y={node.y + node.h / 2 + 12}
                  textAnchor="middle"
                  fill={isSelected ? 'var(--text-on-accent)' : 'var(--text-muted)'}
                  fontFamily="var(--font-mono)"
                  fontSize="10"
                >
                  {node.sublabel}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {inspectedNode && (
        <div className="arch-inspector" aria-live="polite">
          <div>
            <strong style={{ fontFamily: 'var(--font-display)', fontSize: '0.96rem' }}>
              {inspectedNode.label}
            </strong>{' '}
            <span className="mono" style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
              ({inspectedNode.sublabel})
            </span>
            <p style={{ fontSize: '0.88rem', marginTop: 4 }}>{t(inspectedNode.detail)}</p>
          </div>
        </div>
      )}
    </div>
  );
}
