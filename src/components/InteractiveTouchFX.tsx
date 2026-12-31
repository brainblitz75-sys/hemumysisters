import { useEffect, useRef } from 'react';

type ShapeKind = 'heart' | 'star' | 'sparkle' | 'diamond' | 'circle' | 'ring' | 'petal';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  shape: ShapeKind;
  alpha: number;
  decay: number;
  rotation: number;
  vr: number;
  grow: number;
}

const SHAPES: ShapeKind[] = ['heart', 'star', 'sparkle', 'diamond', 'circle', 'ring', 'petal'];
const PALETTE = [
  '#ff5a87', // rose red
  '#ff9ebb', // blush pink
  '#f4cc7b', // champagne gold
  '#ff9f6e', // warm coral
  '#c89eff', // soft lavender
  '#7ce0ff', // sky cyan
  '#8ff0c8', // mint glow
  '#fff2d6', // ivory star
  '#ffd166', // amber gold
];

function drawHeart(ctx: CanvasRenderingContext2D, r: number) {
  ctx.beginPath();
  ctx.moveTo(0, r * 0.35);
  ctx.bezierCurveTo(-r * 0.95, -r * 0.25, -r * 0.95, -r * 1.05, 0, -r * 0.45);
  ctx.bezierCurveTo(r * 0.95, -r * 1.05, r * 0.95, -r * 0.25, 0, r * 0.35);
  ctx.closePath();
  ctx.fill();
}

function drawStar(ctx: CanvasRenderingContext2D, r: number) {
  ctx.beginPath();
  for (let i = 0; i < 10; i += 1) {
    const rad = i % 2 === 0 ? r : r * 0.45;
    const ang = (Math.PI * i) / 5 - Math.PI / 2;
    const px = Math.cos(ang) * rad;
    const py = Math.sin(ang) * rad;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
}

function drawSparkle(ctx: CanvasRenderingContext2D, r: number) {
  ctx.beginPath();
  ctx.moveTo(0, -r);
  ctx.quadraticCurveTo(0, 0, r, 0);
  ctx.quadraticCurveTo(0, 0, 0, r);
  ctx.quadraticCurveTo(0, 0, -r, 0);
  ctx.quadraticCurveTo(0, 0, 0, -r);
  ctx.closePath();
  ctx.fill();
}

function drawDiamond(ctx: CanvasRenderingContext2D, r: number) {
  ctx.beginPath();
  ctx.moveTo(0, -r);
  ctx.lineTo(r * 0.72, 0);
  ctx.lineTo(0, r);
  ctx.lineTo(-r * 0.72, 0);
  ctx.closePath();
  ctx.fill();
}

function drawPetal(ctx: CanvasRenderingContext2D, r: number) {
  ctx.beginPath();
  ctx.ellipse(0, 0, r * 0.48, r, 0, 0, Math.PI * 2);
  ctx.fill();
}

export function InteractiveTouchFX() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let rafId: number | null = null;
    let particles: Particle[] = [];
    let isPointerDown = false;
    let lastDragX = 0;
    let lastDragY = 0;
    let colorCursor = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const nextColor = () => {
      const c = PALETTE[colorCursor % PALETTE.length];
      colorCursor += 1;
      return c;
    };

    const tick = () => {
      ctx.clearRect(0, 0, width, height);

      const alive: Particle[] = [];
      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.965;
        p.vy = p.vy * 0.965 + (p.shape === 'ring' ? 0 : 0.04);
        p.rotation += p.vr;
        p.size += p.grow;
        p.alpha -= p.decay;

        if (p.alpha > 0.025) {
          alive.push(p);
          ctx.save();
          ctx.globalAlpha = p.alpha;
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation);
          ctx.fillStyle = p.color;
          ctx.strokeStyle = p.color;

          switch (p.shape) {
            case 'heart':
              drawHeart(ctx, p.size);
              break;
            case 'star':
              drawStar(ctx, p.size);
              break;
            case 'sparkle':
              drawSparkle(ctx, p.size);
              break;
            case 'diamond':
              drawDiamond(ctx, p.size);
              break;
            case 'petal':
              drawPetal(ctx, p.size);
              break;
            case 'ring':
              ctx.lineWidth = Math.max(1.2, p.size * 0.06);
              ctx.beginPath();
              ctx.arc(0, 0, p.size, 0, Math.PI * 2);
              ctx.stroke();
              break;
            default:
              ctx.beginPath();
              ctx.arc(0, 0, p.size * 0.65, 0, Math.PI * 2);
              ctx.fill();
              break;
          }
          ctx.restore();
        }
      }

      particles = alive;
      // Stop RAF completely when idle so CPU stays at 0%
      if (particles.length > 0) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = null;
        ctx.clearRect(0, 0, width, height);
      }
    };

    const wake = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const spawnTapBurst = (x: number, y: number) => {
      // Expanding colorful ripple ring
      particles.push({
        x,
        y,
        vx: 0,
        vy: 0,
        size: 10,
        color: nextColor(),
        shape: 'ring',
        alpha: 0.9,
        decay: 0.032,
        rotation: 0,
        vr: 0,
        grow: 2.8,
      });

      // Multi-shape multi-color burst
      const count = 18;
      for (let i = 0; i < count; i += 1) {
        const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.3;
        const speed = 1.8 + Math.random() * 4.4;
        particles.push({
          x,
          y,
          vx: Math.cos(ang) * speed,
          vy: Math.sin(ang) * speed - 0.8,
          size: 7 + Math.random() * 9,
          color: nextColor(),
          shape: SHAPES[i % SHAPES.length],
          alpha: 0.98,
          decay: 0.019 + Math.random() * 0.012,
          rotation: Math.random() * Math.PI * 2,
          vr: (Math.random() - 0.5) * 0.14,
          grow: 0,
        });
      }
      if (particles.length > 180) {
        particles = particles.slice(-180);
      }
      wake();
    };

    const spawnDragTrail = (x: number, y: number, dx: number, dy: number) => {
      const count = 3;
      for (let i = 0; i < count; i += 1) {
        particles.push({
          x: x + (Math.random() - 0.5) * 14,
          y: y + (Math.random() - 0.5) * 14,
          vx: dx * 0.08 + (Math.random() - 0.5) * 1.4,
          vy: dy * 0.08 - 0.6 + (Math.random() - 0.5) * 1.2,
          size: 6 + Math.random() * 9,
          color: nextColor(),
          shape: SHAPES[Math.floor(Math.random() * SHAPES.length)],
          alpha: 0.92,
          decay: 0.024 + Math.random() * 0.014,
          rotation: Math.random() * Math.PI * 2,
          vr: (Math.random() - 0.5) * 0.16,
          grow: 0.04,
        });
      }
      if (particles.length > 180) {
        particles = particles.slice(-180);
      }
      wake();
    };

    const onPointerDown = (e: PointerEvent) => {
      isPointerDown = true;
      lastDragX = e.clientX;
      lastDragY = e.clientY;
      spawnTapBurst(e.clientX, e.clientY);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isPointerDown && e.pointerType === 'mouse') {
        // Also gently sprinkle on hover-move with distance throttle on laptop
        const dist = Math.hypot(e.clientX - lastDragX, e.clientY - lastDragY);
        if (dist > 46) {
          spawnDragTrail(e.clientX, e.clientY, e.clientX - lastDragX, e.clientY - lastDragY);
          lastDragX = e.clientX;
          lastDragY = e.clientY;
        }
        return;
      }
      if (!isPointerDown) return;
      const dx = e.clientX - lastDragX;
      const dy = e.clientY - lastDragY;
      if (Math.hypot(dx, dy) > 8) {
        spawnDragTrail(e.clientX, e.clientY, dx, dy);
        lastDragX = e.clientX;
        lastDragY = e.clientY;
      }
    };

    const onPointerUp = () => {
      isPointerDown = false;
    };

    window.addEventListener('resize', resize);
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });
    window.addEventListener('pointercancel', onPointerUp, { passive: true });

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 h-full w-full"
    />
  );
}
