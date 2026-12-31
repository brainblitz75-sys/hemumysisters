import { Heart, RotateCcw } from 'lucide-react';
import type { EmblemKind, PlaycardItem } from '../data/cards';

interface PlaycardProps {
  card: PlaycardItem;
  isFlipped: boolean;
  isLiked: boolean;
  onToggleFlip: () => void;
  onToggleLike: (e: React.MouseEvent) => void;
  compact?: boolean;
}

function CardEmblem({ kind, accent }: { kind: EmblemKind; accent: 'gold' | 'rose' }) {
  const stroke = accent === 'gold' ? '#e8c586' : '#e6a59c';
  const soft = accent === 'gold' ? 'rgba(232,197,134,0.16)' : 'rgba(217,140,130,0.16)';

  return (
    <svg
      viewBox="0 0 120 120"
      className="h-24 w-24 sm:h-28 sm:w-28"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="60" cy="60" r="46" stroke={stroke} strokeOpacity="0.24" strokeWidth="1" />
      <circle
        cx="60"
        cy="60"
        r="38"
        stroke={stroke}
        strokeOpacity="0.16"
        strokeWidth="0.75"
        strokeDasharray="3 4"
      />
      {kind === 'starburst' && (
        <>
          <circle cx="60" cy="60" r="10" fill={soft} stroke={stroke} strokeWidth="1.2" />
          <path
            d="M60 22V98M22 60H98M33 33L87 87M87 33L33 87"
            stroke={stroke}
            strokeWidth="1.1"
            strokeLinecap="round"
          />
          <circle cx="60" cy="60" r="3" fill={stroke} />
        </>
      )}
      {kind === 'lotus' && (
        <>
          <path
            d="M60 30C48 44 48 64 60 76C72 64 72 44 60 30Z"
            fill={soft}
            stroke={stroke}
            strokeWidth="1.2"
          />
          <path
            d="M60 76C42 74 31 60 34 45C46 47 56 58 60 76Z"
            stroke={stroke}
            strokeWidth="1.15"
          />
          <path
            d="M60 76C78 74 89 60 86 45C74 47 64 58 60 76Z"
            stroke={stroke}
            strokeWidth="1.15"
          />
          <path d="M42 84H78" stroke={stroke} strokeWidth="1.1" strokeLinecap="round" />
        </>
      )}
      {kind === 'crown' && (
        <>
          <path
            d="M32 74L38 42L52 57L60 36L68 57L82 42L88 74H32Z"
            fill={soft}
            stroke={stroke}
            strokeWidth="1.25"
            strokeLinejoin="round"
          />
          <path d="M34 81H86" stroke={stroke} strokeWidth="1.2" strokeLinecap="round" />
          <circle cx="60" cy="31" r="2.5" fill={stroke} />
        </>
      )}
      {kind === 'crescent' && (
        <>
          <path
            d="M68 32C51 34 39 48 41 65C43 80 56 90 71 88C59 85 52 73 53 60C54 47 60 37 68 32Z"
            fill={soft}
            stroke={stroke}
            strokeWidth="1.25"
            strokeLinejoin="round"
          />
          <path
            d="M78 44L80 50L86 52L80 54L78 60L76 54L70 52L76 50L78 44Z"
            fill={stroke}
          />
        </>
      )}
      {kind === 'infinity' && (
        <>
          <path
            d="M34 60C34 50 45 46 53 53L67 67C75 74 86 70 86 60C86 50 75 46 67 53L53 67C45 74 34 70 34 60Z"
            fill={soft}
            stroke={stroke}
            strokeWidth="1.35"
            strokeLinecap="round"
          />
          <circle cx="60" cy="60" r="2.2" fill={stroke} />
        </>
      )}
      {kind === 'lantern' && (
        <>
          <path d="M60 24V34M48 34H72M49 86H71" stroke={stroke} strokeWidth="1.2" strokeLinecap="round" />
          <path
            d="M48 34C38 48 38 72 49 86H71C82 72 82 48 72 34H48Z"
            fill={soft}
            stroke={stroke}
            strokeWidth="1.2"
          />
          <path d="M60 34V86" stroke={stroke} strokeOpacity="0.6" strokeWidth="1" />
          <circle cx="60" cy="60" r="5" fill={stroke} fillOpacity="0.65" />
        </>
      )}
      {kind === 'comet' && (
        <>
          <path
            d="M30 82L68 44M36 66L58 44M46 84L72 58"
            stroke={stroke}
            strokeOpacity="0.65"
            strokeWidth="1.1"
            strokeLinecap="round"
          />
          <path
            d="M78 30L81 39L90 42L81 45L78 54L75 45L66 42L75 39L78 30Z"
            fill={stroke}
          />
        </>
      )}
      {kind === 'spark' && (
        <>
          <path
            d="M60 24L67 53L96 60L67 67L60 96L53 67L24 60L53 53L60 24Z"
            fill={soft}
            stroke={stroke}
            strokeWidth="1.25"
            strokeLinejoin="round"
          />
          <circle cx="60" cy="60" r="4" fill={stroke} />
        </>
      )}
    </svg>
  );
}

export function Playcard({
  card,
  isFlipped,
  isLiked,
  onToggleFlip,
  onToggleLike,
  compact = false,
}: PlaycardProps) {
  const accentText = card.accent === 'gold' ? 'text-[#e8c586]' : 'text-[#e6a59c]';
  const accentBorder =
    card.accent === 'gold'
      ? 'border-[#e8c586]/25 hover:border-[#e8c586]/50'
      : 'border-[#d98c82]/25 hover:border-[#d98c82]/50';

  return (
    <div
      className={`perspective-1200 w-full select-none ${
        compact ? 'h-[360px] sm:h-[380px]' : 'h-[390px] sm:h-[420px]'
      }`}
    >
      <div
        role="button"
        tabIndex={0}
        aria-pressed={isFlipped}
        aria-label={`${card.title} card for Hemu. ${isFlipped ? 'Showing message, click to flip back' : 'Click to flip and read message'}`}
        onClick={onToggleFlip}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onToggleFlip();
          }
        }}
        className={`preserve-3d relative h-full w-full cursor-pointer rounded-2xl transition-transform duration-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e8c586] ${
          isFlipped ? 'rotate-y-180' : ''
        }`}
        style={{ transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)' }}
      >
        {/* Front Face */}
        <div
          className={`backface-hidden absolute inset-0 flex flex-col justify-between rounded-2xl border bg-[#16111b] p-5 transition-colors duration-200 ${accentBorder}`}
          style={{
            backgroundImage:
              card.accent === 'gold'
                ? 'radial-gradient(circle at 50% 42%, rgba(232,197,134,0.11), transparent 65%)'
                : 'radial-gradient(circle at 50% 42%, rgba(217,140,130,0.12), transparent 65%)',
          }}
        >
          {/* Corner Index Top */}
          <div className="flex items-start justify-between">
            <div className="flex items-baseline gap-2">
              <span className={`font-display text-2xl font-semibold leading-none ${accentText}`}>
                {card.roman}
              </span>
              <span className="text-xs text-[#b7abbe]">{card.category}</span>
            </div>
            <span className={`text-sm leading-none ${accentText}`} aria-hidden="true">
              {card.suit}
            </span>
          </div>

          {/* Center Emblem & Title */}
          <div className="flex flex-col items-center text-center">
            <CardEmblem kind={card.emblem} accent={card.accent} />
            <h3 className="mt-4 font-display text-[26px] font-semibold leading-tight tracking-tight text-[#f5efe6]">
              {card.title}
            </h3>
            <p className="mt-1.5 text-xs text-[#b7abbe]">{card.subtitle}</p>
          </div>

          {/* Bottom Corner Prompt */}
          <div className="flex items-center justify-between border-t border-[#f5efe6]/10 pt-3">
            <span className="text-xs text-[#b7abbe]">Tap to open</span>
            <span className={`text-xs font-medium ${accentText}`}>For Hemu</span>
          </div>
        </div>

        {/* Back Face (Message) */}
        <div
          className={`backface-hidden rotate-y-180 absolute inset-0 flex flex-col justify-between rounded-2xl border bg-[#1d1624] p-5 ${accentBorder}`}
          style={{
            backgroundImage:
              'radial-gradient(circle at 80% 10%, rgba(232,197,134,0.09), transparent 55%)',
          }}
        >
          {/* Header */}
          <div className="flex items-center justify-between gap-2 border-b border-[#f5efe6]/10 pb-3">
            <div className="min-w-0">
              <p className="truncate text-xs text-[#b7abbe]">
                {card.roman} · {card.category}
              </p>
              <h3 className="truncate font-display text-xl font-semibold text-[#f5efe6]">
                {card.title}
              </h3>
            </div>
            <button
              type="button"
              onClick={onToggleLike}
              aria-label={isLiked ? 'Remove favorite heart' : 'Favorite this card'}
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-colors ${
                isLiked
                  ? 'border-[#d98c82]/60 bg-[#d98c82]/20 text-[#e6a59c]'
                  : 'border-[#f5efe6]/15 bg-[#0d0a10]/50 text-[#b7abbe] hover:border-[#e8c586]/40 hover:text-[#f5efe6]'
              }`}
            >
              <Heart className="h-4 w-4" fill={isLiked ? 'currentColor' : 'none'} />
            </button>
          </div>

          {/* Message Copy */}
          <div className="my-auto py-4">
            <p className="font-display text-[21px] leading-[1.45] italic text-[#f5efe6]">
              “{card.message}”
            </p>
          </div>

          {/* Signoff & Flip back */}
          <div className="flex items-center justify-between border-t border-[#f5efe6]/10 pt-3">
            <span className={`text-xs font-medium ${accentText}`}>— {card.signoff}</span>
            <span className="inline-flex items-center gap-1.5 text-xs text-[#b7abbe]">
              <RotateCcw className="h-3.5 w-3.5" />
              Flip
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
