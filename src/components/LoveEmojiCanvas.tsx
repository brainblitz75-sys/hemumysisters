import { useEffect, useRef } from 'react';

interface FloatingEmoji {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  emoji: string;
  alpha: number;
  wobblePhase: number;
  wobbleSpeed: number;
  rotation: number;
  vr: number;
}

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  size: number;
  color: string;
}

interface LoveEmojiCanvasProps {
  burstKey: number;
}

// 12 warm celebratory love emojis distributed across 56 autonomous floating items
const EMOJIS = ['❤️', '💖', '💕', '✨', '🤍', '🌸', '🥰', '🫶', '💫', '💛', '🌹', '🎉'];
const SPARK_COLORS = ['#f2ddb4', '#e8c586', '#f2a6a6', '#fff4dc'];

export function LoveEmojiCanvas({ burstKey }: LoveEmojiCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const sparksRef = useRef<Spark[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let rafId = 0;

    // 56 autonomous floating love emojis rendered on a single lightweight canvas (zero DOM lag)
    const count = 56;
    const items: FloatingEmoji[] = [];

    const makeItem = (randomY: boolean): FloatingEmoji => ({
      x: Math.random() * width,
      y: randomY ? Math.random() * height : height + 24 + Math.random() * 80,
      vx: (Math.random() - 0.5) * 0.25,
      vy: -0.42 - Math.random() * 0.72,
      size: width < 640 ? 15 + Math.random() * 14 : 18 + Math.random() * 18,
      emoji: EMOJIS[Math.floor(Math.random() * EMOJIS.length)],
      alpha: 0.35 + Math.random() * 0.45,
      wobblePhase: Math.random() * Math.PI * 2,
      wobbleSpeed: 0.012 + Math.random() * 0.018,
      rotation: (Math.random() - 0.5) * 0.35,
      vr: (Math.random() - 0.5) * 0.008,
    });

    const resize = () => {
      // Cap DPR to 1.5 for silky 60fps on high-density mobile screens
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
    for (let i = 0; i < count; i += 1) {
      items.push(makeItem(true));
    }

    const tick = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw 56 smooth floating love emojis
      for (let i = 0; i < items.length; i += 1) {
        const it = items[i];
        if (!reducedMotion) {
          it.wobblePhase += it.wobbleSpeed;
          it.x += it.vx + Math.sin(it.wobblePhase) * 0.38;
          it.y += it.vy;
          it.rotation += it.vr;

          if (it.y < -36) {
            it.y = height + 28 + Math.random() * 40;
            it.x = Math.random() * width;
          }
          if (it.x < -30) it.x = width + 24;
          if (it.x > width + 30) it.x = -24;
        }

        // Smooth fade near top and bottom edges so they never pop in/out harshly
        const edgeFade =
          it.y < 90 ? Math.max(0, it.y / 90) : it.y > height - 70 ? Math.max(0, (height - it.y) / 70) : 1;

        ctx.save();
        ctx.globalAlpha = it.alpha * edgeFade;
        ctx.translate(it.x, it.y);
        ctx.rotate(it.rotation);
        ctx.font = `${it.size}px "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif`;
        ctx.fillText(it.emoji, 0, 0);
        ctx.restore();
      }

      // Draw gentle golden firework bursts
      const sparks = sparksRef.current;
      if (sparks.length > 0) {
        const next: Spark[] = [];
        for (let i = 0; i < sparks.length; i += 1) {
          const s = sparks[i];
          s.x += s.vx;
          s.y += s.vy;
          s.vx *= 0.975;
          s.vy = s.vy * 0.975 + 0.045;
          s.alpha -= 0.015;
          if (s.alpha > 0.03) {
            next.push(s);
            ctx.globalAlpha = s.alpha;
            ctx.fillStyle = s.color;
            ctx.beginPath();
            ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        ctx.globalAlpha = 1;
        sparksRef.current = next;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    window.addEventListener('resize', resize);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  // Spawn a gentle golden burst on celebration ticks
  useEffect(() => {
    if (burstKey === 0) return;
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    const w = window.innerWidth;
    const h = window.innerHeight;
    const cx = w * (0.25 + Math.random() * 0.5);
    const cy = h * (0.18 + Math.random() * 0.25);

    const newSparks: Spark[] = [];
    for (let i = 0; i < 26; i += 1) {
      const angle = (Math.PI * 2 * i) / 26 + (Math.random() - 0.5) * 0.2;
      const speed = 1.4 + Math.random() * 3.2;
      newSparks.push({
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 0.3,
        alpha: 0.95,
        size: 1.5 + Math.random() * 2,
        color: SPARK_COLORS[Math.floor(Math.random() * SPARK_COLORS.length)],
      });
    }
    sparksRef.current = [...sparksRef.current.slice(-60), ...newSparks];
  }, [burstKey]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-20 h-full w-full"
    />
  );
}
