import { useRef } from 'react';
import {
  Pause,
  Play,
  Repeat,
  SkipBack,
  SkipForward,
  Upload,
  Volume2,
  VolumeX,
} from 'lucide-react';
import type { TrackItem } from '../data/cards';

interface SoundtrackPlayerProps {
  tracks: TrackItem[];
  currentIndex: number;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  volume: number;
  isMuted: boolean;
  isLooping: boolean;
  playbackRate: number;
  audioError: string | null;
  onSelectTrack: (index: number) => void;
  onTogglePlay: () => void;
  onPrev: () => void;
  onNext: () => void;
  onSeek: (time: number) => void;
  onVolumeChange: (val: number) => void;
  onToggleMute: () => void;
  onToggleLoop: () => void;
  onCycleSpeed: () => void;
  onAddLocalFiles: (files: FileList | null) => void;
}

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
}

export function SoundtrackPlayer({
  tracks,
  currentIndex,
  isPlaying,
  currentTime,
  duration,
  volume,
  isMuted,
  isLooping,
  playbackRate,
  audioError,
  onSelectTrack,
  onTogglePlay,
  onPrev,
  onNext,
  onSeek,
  onVolumeChange,
  onToggleMute,
  onToggleLoop,
  onCycleSpeed,
  onAddLocalFiles,
}: SoundtrackPlayerProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const current = tracks[currentIndex] ?? tracks[0];
  const isSynth = current.kind === 'synth';
  const progressMax = duration > 0 ? duration : 100;

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
      {/* Left: Main Deck Player */}
      <div className="flex flex-col justify-between rounded-2xl border border-[#e8c586]/20 bg-[#16111b] p-6 sm:p-8 lg:col-span-7">
        <div>
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <p className="text-xs text-[#e8c586]">
                {isSynth ? 'Generative Loop' : 'Now Playing'}
              </p>
              <h3 className="mt-1 truncate font-display text-3xl font-semibold text-[#f5efe6] sm:text-4xl">
                {current.title}
              </h3>
              <p className="mt-1 text-sm text-[#b7abbe]">{current.subtitle}</p>
            </div>
            <div className="hidden h-9 items-end gap-1 sm:flex shrink-0" aria-hidden="true">
              {[0.0, 0.2, 0.4, 0.15, 0.3, 0.5, 0.1, 0.35].map((delay, i) => (
                <span
                  key={i}
                  className="w-1.5 rounded-full bg-gradient-to-t from-[#b88e47] to-[#f2ddb4]"
                  style={{
                    height: isPlaying ? '100%' : '22%',
                    transition: 'height 220ms ease',
                    animationName: isPlaying ? 'eq-bounce' : 'none',
                    animationDuration: `${0.7 + (i % 4) * 0.16}s`,
                    animationTimingFunction: 'ease-in-out',
                    animationIterationCount: 'infinite',
                    animationDelay: `${delay}s`,
                    transformOrigin: 'bottom',
                  }}
                />
              ))}
            </div>
          </div>

          {audioError && (
            <p className="mt-4 rounded-xl border border-[#d98c82]/35 bg-[#d98c82]/10 px-4 py-2.5 text-xs text-[#f2c6c0]">
              {audioError}
            </p>
          )}
        </div>

        {/* Progress Bar */}
        <div className="mt-8">
          <input
            type="range"
            min={0}
            max={progressMax}
            step={0.1}
            disabled={isSynth || duration <= 0}
            value={isSynth ? 0 : Math.min(currentTime, progressMax)}
            onChange={(e) => onSeek(Number(e.target.value))}
            aria-label="Seek song position"
            className="gold-slider w-full disabled:opacity-40"
          />
          <div className="mt-2 flex items-center justify-between text-xs tabular-nums text-[#b7abbe]">
            <span>{isSynth ? (isPlaying ? 'Playing loop' : 'Ready') : formatTime(currentTime)}</span>
            <span>{isSynth ? 'Continuous' : duration > 0 ? formatTime(duration) : '—:—'}</span>
          </div>
        </div>

        {/* Primary Transport Controls */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#f5efe6]/10 pt-6">
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={onPrev}
              aria-label="Previous song"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#f5efe6]/15 text-[#f5efe6] transition-colors hover:border-[#e8c586]/50 hover:text-[#e8c586]"
            >
              <SkipBack className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={onTogglePlay}
              aria-label={isPlaying ? 'Pause song' : 'Play song'}
              className="flex h-14 w-14 items-center justify-center rounded-full bg-[#e8c586] text-[#130e17] transition-transform hover:scale-[1.04] hover:bg-[#f2ddb4] active:scale-[0.98]"
            >
              {isPlaying ? (
                <Pause className="h-6 w-6" fill="currentColor" />
              ) : (
                <Play className="ml-0.5 h-6 w-6" fill="currentColor" />
              )}
            </button>

            <button
              type="button"
              onClick={onNext}
              aria-label="Next song"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#f5efe6]/15 text-[#f5efe6] transition-colors hover:border-[#e8c586]/50 hover:text-[#e8c586]"
            >
              <SkipForward className="h-4 w-4" />
            </button>
          </div>

          {/* Secondary Audio Controls */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={onToggleLoop}
              aria-pressed={isLooping}
              aria-label="Toggle repeat"
              className={`flex h-10 w-10 items-center justify-center rounded-full border transition-colors ${
                isLooping
                  ? 'border-[#e8c586]/60 bg-[#e8c586]/15 text-[#e8c586]'
                  : 'border-[#f5efe6]/10 text-[#b7abbe] hover:text-[#f5efe6]'
              }`}
            >
              <Repeat className="h-4 w-4" />
            </button>

            {!isSynth && (
              <button
                type="button"
                onClick={onCycleSpeed}
                aria-label={`Playback speed ${playbackRate}x`}
                className="min-h-[40px] min-w-[48px] rounded-full border border-[#f5efe6]/10 px-2.5 text-xs font-medium tabular-nums text-[#b7abbe] transition-colors hover:border-[#e8c586]/40 hover:text-[#f5efe6]"
              >
                {playbackRate}x
              </button>
            )}

            <div className="hidden items-center gap-2 sm:flex">
              <button
                type="button"
                onClick={onToggleMute}
                aria-label={isMuted ? 'Unmute audio' : 'Mute audio'}
                className="flex h-10 w-10 items-center justify-center rounded-full text-[#b7abbe] transition-colors hover:text-[#f5efe6]"
              >
                {isMuted || volume === 0 ? (
                  <VolumeX className="h-4 w-4" />
                ) : (
                  <Volume2 className="h-4 w-4" />
                )}
              </button>
              <input
                type="range"
                min={0}
                max={1}
                step={0.02}
                value={isMuted ? 0 : volume}
                onChange={(e) => onVolumeChange(Number(e.target.value))}
                aria-label="Volume"
                className="gold-slider w-24"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Right: Playlist Queue & Add Local Song */}
      <div className="flex flex-col justify-between rounded-2xl border border-[#f5efe6]/10 bg-[#140f19] p-6 lg:col-span-5">
        <div>
          <div className="mb-4 flex items-center justify-between border-b border-[#f5efe6]/10 pb-3">
            <h4 className="font-display text-2xl font-semibold text-[#f5efe6]">Playlist</h4>
            <span className="text-xs tabular-nums text-[#b7abbe]">{tracks.length} tracks</span>
          </div>

          <div className="divide-y divide-[#f5efe6]/8">
            {tracks.map((track, idx) => {
              const active = idx === currentIndex;
              return (
                <button
                  key={track.id}
                  type="button"
                  onClick={() => onSelectTrack(idx)}
                  className={`flex min-h-[64px] w-full items-center justify-between gap-3 px-2 py-3 text-left transition-colors ${
                    active ? 'bg-[#e8c586]/8' : 'hover:bg-[#f5efe6]/[0.04]'
                  }`}
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-semibold tabular-nums ${
                        active
                          ? 'bg-[#e8c586] text-[#130e17]'
                          : 'border border-[#f5efe6]/15 text-[#b7abbe]'
                      }`}
                    >
                      {active && isPlaying ? (
                        <Pause className="h-3.5 w-3.5" fill="currentColor" />
                      ) : active ? (
                        <Play className="ml-0.5 h-3.5 w-3.5" fill="currentColor" />
                      ) : (
                        String(idx + 1).padStart(2, '0')
                      )}
                    </span>
                    <div className="min-w-0">
                      <p
                        className={`truncate text-sm font-medium ${
                          active ? 'text-[#e8c586]' : 'text-[#f5efe6]'
                        }`}
                      >
                        {track.title}
                      </p>
                      <p className="truncate text-xs text-[#b7abbe]">{track.artist}</p>
                    </div>
                  </div>
                  <span className="shrink-0 text-xs text-[#b7abbe]">{track.durationLabel}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Add Extra Songs from Phone/Laptop */}
        <div className="mt-5 border-t border-[#f5efe6]/10 pt-4">
          <input
            ref={fileInputRef}
            type="file"
            accept="audio/*"
            multiple
            className="hidden"
            onChange={(e) => {
              onAddLocalFiles(e.target.files);
              e.target.value = '';
            }}
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-[#e8c586]/30 bg-transparent px-4 py-2.5 text-sm font-medium text-[#e8c586] transition-colors hover:bg-[#e8c586]/10"
          >
            <Upload className="h-4 w-4" />
            Add Song from Device
          </button>
        </div>
      </div>
    </div>
  );
}
