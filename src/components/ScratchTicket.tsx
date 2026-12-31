import { useCallback, useEffect, useRef, useState } from 'react';
import { Eye, RotateCcw } from 'lucide-react';

interface ScratchTicketProps {
  onRevealed: () => void;
}

export function ScratchTicket({ onRevealed }: ScratchTicketProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const drawingRef = useRef(false);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [progress, setProgress] = useState(0);
  const announcedRef = useRef(false);

  const paintFoil = useCallback(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const rect = container.getBoundingClientRect();
    const width = Math.max(260, Math.floor(rect.width));
    const height = Math.max(180, Math.floor(rect.height));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalCompositeOperation = 'source-over';

    // Brushed champagne-gold foil surface
    const grad = ctx.createLinearGradient(0, 0, width, height);
    grad.addColorStop(0, '#c8a05a');
    grad.addColorStop(0.32, '#f0d79e');
    grad.addColorStop(0.65, '#cfa65d');
    grad.addColorStop(1, '#a97e37');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    // Subtle metallic diagonal sheen strokes
    ctx.strokeStyle = 'rgba(255, 250, 232, 0.22)';
    ctx.lineWidth = 1;
    for (let i = -height; i < width + height; i += 14) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i - height * 0.45, height);
      ctx.stroke();
    }

    // Center prompt copy on foil
    ctx.fillStyle = 'rgba(22, 16, 26, 0.78)';
    ctx.textAlign = 'center';
    ctx.font = '600 13px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('SCRATCH TO REVEAL', width / 2, height / 2 - 10);
    ctx.font = 'italic 600 22px "Cormorant Garamond", Georgia, serif';
    ctx.fillText('A Golden Ticket for Hemu', width / 2, height / 2 + 18);
  }, []);

  useEffect(() => {
    paintFoil();
    const handleResize = () => {
      if (!revealed) paintFoil();
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [paintFoil, revealed]);

  const measureScratch = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    if (w === 0 || h === 0) return;

    const data = ctx.getImageData(0, 0, w, h).data;
    let transparent = 0;
    let sampled = 0;
    // Sample every 24th pixel for snappy mobile performance
    const step = 4 * 24;
    for (let i = 3; i < data.length; i += step) {
      sampled += 1;
      if (data[i] < 40) transparent += 1;
    }
    const pct = sampled > 0 ? Math.min(100, Math.round((transparent / sampled) * 100)) : 0;
    setProgress(pct);
    if (pct >= 46 && !announcedRef.current) {
      announcedRef.current = true;
      setRevealed(true);
      onRevealed();
    }
  };

  const getPos = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  };

  const scratchTo = (x: number, y: number) => {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.globalCompositeOperation = 'destination-out';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 42;

    if (lastPointRef.current) {
      ctx.beginPath();
      ctx.moveTo(lastPointRef.current.x, lastPointRef.current.y);
      ctx.lineTo(x, y);
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.arc(x, y, 22, 0, Math.PI * 2);
    ctx.fill();
    lastPointRef.current = { x, y };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (revealed) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    drawingRef.current = true;
    lastPointRef.current = null;
    const { x, y } = getPos(e);
    scratchTo(x, y);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawingRef.current || revealed) return;
    const { x, y } = getPos(e);
    scratchTo(x, y);
  };

  const handlePointerUp = () => {
    if (!drawingRef.current) return;
    drawingRef.current = false;
    lastPointRef.current = null;
    measureScratch();
  };

  const handleReset = () => {
    announcedRef.current = false;
    setRevealed(false);
    setProgress(0);
    window.requestAnimationFrame(() => paintFoil());
  };

  const handleInstantReveal = () => {
    if (!announcedRef.current) {
      announcedRef.current = true;
      onRevealed();
    }
    setRevealed(true);
    setProgress(100);
  };

  return (
    <div className="flex flex-col">
      <div
        ref={containerRef}
        className="relative min-h-[210px] w-full overflow-hidden rounded-2xl border border-[#e8c586]/30 bg-[#1a1420] p-6 sm:min-h-[225px]"
      >
        {/* Revealed Content underneath */}
        <div className="flex h-full min-h-[162px] flex-col items-center justify-center text-center">
          <p className="text-xs text-[#e8c586]">Golden Coupon · Valid All of 2027</p>
          <h3 className="mt-2 font-display text-3xl font-semibold leading-tight text-[#f5efe6] sm:text-[34px]">
            One Wish Granted, Hemu
          </h3>
          <p className="mt-2 max-w-sm text-sm leading-relaxed text-[#b7abbe]">
            Redeemable anytime in 2027 for your favorite dinner, shopping trip, movie night, or a
            spontaneous day out — completely on me.
          </p>
        </div>

        {/* Foil Canvas Layer */}
        <canvas
          ref={canvasRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          aria-label="Scratch golden foil to reveal Hemu's secret 2027 coupon"
          className={`absolute inset-0 h-full w-full touch-none transition-opacity duration-500 ${
            revealed ? 'pointer-events-none opacity-0' : 'cursor-crosshair opacity-100'
          }`}
        />
      </div>

      {/* Accessible Controls below ticket */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-3 text-xs text-[#b7abbe]">
        <span className="tabular-nums">
          {revealed ? 'Ticket unlocked' : `Drag finger or mouse · ${progress}% cleared`}
        </span>
        <div className="flex items-center gap-3">
          {!revealed ? (
            <button
              type="button"
              onClick={handleInstantReveal}
              className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-medium text-[#e8c586] transition-opacity hover:opacity-80 whitespace-nowrap shrink-0"
            >
              <Eye className="h-3.5 w-3.5" />
              Reveal now
            </button>
          ) : (
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-medium text-[#e8c586] transition-opacity hover:opacity-80 whitespace-nowrap shrink-0"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset foil
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
