import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  size: number;
  color: string;
  decay: number;
  gravity: number;
}

interface Bokeh {
  x: number;
  y: number;
  r: number;
  vy: number;
  vx: number;
  alpha: number;
  phase: number;
}

interface FireworksCanvasProps {
  burstKey: number;
}

const COLORS = ['#f2ddb4', '#e8c586', '#d98c82', '#fff4dc', '#d4a657'];

export function FireworksCanvas({ burstKey }: FireworksCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const bokehRef = useRef<Bokeh[]>([]);
  const spawnBurstRef = useRef<((x: number, y: number, count?: number) => void) | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let rafId = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    // Seed gentle ambient bokeh dust
    bokehRef.current = Array.from({ length: width < 640 ? 22 : 38 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 0.8 + Math.random() * 2.1,
      vy: -0.08 - Math.random() * 0.18,
      vx: (Math.random() - 0.5) * 0.12,
      alpha: 0.12 + Math.random() * 0.28,
      phase: Math.random() * Math.PI * 2,
    }));

    const spawnBurst = (cx: number, cy: number, count = 42) => {
      if (reducedMotion) return;
      for (let i = 0; i < count; i += 1) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.22;
        const speed = 1.6 + Math.random() * 4.4;
        particlesRef.current.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.4,
          alpha: 1,
          size: 1.4 + Math.random() * 2.4,
          color: COLORS[Math.floor(Math.random() * COLORS.length)],
          decay: 0.012 + Math.random() * 0.014,
          gravity: 0.055,
        });
      }
    };

    spawnBurstRef.current = spawnBurst;

    let t = 0;
    const tick = () => {
      t += 0.015;
      ctx.clearRect(0, 0, width, height);

      // Ambient drifting champagne motes
      for (const b of bokehRef.current) {
        if (!reducedMotion) {
          b.y += b.vy;
          b.x += b.vx;
          if (b.y < -10) {
            b.y = height + 10;
            b.x = Math.random() * width;
          }
          if (b.x < -10) b.x = width + 10;
          if (b.x > width + 10) b.x = -10;
        }
        const twinkle = 0.7 + Math.sin(t * 2 + b.phase) * 0.3;
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(232, 197, 134, ${b.alpha * twinkle})`;
        ctx.fill();
      }

      // Active firework spark particles
      const alive: Particle[] = [];
      for (const p of particlesRef.current) {
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.982;
        p.vy = p.vy * 0.982 + p.gravity;
        p.alpha -= p.decay;
        if (p.alpha > 0.02) {
          alive.push(p);
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.globalAlpha = Math.max(0, p.alpha);
          ctx.fillStyle = p.color;
          ctx.fill();
          ctx.globalAlpha = 1;
        }
      }
      particlesRef.current = alive;

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    window.addEventListener('resize', resize);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  // Trigger a graceful salvo whenever burstKey increments
  useEffect(() => {
    if (burstKey === 0 || !spawnBurstRef.current) return;
    const w = window.innerWidth;
    const h = window.innerHeight;
    const spawn = spawnBurstRef.current;

    spawn(w * 0.28, h * 0.28, 38);
    const t1 = window.setTimeout(() => spawn(w * 0.72, h * 0.24, 44), 240);
    const t2 = window.setTimeout(() => spawn(w * 0.5, h * 0.34, 52), 520);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [burstKey]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 h-full w-full"
    />
  );
}
