import { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';
import { useI18n } from '../hooks/useI18n';
import { useReducedMotion } from '../hooks/useMotion';
import { getSanzoPlate } from '../data/sanzoWada';

interface Ripple {
  x: number;
  y: number;
  r: number;
  maxR: number;
  alpha: number;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  token: string;
  useSecondary: boolean;
}

const TELEMETRY_TOKENS = ['K3S', 'AWS', 'ECS', 'GO', '.NET', 'KAFKA', 'SQS', 'PG16', 'DVA', 'LXC', 'CDN', 'S3'];

// Crisp 5-row bitmap matrix for "RAY 26" used in Sanzo Wada Telemetry Canvas
const GLYPH_MAP: Record<string, string[]> = {
  R: ['11110', '10001', '11110', '10010', '10001'],
  A: ['01110', '10001', '11111', '10001', '10001'],
  Y: ['10001', '01010', '00100', '00100', '00100'],
  ' ': ['00', '00', '00', '00', '00'],
  '2': ['11110', '00001', '01110', '10000', '11111'],
  '6': ['01111', '10000', '11110', '10001', '01110'],
};

function buildGlyphPoints(text: string): Array<{ col: number; row: number }> {
  const pts: Array<{ col: number; row: number }> = [];
  let cursor = 0;
  for (const ch of text) {
    const grid = GLYPH_MAP[ch] ?? GLYPH_MAP[' '];
    for (let r = 0; r < grid.length; r++) {
      for (let c = 0; c < grid[r].length; c++) {
        if (grid[r][c] === '1') {
          pts.push({ col: cursor + c, row: r });
        }
      }
    }
    cursor += (grid[0]?.length ?? 2) + 1;
  }
  return pts;
}

const GLYPH_POINTS = buildGlyphPoints('RAY 26');
const TOTAL_COLS = 31;
const TOTAL_ROWS = 5;

export function HeroCanvas() {
  const { theme, plate } = useTheme();
  const { t } = useI18n();
  const reduced = useReducedMotion();
  const stageRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [paused, setPaused] = useState(false);

  const pointerRef = useRef({ x: -999, y: -999, active: false });
  const ripplesRef = useRef<Ripple[]>([]);
  const particlesRef = useRef<Particle[]>([]);

  useEffect(() => {
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    if (!stage || !canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let inView = true;
    let width = 800;
    let height = 380;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const readPalette = () => {
      const cs = getComputedStyle(document.documentElement);
      return {
        bg: cs.getPropertyValue('--bg-elevated').trim() || '#0a1b42',
        dot: cs.getPropertyValue('--canvas-dot').trim() || 'rgba(188,200,224,0.16)',
        primary: cs.getPropertyValue('--canvas-primary').trim() || '#eb5324',
        secondary: cs.getPropertyValue('--canvas-secondary').trim() || '#00978d',
        text: cs.getPropertyValue('--canvas-text').trim() || '#f5f1e6',
      };
    };

    let resizeRaf = 0;
    const resize = () => {
      const rect = stage.getBoundingClientRect();
      const nextW = Math.max(300, Math.round(rect.width));
      const nextH = Math.max(280, Math.round(rect.height));
      if (nextW === width && nextH === height && canvas.width > 0) return;
      width = nextW;
      height = nextH;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const scheduleResize = () => {
      if (resizeRaf) window.cancelAnimationFrame(resizeRaf);
      resizeRaf = window.requestAnimationFrame(() => {
        resizeRaf = 0;
        resize();
      });
    };

    const ro = new ResizeObserver(scheduleResize);
    ro.observe(stage);
    resize();

    const io = new IntersectionObserver(
      (entries) => {
        inView = entries.some((e) => e.isIntersecting);
      },
      { threshold: 0.05 },
    );
    io.observe(stage);

    const drawSanzo = (timeSec: number) => {
      const pal = readPalette();
      ctx.globalCompositeOperation = 'source-over';
      ctx.fillStyle = pal.bg;
      ctx.fillRect(0, 0, width, height);

      // Subtle dotted telemetry grid
      const step = width < 520 ? 22 : 26;
      const ptr = pointerRef.current;

      for (let gx = step / 2; gx < width; gx += step) {
        for (let gy = step / 2; gy < height; gy += step) {
          let r = 1.25;
          let color = pal.dot;
          if (ptr.active) {
            const dist = Math.hypot(gx - ptr.x, gy - ptr.y);
            if (dist < 120) {
              const factor = 1 - dist / 120;
              r = 1.25 + factor * 2.4;
              color = factor > 0.55 ? pal.primary : pal.secondary;
            }
          }
          ctx.fillStyle = color;
          ctx.beginPath();
          ctx.arc(gx, gy, r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Compute responsive glyph matrix placement for "RAY 26"
      const cell = Math.max(10, Math.min(26, Math.floor((width * 0.84) / TOTAL_COLS)));
      const gridW = TOTAL_COLS * cell;
      const gridH = TOTAL_ROWS * cell;
      const startX = (width - gridW) / 2;
      const startY = (height - gridH) / 2 - 14;

      ctx.font = `600 ${Math.max(8, Math.round(cell * 0.44))}px "JetBrains Mono", monospace`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      GLYPH_POINTS.forEach((pt, idx) => {
        let px = startX + pt.col * cell + cell * 0.5;
        let py = startY + pt.row * cell + cell * 0.5;

        // Gentle telemetry wave breath
        const wave = Math.sin(timeSec * 1.6 + pt.col * 0.35 + pt.row * 0.5);
        py += reduced ? 0 : wave * 2.2;

        // Pointer magnetic repulsion (like Cloudflare Radar pointer scatter)
        if (ptr.active) {
          const dx = px - ptr.x;
          const dy = py - ptr.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 110 && dist > 0.1) {
            const push = (1 - dist / 110) * 18;
            px += (dx / dist) * push;
            py += (dy / dist) * push;
          }
        }

        const isSecondary = pt.col >= 19 || (idx + Math.floor(timeSec * 0.7)) % 7 === 0;
        const size = cell * 0.74;

        ctx.fillStyle = isSecondary ? pal.secondary : pal.primary;
        ctx.beginPath();
        ctx.roundRect(px - size / 2, py - size / 2, size, size, 3);
        ctx.fill();

        if (cell >= 18) {
          ctx.fillStyle = pal.bg;
          const tok = TELEMETRY_TOKENS[(idx + Math.floor(timeSec * 0.4)) % TELEMETRY_TOKENS.length];
          ctx.fillText(tok.slice(0, 2), px, py + 0.5);
        }
      });

      // Click scatter particles
      const alive: Particle[] = [];
      for (const p of particlesRef.current) {
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.96;
        p.vy *= 0.96;
        p.life -= 0.022;
        if (p.life > 0) {
          ctx.globalAlpha = p.life;
          ctx.fillStyle = p.useSecondary ? pal.secondary : pal.primary;
          ctx.font = '600 10px "JetBrains Mono", monospace';
          ctx.fillText(p.token, p.x, p.y);
          alive.push(p);
        }
      }
      ctx.globalAlpha = 1;
      particlesRef.current = alive;
    };

    const drawBadApple = (timeSec: number) => {
      // Strict binary figure–ground monochrome optical illusion (#000000 / #FFFFFF)
      ctx.globalCompositeOperation = 'source-over';
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, width, height);

      const tVal = reduced ? 0.6 : timeSec;

      // 1. Undulating Bad Apple shadow-cinema wave field (top white silhouette)
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(width, 0);
      for (let x = width; x >= 0; x -= 14) {
        const norm = x / width;
        const y =
          height * 0.5 +
          Math.sin(norm * Math.PI * 2.2 + tVal * 0.85) * (height * 0.2) +
          Math.cos(norm * Math.PI * 4.5 - tVal * 0.55) * (height * 0.08);
        ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.fill();

      // 2. Opposing sculptural yin-yang / crescent bands via 'difference' compositing
      ctx.globalCompositeOperation = 'difference';
      ctx.fillStyle = '#ffffff';

      const cx = width * 0.5;
      const cy = height * 0.5;
      const baseR = Math.min(width, height) * 0.34;

      // Orbiting twin figure-ground discs
      const orbitA = tVal * 0.55;
      const ox1 = cx + Math.cos(orbitA) * (width * 0.22);
      const oy1 = cy + Math.sin(orbitA * 1.3) * (height * 0.16);
      const ox2 = cx - Math.cos(orbitA) * (width * 0.22);
      const oy2 = cy - Math.sin(orbitA * 1.3) * (height * 0.16);

      ctx.beginPath();
      ctx.arc(ox1, oy1, baseR * 0.72, 0, Math.PI * 2);
      ctx.fill();

      ctx.beginPath();
      ctx.arc(ox2, oy2, baseR * 0.52, 0, Math.PI * 2);
      ctx.fill();

      // Sculptural rotating optical stripe wedges (Op-Art interference)
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(tVal * 0.16);
      const barW = Math.max(24, width * 0.045);
      for (let i = -3; i <= 3; i += 2) {
        ctx.fillRect(i * barW * 2.1 - barW / 2, -height, barW, height * 2);
      }
      ctx.restore();

      // 3. Bold typographic silhouette "RAY · 2026" inverting seamlessly across black & white
      const fontSize = Math.max(44, Math.min(112, Math.round(width * 0.125)));
      ctx.font = `800 ${fontSize}px "Bricolage Grotesque", sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#ffffff';
      ctx.fillText('RAY · 2026', cx, cy - 6);

      // 4. Interactive Pointer Inversion Aperture (flips black <-> white wherever cursor travels)
      const ptr = pointerRef.current;
      if (ptr.active) {
        ctx.beginPath();
        ctx.arc(ptr.x, ptr.y, 76, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(ptr.x, ptr.y, 92, 0, Math.PI * 2);
        ctx.stroke();
      }

      // 5. Click inversion shockwaves
      const nextRipples: Ripple[] = [];
      for (const rp of ripplesRef.current) {
        rp.r += 7.5;
        rp.alpha = Math.max(0, 1 - rp.r / rp.maxR);
        if (rp.r < rp.maxR) {
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = Math.max(2, 16 * rp.alpha);
          ctx.beginPath();
          ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
          ctx.stroke();
          nextRipples.push(rp);
        }
      }
      ripplesRef.current = nextRipples;

      ctx.globalCompositeOperation = 'source-over';
    };

    const renderFrame = (now: number) => {
      const sec = now * 0.001;
      if (theme === 'bad-apple') {
        drawBadApple(sec);
      } else {
        drawSanzo(sec);
      }
    };

    if (reduced || paused) {
      renderFrame(performance.now());
      return () => {
        if (resizeRaf) window.cancelAnimationFrame(resizeRaf);
        ro.disconnect();
        io.disconnect();
      };
    }

    const tick = (now: number) => {
      if (inView && document.visibilityState === 'visible') {
        renderFrame(now);
      }
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      if (resizeRaf) window.cancelAnimationFrame(resizeRaf);
      ro.disconnect();
      io.disconnect();
    };
  }, [theme, plate, reduced, paused]);

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    pointerRef.current = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    };
  };

  const handlePointerLeave = () => {
    pointerRef.current.active = false;
  };

  const handleClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (reduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    if (theme === 'bad-apple') {
      ripplesRef.current.push({ x, y, r: 12, maxR: Math.max(rect.width, rect.height) * 0.55, alpha: 1 });
    } else {
      for (let i = 0; i < 10; i++) {
        const angle = (Math.PI * 2 * i) / 10 + Math.random() * 0.4;
        const speed = 1.6 + Math.random() * 2.6;
        particlesRef.current.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 1,
          token: TELEMETRY_TOKENS[i % TELEMETRY_TOKENS.length],
          useSecondary: i % 2 === 1,
        });
      }
    }
  };

  const currentPlate = getSanzoPlate(plate);

  return (
    <div ref={stageRef} className="hero-canvas-stage">
      <canvas
        ref={canvasRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onClick={handleClick}
        aria-label={
          theme === 'bad-apple'
            ? t({
                vi: 'Khung hình ảo ảnh thị giác đen trắng tương tác theo con trỏ chuột',
                en: 'Interactive monochrome figure-ground optical illusion canvas',
              })
            : t({
                vi: 'Khung ma trận hạ tầng tương tác theo màu Sanzo Wada Vol. 1',
                en: 'Interactive infrastructure telemetry matrix in Sanzo Wada Vol. 1 palette',
              })
        }
      />

      <div className="hero-canvas-hud">
        <span className="hero-canvas-pill">
          {theme === 'bad-apple'
            ? t({
                vi: 'Bad Apple!! · Di chuột hoặc nhấn để đảo ngược âm–dương',
                en: 'Bad Apple!! · Move or click to invert figure & ground',
              })
            : t({
                vi: `Sanzo Wada Vol. 1 #${currentPlate.combinationNumber} · Di chuột hoặc nhấn để tương tác`,
                en: `Sanzo Wada Vol. 1 #${currentPlate.combinationNumber} · Move or click to interact`,
              })}
        </span>

        {!reduced && (
          <button
            type="button"
            className="hero-canvas-pill"
            onClick={() => setPaused((p) => !p)}
            aria-label={
              paused
                ? t({ vi: 'Tiếp tục chuyển động nền', en: 'Resume canvas animation' })
                : t({ vi: 'Tạm dừng chuyển động nền', en: 'Pause canvas animation' })
            }
          >
            {paused ? <Play size={13} aria-hidden="true" /> : <Pause size={13} aria-hidden="true" />}
            <span>{paused ? t({ vi: 'Phát', en: 'Play' }) : t({ vi: 'Tạm dừng', en: 'Pause' })}</span>
          </button>
        )}
      </div>
    </div>
  );
}
