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
  useWarm: boolean;
}

interface GlyphPoint {
  col: number;
  row: number;
  group: 'primary' | 'secondary' | 'colon';
}

interface AnimatedTile {
  x: number;
  y: number;
  alpha: number;
  arcSign: number;
  arcAmp: number;
}

const TELEMETRY_TOKENS = ['K3S', 'AWS', 'ECS', 'GO', '.NET', 'KAFKA', 'SQS', 'PG16', 'DVA', 'LXC', 'CDN', 'S3'];

// Crisp 5-row bitmap glyphs for both "RAY 26" and live "HH:MM:SS" clock
const GLYPH_MAP: Record<string, string[]> = {
  R: ['11110', '10001', '11110', '10010', '10001'],
  A: ['01110', '10001', '11111', '10001', '10001'],
  Y: ['10001', '01010', '00100', '00100', '00100'],
  ' ': ['00', '00', '00', '00', '00'],
  ':': ['0', '1', '0', '1', '0'],
  '0': ['1111', '1001', '1001', '1001', '1111'],
  '1': ['0110', '0010', '0010', '0010', '0111'],
  '2': ['1111', '0001', '1111', '1000', '1111'],
  '3': ['1111', '0001', '0111', '0001', '1111'],
  '4': ['1001', '1001', '1111', '0001', '0001'],
  '5': ['1111', '1000', '1111', '0001', '1111'],
  '6': ['1111', '1000', '1111', '1001', '1111'],
  '7': ['1111', '0001', '0010', '0100', '0100'],
  '8': ['1111', '1001', '1111', '1001', '1111'],
  '9': ['1111', '1001', '1111', '0001', '1111'],
};

function buildGlyphLayout(text: string): { points: GlyphPoint[]; totalCols: number } {
  const points: GlyphPoint[] = [];
  let cursor = 0;

  for (let charIdx = 0; charIdx < text.length; charIdx++) {
    const ch = text[charIdx];
    const grid = GLYPH_MAP[ch] ?? GLYPH_MAP[' '];
    const widthCols = grid[0]?.length ?? 2;

    for (let r = 0; r < grid.length; r++) {
      for (let c = 0; c < widthCols; c++) {
        if (grid[r][c] === '1') {
          let group: GlyphPoint['group'] = 'primary';
          if (ch === ':') group = 'colon';
          else if (text.includes(':') ? charIdx >= 6 : charIdx >= 4) group = 'secondary';
          points.push({ col: cursor + c, row: r, group });
        }
      }
    }
    cursor += widthCols + 1;
  }

  return { points, totalCols: Math.max(1, cursor - 1) };
}

function formatClock(date: Date): string {
  const hh = String(date.getHours()).padStart(2, '0');
  const mm = String(date.getMinutes()).padStart(2, '0');
  const ss = String(date.getSeconds()).padStart(2, '0');
  return `${hh}:${mm}:${ss}`;
}

const RAY_LAYOUT = buildGlyphLayout('RAY 26');
const TOTAL_ROWS = 5;
const TILE_POOL_SIZE = 104;

export function HeroCanvas() {
  const { theme, plate } = useTheme();
  const { t } = useI18n();
  const reduced = useReducedMotion();
  const stageRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const [paused, setPaused] = useState(false);
  // Continuous morph dial: 0 = "RAY 26" identity, 1 = live "HH:MM:SS" clock
  const [morphSlider, setMorphSlider] = useState(0);
  const [clockLabel, setClockLabel] = useState(() => formatClock(new Date()));

  const targetMorphRef = useRef(0);
  const currentMorphRef = useRef(0);
  const draggingRef = useRef(false);

  const pointerRef = useRef({ x: -999, y: -999, active: false });
  const ripplesRef = useRef<Ripple[]>([]);
  const particlesRef = useRef<Particle[]>([]);
  const clockLayoutRef = useRef(buildGlyphLayout(formatClock(new Date())));
  const lastSecRef = useRef(new Date().getSeconds());

  // Persistent tile pool for fluid physics morphing between RAY 26 and HH:MM:SS
  const tilePoolRef = useRef<AnimatedTile[]>(
    Array.from({ length: TILE_POOL_SIZE }, (_, i) => ({
      x: 0,
      y: 0,
      alpha: 0,
      arcSign: i % 2 === 0 ? 1 : -1,
      arcAmp: 16 + ((i * 19) % 34),
    })),
  );

  // Sync live HH:MM:SS clock label for accessible dial UI
  useEffect(() => {
    const id = window.setInterval(() => {
      const now = new Date();
      const s = now.getSeconds();
      if (s !== lastSecRef.current) {
        lastSecRef.current = s;
        const formatted = formatClock(now);
        clockLayoutRef.current = buildGlyphLayout(formatted);
        setClockLabel(formatted);
      }
    }, 200);
    return () => window.clearInterval(id);
  }, []);

  const snapToMode = (mode: 0 | 1) => {
    targetMorphRef.current = mode;
    setMorphSlider(mode * 100);
    if (reduced) {
      currentMorphRef.current = mode;
    }
  };

  const toggleDisplayMode = () => {
    const next: 0 | 1 = targetMorphRef.current >= 0.5 ? 0 : 1;
    snapToMode(next);
  };

  useEffect(() => {
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    if (!stage || !canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let resizeRaf = 0;
    let inView = true;
    let width = 800;
    let height = 380;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let initializedPositions = false;

    const readPalette = () => {
      const cs = getComputedStyle(document.documentElement);
      return {
        bgTop: cs.getPropertyValue('--canvas-bg-top').trim() || 'rgba(15, 74, 92, 0.52)',
        bgMid: cs.getPropertyValue('--canvas-bg-mid').trim() || 'rgba(29, 108, 128, 0.36)',
        bgBottom: cs.getPropertyValue('--canvas-bg-bottom').trim() || 'rgba(14, 42, 52, 0.5)',
        dot: cs.getPropertyValue('--canvas-dot').trim() || 'rgba(251,250,246,0.38)',
        primary: cs.getPropertyValue('--canvas-primary').trim() || '#faf7f0',
        secondary: cs.getPropertyValue('--canvas-secondary').trim() || '#b9e0dc',
        warm: cs.getPropertyValue('--canvas-warm').trim() || '#e47145',
        text: cs.getPropertyValue('--canvas-text').trim() || '#102d38',
      };
    };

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

    const pointToScreen = (pt: GlyphPoint, totalCols: number) => {
      const cell = Math.max(8, Math.min(24, Math.floor((width * 0.86) / totalCols)));
      const gridW = totalCols * cell;
      const gridH = TOTAL_ROWS * cell;
      const startX = (width - gridW) / 2;
      const startY = (height - gridH) / 2 - 14;
      return {
        x: startX + pt.col * cell + cell * 0.5,
        y: startY + pt.row * cell + cell * 0.5,
        cell,
      };
    };

    const drawSanzo = (timeSec: number, m: number) => {
      const pal = readPalette();
      const hasPhotoBackdrop = Boolean(getSanzoPlate(plate).backdropSrc);
      ctx.globalCompositeOperation = 'source-over';
      ctx.clearRect(0, 0, width, height);

      // Scenic tinted gradient veil over real photo or solid plate background
      const skyGrad = ctx.createLinearGradient(0, 0, width * 0.25, height);
      skyGrad.addColorStop(0, pal.bgTop);
      skyGrad.addColorStop(0.52, pal.bgMid);
      skyGrad.addColorStop(1, pal.bgBottom);
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, width, height);

      if (!hasPhotoBackdrop) {
        ctx.save();
        ctx.globalAlpha = 0.12;
        ctx.fillStyle = pal.primary;
        ctx.beginPath();
        ctx.ellipse(width * 0.82, height * 0.18, width * 0.3, height * 0.42, -0.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Subtle dotted telemetry field with pointer highlight
      const step = width < 520 ? 22 : 26;
      const ptr = pointerRef.current;

      for (let gx = step / 2; gx < width; gx += step) {
        for (let gy = step / 2; gy < height; gy += step) {
          let r = 1.2;
          let color = pal.dot;
          if (ptr.active) {
            const dist = Math.hypot(gx - ptr.x, gy - ptr.y);
            if (dist < 120) {
              const factor = 1 - dist / 120;
              r = 1.2 + factor * 2.3;
              color = factor > 0.6 ? pal.warm : pal.primary;
            }
          }
          ctx.fillStyle = color;
          ctx.beginPath();
          ctx.arc(gx, gy, r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Smooth parabolic tile morphing between "RAY 26" (m=0) and live "HH:MM:SS" (m=1)
      const clockLayout = clockLayoutRef.current;
      const rayPts = RAY_LAYOUT.points;
      const clkPts = clockLayout.points;
      const easeM = m * m * (3 - 2 * m);
      const colonPulse = 0.55 + 0.45 * Math.sin(timeSec * Math.PI * 2);
      const tiles = tilePoolRef.current;

      const activeCount = Math.min(TILE_POOL_SIZE, Math.max(rayPts.length, clkPts.length));

      for (let i = 0; i < activeCount; i++) {
        const tile = tiles[i];
        const hasRay = i < rayPts.length;
        const hasClk = i < clkPts.length;

        const rPt = rayPts[i % rayPts.length];
        const cPt = clkPts[i % clkPts.length];

        const rScreen = pointToScreen(rPt, RAY_LAYOUT.totalCols);
        const cScreen = pointToScreen(cPt, clockLayout.totalCols);

        const arc = Math.sin(easeM * Math.PI) * tile.arcAmp * tile.arcSign;
        let goalX = rScreen.x + (cScreen.x - rScreen.x) * easeM;
        let goalY = rScreen.y + (cScreen.y - rScreen.y) * easeM + arc;

        // Gentle breathing wave
        if (!reduced) {
          goalY += Math.sin(timeSec * 1.45 + i * 0.28) * 1.8;
        }

        // Pointer magnetic repulsion
        if (ptr.active) {
          const dx = goalX - ptr.x;
          const dy = goalY - ptr.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 105 && dist > 0.1) {
            const push = (1 - dist / 105) * 16;
            goalX += (dx / dist) * push;
            goalY += (dy / dist) * push;
          }
        }

        const targetAlpha =
          hasRay && hasClk
            ? 1
            : hasRay
              ? Math.max(0, 1 - easeM * 1.4)
              : Math.max(0, (easeM - 0.15) * 1.25);

        if (!initializedPositions || reduced) {
          tile.x = goalX;
          tile.y = goalY;
          tile.alpha = targetAlpha;
        } else {
          // Smooth per-second digit tick lerp + morph follow
          tile.x += (goalX - tile.x) * 0.24;
          tile.y += (goalY - tile.y) * 0.24;
          tile.alpha += (targetAlpha - tile.alpha) * 0.22;
        }

        if (tile.alpha < 0.03) continue;

        const cell = rScreen.cell + (cScreen.cell - rScreen.cell) * easeM;
        const size = cell * 0.74;
        const activeGroup = easeM >= 0.5 ? cPt.group : rPt.group;

        const isColon = activeGroup === 'colon' && easeM > 0.55;
        const isWarm = isColon || (!isColon && (i + Math.floor(timeSec * 0.5)) % 11 === 0);
        const isSecondary = !isWarm && activeGroup === 'secondary';

        ctx.globalAlpha = isColon ? tile.alpha * colonPulse : tile.alpha;
        ctx.fillStyle = isWarm ? pal.warm : isSecondary ? pal.secondary : pal.primary;
        ctx.beginPath();
        ctx.roundRect(tile.x - size / 2, tile.y - size / 2, size, size, 3.2);
        ctx.fill();

        if (cell >= 17 && !isColon) {
          ctx.fillStyle = isWarm ? '#ffffff' : pal.text;
          ctx.font = `600 ${Math.max(7.5, Math.round(cell * 0.42))}px "JetBrains Mono", monospace`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          const tok = TELEMETRY_TOKENS[(i + Math.floor(timeSec * 0.4)) % TELEMETRY_TOKENS.length];
          ctx.fillText(tok.slice(0, 2), tile.x, tile.y + 0.5);
        }
      }

      initializedPositions = true;
      ctx.globalAlpha = 1;

      // Click scatter particles
      const alive: Particle[] = [];
      for (const p of particlesRef.current) {
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.95;
        p.vy *= 0.95;
        p.life -= 0.024;
        if (p.life > 0) {
          ctx.globalAlpha = p.life;
          ctx.fillStyle = p.useWarm ? pal.warm : pal.primary;
          ctx.font = '600 10px "JetBrains Mono", monospace';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(p.token, p.x, p.y);
          alive.push(p);
        }
      }
      ctx.globalAlpha = 1;
      particlesRef.current = alive;
    };

    const drawBadApple = (timeSec: number, m: number) => {
      ctx.globalCompositeOperation = 'source-over';
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, width, height);

      const tVal = reduced ? 0.6 : timeSec;

      // 1. Undulating Bad Apple shadow-cinema wave field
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

      // 2. Opposing sculptural yin-yang discs & stripes via 'difference' compositing
      ctx.globalCompositeOperation = 'difference';
      ctx.fillStyle = '#ffffff';

      const cx = width * 0.5;
      const cy = height * 0.5;
      const baseR = Math.min(width, height) * 0.34;
      const orbitA = tVal * 0.55;

      ctx.beginPath();
      ctx.arc(
        cx + Math.cos(orbitA) * (width * 0.22),
        cy + Math.sin(orbitA * 1.3) * (height * 0.16),
        baseR * 0.72,
        0,
        Math.PI * 2,
      );
      ctx.fill();

      ctx.beginPath();
      ctx.arc(
        cx - Math.cos(orbitA) * (width * 0.22),
        cy - Math.sin(orbitA * 1.3) * (height * 0.16),
        baseR * 0.52,
        0,
        Math.PI * 2,
      );
      ctx.fill();

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(tVal * 0.16);
      const barW = Math.max(24, width * 0.045);
      for (let i = -3; i <= 3; i += 2) {
        ctx.fillRect(i * barW * 2.1 - barW / 2, -height, barW, height * 2);
      }
      ctx.restore();

      // 3. Optical Shutter Split between "RAY · 2026" (left) and live "HH:MM:SS" (right)
      const splitX = width * (1 - m);
      const fontSize = Math.max(44, Math.min(110, Math.round(width * 0.12)));
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#ffffff';

      if (splitX > 2) {
        ctx.save();
        ctx.beginPath();
        ctx.rect(0, 0, splitX, height);
        ctx.clip();
        ctx.font = `800 ${fontSize}px "Bricolage Grotesque", sans-serif`;
        ctx.fillText('RAY · 2026', cx, cy - 6);
        ctx.restore();
      }

      if (splitX < width - 2) {
        ctx.save();
        ctx.beginPath();
        ctx.rect(splitX, 0, width - splitX, height);
        ctx.clip();
        ctx.font = `700 ${Math.round(fontSize * 0.94)}px "JetBrains Mono", monospace`;
        ctx.fillText(formatClock(new Date()), cx, cy - 6);
        ctx.restore();
      }

      // Crisp optical shutter line while scrubbing between modes
      if (m > 0.02 && m < 0.98) {
        ctx.fillRect(splitX - 1.5, 0, 3, height);
      }

      // 4. Interactive Pointer Inversion Aperture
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
      if (!draggingRef.current) {
        const diff = targetMorphRef.current - currentMorphRef.current;
        if (Math.abs(diff) < 0.002 || reduced) {
          currentMorphRef.current = targetMorphRef.current;
        } else {
          currentMorphRef.current += diff * 0.11;
        }
      }

      if (theme === 'bad-apple') {
        drawBadApple(sec, currentMorphRef.current);
      } else {
        drawSanzo(sec, currentMorphRef.current);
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
  }, [theme, plate, reduced, paused, morphSlider]);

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

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Clicking the stage fluidly morphs between RAY 26 and live HH:MM:SS + triggers impulse
    toggleDisplayMode();

    if (reduced) return;

    if (theme === 'bad-apple') {
      ripplesRef.current.push({
        x,
        y,
        r: 12,
        maxR: Math.max(rect.width, rect.height) * 0.55,
        alpha: 1,
      });
    } else {
      for (let i = 0; i < 10; i++) {
        const angle = (Math.PI * 2 * i) / 10 + Math.random() * 0.4;
        const speed = 1.6 + Math.random() * 2.5;
        particlesRef.current.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 1,
          token: TELEMETRY_TOKENS[i % TELEMETRY_TOKENS.length],
          useWarm: i % 3 === 0,
        });
      }
    }
  };

  const currentPlate = getSanzoPlate(plate);
  const showScenicBg = theme === 'sanzo-wada' && Boolean(currentPlate.backdropSrc);
  const isClockActive = morphSlider >= 50;

  return (
    <div ref={stageRef} className="hero-canvas-stage">
      {showScenicBg && currentPlate.backdropSrc && (
        <img
          key={currentPlate.id}
          src={currentPlate.backdropSrc}
          alt=""
          className="hero-backdrop-img"
          aria-hidden="true"
        />
      )}

      <canvas
        ref={canvasRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onClick={handleCanvasClick}
        aria-label={t({
          vi: 'Khung tương tác biến hình giữa RAY 26 và đồng hồ thời gian thực HH:MM:SS — nhấn vào khung hoặc kéo thanh khẩu độ để chuyển đổi',
          en: 'Interactive canvas morphing between RAY 26 and live HH:MM:SS clock — click stage or drag aperture scrubber',
        })}
      />

      {/* Precision Aperture Morph Scrubber HUD (Drag to scrub mid-flight or click labels/canvas) */}
      <div className="hero-canvas-hud">
        <div
          className="morph-scrubber-dock"
          role="group"
          aria-label={t({
            vi: 'Thanh trượt chuyển đổi RAY 26 và đồng hồ thời gian thực',
            en: 'Morph scrubber between RAY 26 and live clock',
          })}
        >
          <button
            type="button"
            className="morph-end-label"
            data-active={!isClockActive ? 'true' : 'false'}
            onClick={() => snapToMode(0)}
          >
            RAY 26
          </button>

          <input
            type="range"
            min={0}
            max={100}
            step={1}
            value={morphSlider}
            className="morph-range"
            aria-label={t({
              vi: 'Kéo để biến hình giữa RAY 26 và đồng hồ HH:MM:SS',
              en: 'Scrub morph between RAY 26 and live HH:MM:SS clock',
            })}
            onPointerDown={() => {
              draggingRef.current = true;
            }}
            onChange={(e) => {
              const v = Number(e.target.value);
              setMorphSlider(v);
              const norm = v / 100;
              currentMorphRef.current = norm;
              targetMorphRef.current = norm;
            }}
            onPointerUp={(e) => {
              draggingRef.current = false;
              const v = Number(e.currentTarget.value);
              // Snap gently if near ends, or let user freeze mid-flight anywhere in between
              if (v < 18) snapToMode(0);
              else if (v > 82) snapToMode(1);
            }}
            onKeyUp={(e) => {
              const v = Number(e.currentTarget.value);
              targetMorphRef.current = v / 100;
            }}
          />

          <button
            type="button"
            className="morph-end-label tabular"
            data-active={isClockActive ? 'true' : 'false'}
            onClick={() => snapToMode(1)}
          >
            {clockLabel}
          </button>
        </div>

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
