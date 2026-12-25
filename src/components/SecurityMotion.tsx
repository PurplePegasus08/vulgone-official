import { useEffect, useRef } from 'react';
import type { VulgoneTheme } from './ThemeToggle';

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

const CANVAS_PALETTES = {
  stone: {
    bgStart: '#E8E2D9',
    bgMid: '#DED7CC',
    bgEnd: '#EBE6DE',
    grid: 'rgba(48, 40, 33, 0.055)',
    ringOuter: 'rgba(34, 30, 26, 0.17)',
    ringAccent: 'rgba(107, 78, 55, 0.30)',
    facetDark: (a: number) => `rgba(34, 30, 26, ${a + 0.01})`,
    facetAccent: (a: number) => `rgba(107, 78, 55, ${a})`,
    edgeBase: 'rgba(34, 30, 26, 0.18)',
    edgeAccent: 'rgba(53, 79, 99, 0.34)',
    packetBase: '#221E1A',
    packetAccent: '#6B4E37',
    packetHalo: 'rgba(107, 78, 55, 0.18)',
    nodeHalo: 'rgba(107, 78, 55, 0.28)',
    nodeShell: '#ECE7DF',
    nodeStrokeBase: 'rgba(34, 30, 26, 0.30)',
    nodeStrokeAccent: 'rgba(107, 78, 55, 0.62)',
    nodeCoreBase: '#221E1A',
    nodeCoreAccent: '#6B4E37',
    waveBg: '#ECE7DF',
    waveAccent: '#6B4E37',
    waveDark: (ratio: number) => `rgba(34, 30, 26, ${0.30 + (ratio - 0.5) * 0.85})`,
    waveLight: (ratio: number) => `rgba(90, 81, 71, ${0.14 + ratio * 0.24})`,
  },
  light: {
    bgStart: '#F1F3F7',
    bgMid: '#E9EDF3',
    bgEnd: '#F5F7FA',
    grid: 'rgba(20, 23, 29, 0.045)',
    ringOuter: 'rgba(19, 22, 27, 0.14)',
    ringAccent: 'rgba(20, 71, 230, 0.22)',
    facetDark: (a: number) => `rgba(19, 22, 27, ${a})`,
    facetAccent: (a: number) => `rgba(20, 71, 230, ${a})`,
    edgeBase: 'rgba(19, 22, 27, 0.16)',
    edgeAccent: 'rgba(20, 71, 230, 0.28)',
    packetBase: '#13161B',
    packetAccent: '#1447E6',
    packetHalo: 'rgba(20, 71, 230, 0.14)',
    nodeHalo: 'rgba(20, 71, 230, 0.22)',
    nodeShell: '#FFFFFF',
    nodeStrokeBase: 'rgba(19, 22, 27, 0.28)',
    nodeStrokeAccent: 'rgba(20, 71, 230, 0.55)',
    nodeCoreBase: '#13161B',
    nodeCoreAccent: '#1447E6',
    waveBg: '#FFFFFF',
    waveAccent: '#1447E6',
    waveDark: (ratio: number) => `rgba(19, 22, 27, ${0.28 + (ratio - 0.5) * 0.9})`,
    waveLight: (ratio: number) => `rgba(85, 94, 109, ${0.12 + ratio * 0.22})`,
  },
} as const;

/**
 * Hero high-DPI canvas: Precision architectural glass-and-charcoal lattice
 * with smooth harmonic motion, subtle mouse parallax, and gliding packets.
 * Animation geometry, speed, and physics are untouched; only palette adapts to theme.
 */
export function CryptoLatticeCanvas({
  className = '',
  theme = 'stone',
}: {
  className?: string;
  theme?: VulgoneTheme;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const themeRef = useRef<VulgoneTheme>(theme);
  const redrawRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    themeRef.current = theme;
    if (redrawRef.current) redrawRef.current();
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced = prefersReducedMotion();
    let rafId = 0;
    let width = 0;
    let height = 0;
    let mouseX = 0;
    let mouseY = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;

    interface LatticeNode {
      baseX: number;
      baseY: number;
      z: number;
      phase: number;
      radius: number;
      accent: boolean;
    }

    interface Packet {
      from: number;
      to: number;
      progress: number;
      speed: number;
      cobalt: boolean;
    }

    const nodes: LatticeNode[] = [];
    const cols = 5;
    const rows = 4;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const nx = (c / (cols - 1) - 0.5) * 0.72;
        const ny = (r / (rows - 1) - 0.5) * 0.66;
        const offsetX = r % 2 === 1 ? 0.055 : -0.025;
        const dist = Math.hypot(nx, ny);
        nodes.push({
          baseX: nx + offsetX,
          baseY: ny,
          z: (Math.sin(c * 1.1 + r * 0.9) * 0.5 + 0.5) * 0.8 + (1 - dist) * 0.25,
          phase: c * 0.75 + r * 1.05,
          radius: dist < 0.28 ? 4.4 : 3.0,
          accent: (r === 1 && c === 2) || (r === 2 && c === 1) || (r === 2 && c === 3),
        });
      }
    }

    const edges: Array<[number, number]> = [];
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const d = Math.hypot(nodes[i].baseX - nodes[j].baseX, nodes[i].baseY - nodes[j].baseY);
        if (d < 0.29) {
          edges.push([i, j]);
        }
      }
    }

    const packets: Packet[] = Array.from({ length: 14 }, (_, idx) => {
      const edge = edges[(idx * 3) % edges.length];
      return {
        from: idx % 2 === 0 ? edge[0] : edge[1],
        to: idx % 2 === 0 ? edge[1] : edge[0],
        progress: (idx * 0.19) % 1,
        speed: 0.0042 + (idx % 4) * 0.0014,
        cobalt: idx % 3 === 0,
      };
    });

    let resizeRafId = 0;
    let lastPixelW = 0;
    let lastPixelH = 0;

    const resize = () => {
      const container = canvas.parentElement ?? canvas;
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const nextW = Math.max(1, Math.round(rect.width));
      const nextH = Math.max(1, Math.round(rect.height));
      const pixelW = Math.round(nextW * dpr);
      const pixelH = Math.round(nextH * dpr);
      if (pixelW === lastPixelW && pixelH === lastPixelH) return;
      width = nextW;
      height = nextH;
      lastPixelW = pixelW;
      lastPixelH = pixelH;
      canvas.width = pixelW;
      canvas.height = pixelH;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (timeMs: number) => {
      const pal = CANVAS_PALETTES[themeRef.current];
      const t = timeMs * 0.001;
      mouseX += (targetMouseX - mouseX) * 0.06;
      mouseY += (targetMouseY - mouseY) * 0.06;

      const bgGrad = ctx.createLinearGradient(0, 0, width, height);
      bgGrad.addColorStop(0, pal.bgStart);
      bgGrad.addColorStop(0.55, pal.bgMid);
      bgGrad.addColorStop(1, pal.bgEnd);
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      ctx.strokeStyle = pal.grid;
      ctx.lineWidth = 1;
      const step = 36;
      for (let x = step; x < width; x += step) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = step; y < height; y += step) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      const cx = width * 0.5 + mouseX * 10;
      const cy = height * 0.5 + mouseY * 8;
      const ringBase = Math.min(width, height) * 0.37;

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(t * 0.09);
      ctx.strokeStyle = pal.ringOuter;
      ctx.lineWidth = 1.2;
      ctx.setLineDash([4, 8]);
      ctx.beginPath();
      ctx.arc(0, 0, ringBase, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.rotate(-t * 0.16);
      ctx.strokeStyle = pal.ringAccent;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(0, 0, ringBase * 0.82, 0.4, Math.PI * 0.92);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 0, ringBase * 0.82, Math.PI + 0.4, Math.PI * 1.92);
      ctx.stroke();
      ctx.restore();

      const scaleX = width * 0.95;
      const scaleY = height * 0.92;
      const projected = nodes.map((n) => {
        const floatX = Math.sin(t * 0.85 + n.phase) * 7;
        const floatY = Math.cos(t * 0.72 + n.phase * 1.2) * 6;
        const parX = mouseX * (8 + n.z * 16);
        const parY = mouseY * (6 + n.z * 14);
        return {
          x: width * 0.5 + n.baseX * scaleX + floatX + parX,
          y: height * 0.5 + n.baseY * scaleY + floatY + parY,
          z: n.z,
          radius: n.radius,
          accent: n.accent,
        };
      });

      const facetAlpha = 0.03 + Math.sin(t * 0.6) * 0.01;
      ctx.fillStyle = pal.facetDark(facetAlpha);
      if (projected.length > 12) {
        ctx.beginPath();
        ctx.moveTo(projected[6].x, projected[6].y);
        ctx.lineTo(projected[7].x, projected[7].y);
        ctx.lineTo(projected[12].x, projected[12].y);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = pal.facetAccent(0.065 + Math.cos(t * 0.8) * 0.02);
        ctx.beginPath();
        ctx.moveTo(projected[7].x, projected[7].y);
        ctx.lineTo(projected[8].x, projected[8].y);
        ctx.lineTo(projected[12].x, projected[12].y);
        ctx.closePath();
        ctx.fill();
      }

      for (const [i, j] of edges) {
        const a = projected[i];
        const b = projected[j];
        const isAccent = a.accent && b.accent;
        ctx.strokeStyle = isAccent ? pal.edgeAccent : pal.edgeBase;
        ctx.lineWidth = isAccent ? 1.4 : 1;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }

      for (const p of packets) {
        if (!reduced) {
          p.progress += p.speed;
          if (p.progress >= 1) {
            p.progress = 0;
            const nextEdge = edges[Math.floor(Math.random() * edges.length)];
            p.from = Math.random() > 0.5 ? nextEdge[0] : nextEdge[1];
            p.to = p.from === nextEdge[0] ? nextEdge[1] : nextEdge[0];
          }
        }
        const a = projected[p.from];
        const b = projected[p.to];
        const px = a.x + (b.x - a.x) * p.progress;
        const py = a.y + (b.y - a.y) * p.progress;

        ctx.beginPath();
        ctx.arc(px, py, p.cobalt ? 3.2 : 2.3, 0, Math.PI * 2);
        ctx.fillStyle = p.cobalt ? pal.packetAccent : pal.packetBase;
        ctx.fill();

        if (p.cobalt) {
          ctx.beginPath();
          ctx.arc(px, py, 7, 0, Math.PI * 2);
          ctx.fillStyle = pal.packetHalo;
          ctx.fill();
        }
      }

      for (const n of projected) {
        if (n.accent) {
          const halo = 11 + Math.sin(t * 2 + n.x * 0.01) * 3;
          ctx.beginPath();
          ctx.arc(n.x, n.y, halo, 0, Math.PI * 2);
          ctx.strokeStyle = pal.nodeHalo;
          ctx.lineWidth = 1;
          ctx.stroke();
        }

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius + 3, 0, Math.PI * 2);
        ctx.fillStyle = pal.nodeShell;
        ctx.fill();
        ctx.strokeStyle = n.accent ? pal.nodeStrokeAccent : pal.nodeStrokeBase;
        ctx.lineWidth = 1.25;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius * 0.72, 0, Math.PI * 2);
        ctx.fillStyle = n.accent ? pal.nodeCoreAccent : pal.nodeCoreBase;
        ctx.fill();
      }

      if (!reduced) {
        rafId = requestAnimationFrame(draw);
      }
    };

    const scheduleResize = () => {
      if (resizeRafId) cancelAnimationFrame(resizeRafId);
      resizeRafId = requestAnimationFrame(() => {
        resizeRafId = 0;
        resize();
        if (reduced) draw(0);
      });
    };

    redrawRef.current = () => {
      if (reduced) draw(0);
    };

    resize();
    const ro = new ResizeObserver(scheduleResize);
    ro.observe(canvas.parentElement ?? canvas);

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      targetMouseX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      targetMouseY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };
    const onPointerLeave = () => {
      targetMouseX = 0;
      targetMouseY = 0;
    };

    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerleave', onPointerLeave);

    draw(0);

    return () => {
      redrawRef.current = null;
      cancelAnimationFrame(rafId);
      if (resizeRafId) cancelAnimationFrame(resizeRafId);
      ro.disconnect();
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerleave', onPointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-label="Animated cryptographic node lattice illustrating interconnected cybersecurity and AI defenses"
      className={`block h-full w-full ${className}`}
    />
  );
}

/**
 * Animated SVG visual for the featured Cybersecurity capability card.
 * Uses CSS variables so stroke/fill harmonize across Stone and Light themes.
 */
export function LayeredShieldMotion() {
  return (
    <div
      className="relative flex h-full w-full items-center justify-center overflow-hidden p-6"
      style={{
        background:
          'linear-gradient(135deg, var(--vg-surface-alt) 0%, var(--vg-surface-muted) 55%, var(--vg-surface) 100%)',
      }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 280 220" className="h-full max-h-[220px] w-full max-w-[280px]">
        <defs>
          <style>{`
            @keyframes vg-spin-cw { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
            @keyframes vg-spin-ccw { from { transform: rotate(360deg); } to { transform: rotate(0deg); } }
            @keyframes vg-pulse-ring { 0%, 100% { opacity: 0.35; transform: scale(1); } 50% { opacity: 0.85; transform: scale(1.04); } }
            .vg-cw { transform-origin: 140px 110px; animation: vg-spin-cw 22s linear infinite; }
            .vg-ccw { transform-origin: 140px 110px; animation: vg-spin-ccw 16s linear infinite; }
            .vg-pulse { transform-origin: 140px 110px; animation: vg-pulse-ring 4.2s ease-in-out infinite; }
            @media (prefers-reduced-motion: reduce) {
              .vg-cw, .vg-ccw, .vg-pulse { animation: none; }
            }
          `}</style>
        </defs>

        <line x1="20" y1="110" x2="260" y2="110" stroke="var(--vg-ink)" strokeOpacity="0.08" />
        <line x1="140" y1="14" x2="140" y2="206" stroke="var(--vg-ink)" strokeOpacity="0.08" />

        <circle cx="140" cy="110" r="82" fill="none" stroke="var(--vg-ink)" strokeOpacity="0.14" strokeWidth="1" />
        <g className="vg-cw">
          <circle
            cx="140"
            cy="110"
            r="68"
            fill="none"
            stroke="var(--vg-ink)"
            strokeOpacity="0.34"
            strokeWidth="2.2"
            strokeDasharray="34 14 8 14"
          />
          <circle cx="208" cy="110" r="3" fill="var(--vg-ink)" />
        </g>

        <g className="vg-ccw">
          <circle
            cx="140"
            cy="110"
            r="50"
            fill="none"
            stroke="var(--vg-accent)"
            strokeWidth="2.4"
            strokeDasharray="58 100"
            strokeLinecap="round"
          />
          <circle
            cx="140"
            cy="110"
            r="50"
            fill="none"
            stroke="var(--vg-ink)"
            strokeOpacity="0.2"
            strokeWidth="1.2"
          />
        </g>

        <circle
          className="vg-pulse"
          cx="140"
          cy="110"
          r="33"
          fill="var(--vg-surface)"
          stroke="var(--vg-ink)"
          strokeOpacity="0.28"
          strokeWidth="1.4"
        />

        <path
          d="M140 94 L154 100 V112 C154 121.5 147.8 128.5 140 131.5 C132.2 128.5 126 121.5 126 112 V100 Z"
          fill="var(--vg-ink)"
        />
        <path
          d="M135 112.5 L138.6 116 L145.8 108.4"
          fill="none"
          stroke="var(--vg-surface)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

/**
 * Animated SVG visual for the featured AI & RAG capability card.
 * Uses CSS variables so colors stay harmonious across Stone and Light themes.
 */
export function NeuralTopologyMotion() {
  return (
    <div
      className="relative flex h-full w-full items-center justify-center overflow-hidden p-6"
      style={{
        background:
          'linear-gradient(135deg, var(--vg-surface-alt) 0%, var(--vg-surface-muted) 55%, var(--vg-surface) 100%)',
      }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 280 220" className="h-full max-h-[220px] w-full max-w-[280px]">
        <defs>
          <style>{`
            @keyframes vg-flow { to { stroke-dashoffset: -28; } }
            @keyframes vg-breathe { 0%, 100% { transform: scale(1); opacity: 0.9; } 50% { transform: scale(1.12); opacity: 0.45; } }
            @keyframes vg-drift { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-4px); } }
            .vg-line { stroke-dasharray: 6 8; animation: vg-flow 2.8s linear infinite; }
            .vg-node-halo { transform-origin: 140px 110px; animation: vg-breathe 3.6s ease-in-out infinite; }
            .vg-drift-a { animation: vg-drift 4.5s ease-in-out infinite; }
            .vg-drift-b { animation: vg-drift 5.2s ease-in-out infinite reverse; }
            @media (prefers-reduced-motion: reduce) {
              .vg-line, .vg-node-halo, .vg-drift-a, .vg-drift-b { animation: none; }
            }
          `}</style>
        </defs>

        <g stroke="var(--vg-ink)" strokeOpacity="0.18" strokeWidth="1.2">
          <line x1="48" y1="62" x2="140" y2="110" />
          <line x1="48" y1="158" x2="140" y2="110" />
          <line x1="92" y1="40" x2="140" y2="110" />
          <line x1="92" y1="180" x2="140" y2="110" />
          <line x1="140" y1="110" x2="232" y2="72" />
          <line x1="140" y1="110" x2="232" y2="148" />
          <line x1="140" y1="110" x2="196" y2="180" />
          <line x1="140" y1="110" x2="196" y2="42" />
        </g>

        <line x1="48" y1="62" x2="140" y2="110" stroke="var(--vg-signal)" strokeWidth="1.8" className="vg-line" />
        <line x1="140" y1="110" x2="232" y2="72" stroke="var(--vg-signal)" strokeWidth="1.8" className="vg-line" />
        <line x1="92" y1="180" x2="140" y2="110" stroke="var(--vg-accent)" strokeOpacity="0.78" strokeWidth="1.5" className="vg-line" />

        <g className="vg-drift-a">
          <circle cx="48" cy="62" r="8" fill="var(--vg-surface)" stroke="var(--vg-ink)" strokeWidth="1.5" />
          <circle cx="48" cy="62" r="3" fill="var(--vg-accent)" />
          <circle cx="196" cy="42" r="7" fill="var(--vg-surface)" stroke="var(--vg-ink)" strokeOpacity="0.5" strokeWidth="1.3" />
          <circle cx="196" cy="42" r="2.5" fill="var(--vg-ink)" />
          <circle cx="232" cy="148" r="8" fill="var(--vg-surface)" stroke="var(--vg-ink)" strokeOpacity="0.55" strokeWidth="1.4" />
          <circle cx="232" cy="148" r="2.8" fill="var(--vg-ink)" />
        </g>

        <g className="vg-drift-b">
          <circle cx="48" cy="158" r="7" fill="var(--vg-surface)" stroke="var(--vg-ink)" strokeOpacity="0.45" strokeWidth="1.3" />
          <circle cx="48" cy="158" r="2.5" fill="var(--vg-ink)" />
          <circle cx="92" cy="40" r="6.5" fill="var(--vg-surface)" stroke="var(--vg-ink)" strokeOpacity="0.45" strokeWidth="1.3" />
          <circle cx="92" cy="180" r="8" fill="var(--vg-surface)" stroke="var(--vg-accent)" strokeOpacity="0.65" strokeWidth="1.4" />
          <circle cx="92" cy="180" r="2.8" fill="var(--vg-accent)" />
          <circle cx="232" cy="72" r="9" fill="var(--vg-surface)" stroke="var(--vg-signal)" strokeWidth="1.6" />
          <circle cx="232" cy="72" r="3.4" fill="var(--vg-signal)" />
          <circle cx="196" cy="180" r="6.5" fill="var(--vg-surface)" stroke="var(--vg-ink)" strokeOpacity="0.45" strokeWidth="1.3" />
        </g>

        <circle cx="140" cy="110" r="28" fill="none" stroke="var(--vg-accent)" strokeOpacity="0.32" strokeWidth="1.4" className="vg-node-halo" />
        <polygon
          points="140,88 159,99 159,121 140,132 121,121 121,99"
          fill="var(--vg-ink)"
        />
        <circle cx="140" cy="110" r="6" fill="var(--vg-accent-on-dark)" />
      </svg>
    </div>
  );
}

/**
 * High-DPI Canvas wave contour animation for the Threat Intelligence header.
 * Keeps exact wave math & timing while painting with the active theme palette.
 */
export function SignalWaveformCanvas({
  className = '',
  theme = 'stone',
}: {
  className?: string;
  theme?: VulgoneTheme;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const themeRef = useRef<VulgoneTheme>(theme);
  const redrawRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    themeRef.current = theme;
    if (redrawRef.current) redrawRef.current();
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced = prefersReducedMotion();
    let rafId = 0;
    let width = 0;
    let height = 0;

    let resizeRafId = 0;
    let lastPixelW = 0;
    let lastPixelH = 0;

    const resize = () => {
      const container = canvas.parentElement ?? canvas;
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const nextW = Math.max(1, Math.round(rect.width));
      const nextH = Math.max(1, Math.round(rect.height));
      const pixelW = Math.round(nextW * dpr);
      const pixelH = Math.round(nextH * dpr);
      if (pixelW === lastPixelW && pixelH === lastPixelH) return;
      width = nextW;
      height = nextH;
      lastPixelW = pixelW;
      lastPixelH = pixelH;
      canvas.width = pixelW;
      canvas.height = pixelH;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (timeMs: number) => {
      const pal = CANVAS_PALETTES[themeRef.current];
      const t = timeMs * 0.0011;
      ctx.fillStyle = pal.waveBg;
      ctx.fillRect(0, 0, width, height);

      const lineCount = 16;
      for (let i = 0; i < lineCount; i++) {
        const ratio = i / (lineCount - 1);
        const baseY = height * (0.14 + ratio * 0.72);
        const isAccent = i === 10;
        const isDark = i >= 9;

        ctx.beginPath();
        const segments = 64;
        for (let s = 0; s <= segments; s++) {
          const x = (s / segments) * width;
          const nx = s / segments;
          const envelope = Math.sin(nx * Math.PI);
          const wave =
            Math.sin(nx * 6.5 - t + i * 0.28) * 14 * envelope +
            Math.cos(nx * 11 + t * 0.7 + i * 0.16) * 5 * envelope;
          const y = baseY + wave;
          if (s === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }

        ctx.strokeStyle = isAccent
          ? pal.waveAccent
          : isDark
            ? pal.waveDark(ratio)
            : pal.waveLight(ratio);
        ctx.lineWidth = isAccent ? 2 : isDark ? 1.35 : 1;
        ctx.stroke();
      }

      if (!reduced) {
        rafId = requestAnimationFrame(draw);
      }
    };

    const scheduleResize = () => {
      if (resizeRafId) cancelAnimationFrame(resizeRafId);
      resizeRafId = requestAnimationFrame(() => {
        resizeRafId = 0;
        resize();
        if (reduced) draw(0);
      });
    };

    redrawRef.current = () => {
      if (reduced) draw(0);
    };

    resize();
    const ro = new ResizeObserver(scheduleResize);
    ro.observe(canvas.parentElement ?? canvas);

    draw(0);

    return () => {
      redrawRef.current = null;
      cancelAnimationFrame(rafId);
      if (resizeRafId) cancelAnimationFrame(resizeRafId);
      ro.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-label="Animated encrypted signal wave contours"
      className={`block h-full w-full ${className}`}
    />
  );
}
