import { Pause, Play } from 'lucide-react';
import type { TrackItem } from '../data/cards';

interface VinylShowcaseProps {
  currentTrack: TrackItem;
  isPlaying: boolean;
  onTogglePlay: () => void;
}

export function VinylShowcase({ currentTrack, isPlaying, onTogglePlay }: VinylShowcaseProps) {
  return (
    <div
      className="relative flex h-full min-h-[340px] flex-col justify-between overflow-hidden rounded-3xl border border-[#e8c586]/20 bg-[#16111b] p-6 sm:p-8"
      style={{
        backgroundImage:
          'radial-gradient(circle at 72% 28%, rgba(232,197,134,0.14), transparent 55%), radial-gradient(circle at 20% 85%, rgba(217,140,130,0.12), transparent 50%)',
      }}
    >
      {/* Top quiet dedication */}
      <div className="flex items-center justify-between gap-4">
        <span className="text-xs text-[#b7abbe]">Celebration Record · Side A</span>
        <span className="font-display text-lg font-semibold tabular-nums text-[#e8c586]">2027</span>
      </div>

      {/* Center Rotating Vinyl & Orbit Motif */}
      <div className="my-6 flex items-center justify-center">
        <button
          type="button"
          onClick={onTogglePlay}
          aria-label={isPlaying ? `Pause ${currentTrack.title}` : `Play ${currentTrack.title}`}
          className="group relative flex h-56 w-56 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e8c586] sm:h-64 sm:w-64"
        >
          {/* Outer celestial ring */}
          <svg
            viewBox="0 0 260 260"
            className="pointer-events-none absolute -inset-3 h-[calc(100%+24px)] w-[calc(100%+24px)]"
            fill="none"
            aria-hidden="true"
          >
            <circle
              cx="130"
              cy="130"
              r="124"
              stroke="#e8c586"
              strokeOpacity="0.22"
              strokeWidth="1"
              strokeDasharray="2 7"
            />
            <circle cx="130" cy="6" r="3" fill="#e8c586" fillOpacity="0.7" />
            <circle cx="130" cy="254" r="2.5" fill="#d98c82" fillOpacity="0.7" />
          </svg>

          {/* Spinning vinyl disc */}
          <div
            className={`relative flex h-full w-full items-center justify-center rounded-full border border-[#e8c586]/30 shadow-2xl ${
              isPlaying ? 'animate-vinyl' : 'animate-vinyl-paused'
            }`}
            style={{
              background:
                'repeating-radial-gradient(circle at center, #0e0b12 0px, #0e0b12 5px, #1c1623 6px, #0e0b12 7px)',
            }}
          >
            {/* Subtle vinyl sheen */}
            <div
              className="pointer-events-none absolute inset-0 rounded-full opacity-45"
              style={{
                background:
                  'conic-gradient(from 30deg, transparent 0deg, rgba(232,197,134,0.22) 32deg, transparent 78deg, transparent 210deg, rgba(217,140,130,0.18) 240deg, transparent 285deg)',
              }}
            />

            {/* Gold Center Label */}
            <div className="relative flex h-24 w-24 flex-col items-center justify-center rounded-full border border-[#f5efe6]/20 bg-gradient-to-br from-[#e8c586] via-[#d3a75d] to-[#b5873e] text-center shadow-inner sm:h-28 sm:w-28">
              <span className="font-display text-2xl font-bold leading-none text-[#16101b]">
                Hemu
              </span>
              <span className="mt-1 text-[10px] font-semibold tracking-wide text-[#16101b]/80 tabular-nums">
                2027 · NYE
              </span>
              <div className="mt-1.5 h-2.5 w-2.5 rounded-full bg-[#0d0a10]" />
            </div>
          </div>

          {/* Floating center play/pause button overlay on hover or paused */}
          <div
            className={`absolute flex h-14 w-14 items-center justify-center rounded-full border border-[#e8c586]/60 bg-[#0d0a10]/85 text-[#e8c586] backdrop-blur-sm transition-all duration-200 ${
              isPlaying ? 'opacity-0 group-hover:opacity-100' : 'opacity-100 group-hover:scale-105'
            }`}
          >
            {isPlaying ? (
              <Pause className="h-5 w-5" fill="currentColor" />
            ) : (
              <Play className="ml-0.5 h-5 w-5" fill="currentColor" />
            )}
          </div>
        </button>
      </div>

      {/* Bottom track summary & live bars */}
      <div className="flex items-end justify-between gap-4 border-t border-[#f5efe6]/10 pt-4">
        <div className="min-w-0">
          <p className="truncate font-display text-xl font-semibold text-[#f5efe6]">
            {currentTrack.title}
          </p>
          <p className="truncate text-xs text-[#b7abbe]">{currentTrack.artist}</p>
        </div>
        <div className="flex h-6 items-end gap-1 shrink-0" aria-hidden="true">
          {[0.1, 0.35, 0.2, 0.5, 0.05].map((delay, i) => (
            <span
              key={i}
              className="w-1 rounded-full bg-[#e8c586]"
              style={{
                height: isPlaying ? '100%' : '26%',
                transition: 'height 220ms ease',
                animationName: isPlaying ? 'eq-bounce' : 'none',
                animationDuration: `${0.75 + i * 0.14}s`,
                animationTimingFunction: 'ease-in-out',
                animationIterationCount: 'infinite',
                animationDelay: `${delay}s`,
                transformOrigin: 'bottom',
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
