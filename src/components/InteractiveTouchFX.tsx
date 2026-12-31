import { useEffect, useRef } from 'react';

type ShapeKind = 'heart' | 'star' | 'sparkle' | 'diamond' | 'circle' | 'ring' | 'petal' | 'emoji';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  shape: ShapeKind;
  emoji?: string;
  alpha: number;
  decay: number;
  rotation: number;
  vr: number;
  grow: number;
}

const SHAPES: ShapeKind[] = ['heart', 'star', 'sparkle', 'diamond', 'circle', 'ring', 'petal', 'emoji'];
const BURST_EMOJIS = ['😁', '❤️', '💖', '✨', '🥰', '🌸', '🫶', '💫', '💛', '🎉'];
const PALETTE = [
  '#ff5a87',
  '#ff9ebb',
  '#f4cc7b',
  '#ff9f6e',
  '#c89eff',
  '#7ce0ff',
  '#8ff0c8',
  '#fff2d6',
  '#ffd166',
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
    let lastTapTime = 0;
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
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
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
        p.vy = p.vy * 0.965 + (p.shape === 'ring' ? 0 : 0.042);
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
            case 'emoji':
              ctx.font = `${p.size * 1.9}px "Apple Color Emoji", "Noto Color Emoji", "Segoe UI Emoji", sans-serif`;
              ctx.fillText(p.emoji ?? '❤️', 0, 0);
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

    const spawnTapBurst = (x: number, y: number, isDouble: boolean) => {
      particles.push({
        x,
        y,
        vx: 0,
        vy: 0,
        size: isDouble ? 14 : 10,
        color: nextColor(),
        shape: 'ring',
        alpha: 0.92,
        decay: isDouble ? 0.026 : 0.032,
        rotation: 0,
        vr: 0,
        grow: isDouble ? 3.8 : 2.8,
      });

      const count = isDouble ? 28 : 16;
      for (let i = 0; i < count; i += 1) {
        const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.28;
        const speed = (isDouble ? 2.4 : 1.7) + Math.random() * (isDouble ? 5.2 : 4.2);
        const shape = isDouble && i % 3 === 0 ? 'emoji' : SHAPES[i % SHAPES.length];
        particles.push({
          x,
          y,
          vx: Math.cos(ang) * speed,
          vy: Math.sin(ang) * speed - 0.9,
          size: shape === 'emoji' ? 11 + Math.random() * 6 : 7 + Math.random() * 8,
          color: nextColor(),
          shape,
          emoji: BURST_EMOJIS[Math.floor(Math.random() * BURST_EMOJIS.length)],
          alpha: 0.98,
          decay: 0.017 + Math.random() * 0.012,
          rotation: shape === 'emoji' ? (Math.random() - 0.5) * 0.4 : Math.random() * Math.PI * 2,
          vr: (Math.random() - 0.5) * (shape === 'emoji' ? 0.04 : 0.14),
          grow: 0,
        });
      }
      if (particles.length > 200) {
        particles = particles.slice(-200);
      }
      wake();
    };

    const spawnDragTrail = (x: number, y: number, dx: number, dy: number) => {
      const count = 3;
      for (let i = 0; i < count; i += 1) {
        const shape = SHAPES[Math.floor(Math.random() * SHAPES.length)];
        particles.push({
          x: x + (Math.random() - 0.5) * 14,
          y: y + (Math.random() - 0.5) * 14,
          vx: dx * 0.08 + (Math.random() - 0.5) * 1.3,
          vy: dy * 0.08 - 0.6 + (Math.random() - 0.5) * 1.2,
          size: shape === 'emoji' ? 9 + Math.random() * 5 : 6 + Math.random() * 8,
          color: nextColor(),
          shape,
          emoji: BURST_EMOJIS[Math.floor(Math.random() * BURST_EMOJIS.length)],
          alpha: 0.92,
          decay: 0.024 + Math.random() * 0.014,
          rotation: shape === 'emoji' ? 0 : Math.random() * Math.PI * 2,
          vr: (Math.random() - 0.5) * (shape === 'emoji' ? 0.04 : 0.15),
          grow: 0.03,
        });
      }
      if (particles.length > 200) {
        particles = particles.slice(-200);
      }
      wake();
    };

    const onPointerDown = (e: PointerEvent) => {
      const now = performance.now();
      const isDouble = now - lastTapTime < 300;
      lastTapTime = now;
      isPointerDown = true;
      lastDragX = e.clientX;
      lastDragY = e.clientY;
      spawnTapBurst(e.clientX, e.clientY, isDouble);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isPointerDown && e.pointerType === 'mouse') {
        const dist = Math.hypot(e.clientX - lastDragX, e.clientY - lastDragY);
        if (dist > 48) {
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
