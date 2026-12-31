import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { InteractiveTouchFX } from './components/InteractiveTouchFX';
import {
  BACKGROUND_SONG_URL,
  FESTIVAL_IMAGES,
  FIFTY_SLIDES,
  LOVE_EMOJIS_VIDEO_URL,
  ROMAN_NEPALI_BLESSINGS,
  type SisterSlide,
} from './data/sisterSlides';

const FADE_IN_MS = 5000;
const HOLD_MS = 4000;
const FADE_OUT_MS = 5000;
const CYCLE_TOTAL_MS = FADE_IN_MS + HOLD_MS + FADE_OUT_MS;
const AUDIO_FADE_MS = 5000;
const FIRST_VISIT_KEY = 'hemu-2027-seen-rijan-v2';
const LOVE_COUNT_KEY = 'hemu-2027-maya-count';
const WISHES_KEY = 'hemu-2027-lantern-wishes';

type SlidePhase = 'ready' | 'in' | 'hold' | 'out';

interface FlyingLantern {
  id: number;
  text: string;
  leftPct: number;
}

function getCountdown2027() {
  const target = new Date('2027-01-01T00:00:00').getTime();
  const diff = target - Date.now();
  if (diff <= 0) {
    return { arrived: true, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  return {
    arrived: false,
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff / 3600000) % 24),
    minutes: Math.floor((diff / 60000) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

function safeLoad<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [slides] = useState<SisterSlide[]>(FIFTY_SLIDES);
  const [activeIndex, setActiveIndex] = useState(0);

  // First-time opening acknowledgment overlay from Rijan (Roman Nepali)
  const [showIntro, setShowIntro] = useState(() => {
    try {
      return window.localStorage.getItem(FIRST_VISIT_KEY) !== '1';
    } catch {
      return true;
    }
  });
  const [introLeaving, setIntroLeaving] = useState(false);

  // Opening hero slide shows immediately so main message is crisp from frame 1
  const [phase, setPhase] = useState<SlidePhase>('hold');
  const [isFirstMount, setIsFirstMount] = useState(true);
  const [cycleProgress, setCycleProgress] = useState(0);
  const [slideRevision, setSlideRevision] = useState(0);

  // Tap-to-rotate state for the 6 image cards & main hero spin
  const [flippedCardIds, setFlippedCardIds] = useState<Record<number, boolean>>({});
  const [heroSpinDeg, setHeroSpinDeg] = useState(0);

  // Surprise features state
  const [countdown, setCountdown] = useState(getCountdown2027);
  const [mayaCount, setMayaCount] = useState<number>(() => safeLoad<number>(LOVE_COUNT_KEY, 2027));
  const [blessingIdx, setBlessingIdx] = useState(0);
  const [blessingSpin, setBlessingSpin] = useState(false);
  const [wishText, setWishText] = useState('');
  const [savedWishes, setSavedWishes] = useState<string[]>(() =>
    safeLoad<string[]>(WISHES_KEY, ['Hajur sadhai safal ra khushi rahanuhos — Rijan']),
  );
  const [flyingLanterns, setFlyingLanterns] = useState<FlyingLantern[]>([]);

  // Silent looping background music (NO bottom audio bar)
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeFrameRef = useRef<number | null>(null);
  const [isMuted, setIsMuted] = useState(false);
  const targetVolume = 0.72;

  useEffect(() => {
    const id = window.setInterval(() => setCountdown(getCountdown2027()), 1000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(LOVE_COUNT_KEY, JSON.stringify(mayaCount));
    } catch {
      // ignore
    }
  }, [mayaCount]);

  useEffect(() => {
    try {
      window.localStorage.setItem(WISHES_KEY, JSON.stringify(savedWishes));
    } catch {
      // ignore
    }
  }, [savedWishes]);

  const fadeVolume = useCallback((toVol: number, durationMs: number) => {
    const audio = audioRef.current;
    if (!audio) return;
    if (fadeFrameRef.current !== null) {
      window.cancelAnimationFrame(fadeFrameRef.current);
      fadeFrameRef.current = null;
    }
    const startVol = audio.volume;
    const endVol = Math.max(0, Math.min(1, toVol));
    const startAt = performance.now();

    const step = (now: number) => {
      const ratio = durationMs <= 0 ? 1 : Math.min(1, (now - startAt) / durationMs);
      const eased = ratio < 0.5 ? 2 * ratio * ratio : 1 - Math.pow(-2 * ratio + 2, 2) / 2;
      audio.volume = Math.max(0, Math.min(1, startVol + (endVol - startVol) * eased));
      if (ratio < 1) {
        fadeFrameRef.current = window.requestAnimationFrame(step);
      } else {
        fadeFrameRef.current = null;
      }
    };

    fadeFrameRef.current = window.requestAnimationFrame(step);
  }, []);

  const startMusicAuto = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;
    try {
      audio.volume = 0;
      audio.muted = false;
      await audio.play();
      setIsMuted(false);
      fadeVolume(targetVolume, AUDIO_FADE_MS);
    } catch {
      // Browser blocked autoplay until first user gesture
    }
  }, [fadeVolume]);

  useEffect(() => {
    const initTimer = window.setTimeout(() => {
      void startMusicAuto();
    }, 120);

    const unlock = () => {
      const audio = audioRef.current;
      if (audio && audio.paused) {
        void startMusicAuto();
      }
    };

    window.addEventListener('pointerdown', unlock, { once: true, passive: true });
    window.addEventListener('touchstart', unlock, { once: true, passive: true });
    window.addEventListener('keydown', unlock, { once: true });

    return () => {
      window.clearTimeout(initTimer);
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('touchstart', unlock);
      window.removeEventListener('keydown', unlock);
      if (fadeFrameRef.current !== null) {
        window.cancelAnimationFrame(fadeFrameRef.current);
      }
    };
  }, [startMusicAuto]);

  // Smooth 5s fade-in and 5s fade-out around loop boundary
  const handleAudioTimeUpdate = (e: React.SyntheticEvent<HTMLAudioElement>) => {
    const audio = e.currentTarget;
    if (!audio.duration || isMuted || fadeFrameRef.current !== null) return;
    const remaining = audio.duration - audio.currentTime;
    if (remaining <= 5.1 && remaining > 0.2 && audio.volume > 0.04) {
      audio.volume = Math.max(0, Math.min(targetVolume, (remaining / 5) * targetVolume));
    } else if (audio.currentTime <= 5 && audio.currentTime > 0.04) {
      audio.volume = Math.max(0, Math.min(targetVolume, (audio.currentTime / 5) * targetVolume));
    }
  };

  const handleToggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      void startMusicAuto();
      return;
    }
    if (isMuted) {
      setIsMuted(false);
      fadeVolume(targetVolume, AUDIO_FADE_MS);
    } else {
      setIsMuted(true);
      fadeVolume(0, AUDIO_FADE_MS);
    }
  };

  // Dismiss first-time welcome overlay, save flag, and start background music smoothly
  const handleEnterCelebration = () => {
    if (introLeaving) return;
    try {
      window.localStorage.setItem(FIRST_VISIT_KEY, '1');
    } catch {
      // ignore
    }
    setIntroLeaving(true);
    void startMusicAuto();
    window.setTimeout(() => {
      setShowIntro(false);
      setIntroLeaving(false);
    }, 750);
  };

  // Autonomous slideshow loop: 5s fade-in -> 4s hold -> 5s fade-out across 52 Roman Nepali notes
  useEffect(() => {
    if (showIntro) return;
    const startTs = performance.now();
    const effectiveTotal = isFirstMount ? HOLD_MS + FADE_OUT_MS : CYCLE_TOTAL_MS;
    let raf1 = 0;
    let raf2 = 0;
    let holdTimer = 0;
    let outTimer = 0;
    let nextTimer = 0;

    setCycleProgress(0);

    if (isFirstMount) {
      setPhase('hold');
      outTimer = window.setTimeout(() => setPhase('out'), HOLD_MS);
      nextTimer = window.setTimeout(() => {
        setIsFirstMount(false);
        setActiveIndex((prev) => (prev + 1) % slides.length);
        setSlideRevision((r) => r + 1);
      }, HOLD_MS + FADE_OUT_MS);
    } else {
      setPhase('ready');
      raf1 = window.requestAnimationFrame(() => {
        raf2 = window.requestAnimationFrame(() => setPhase('in'));
      });
      holdTimer = window.setTimeout(() => setPhase('hold'), FADE_IN_MS);
      outTimer = window.setTimeout(() => setPhase('out'), FADE_IN_MS + HOLD_MS);
      nextTimer = window.setTimeout(() => {
        setActiveIndex((prev) => (prev + 1) % slides.length);
        setSlideRevision((r) => r + 1);
      }, CYCLE_TOTAL_MS);
    }

    const progressTimer = window.setInterval(() => {
      const elapsed = performance.now() - startTs;
      setCycleProgress(Math.min(100, (elapsed / effectiveTotal) * 100));
    }, 150);

    return () => {
      window.cancelAnimationFrame(raf1);
      window.cancelAnimationFrame(raf2);
      window.clearTimeout(holdTimer);
      window.clearTimeout(outTimer);
      window.clearTimeout(nextTimer);
      window.clearInterval(progressTimer);
    };
  }, [activeIndex, isFirstMount, showIntro, slideRevision, slides.length]);

  const handleToggleCardRotate = (slideId: number) => {
    setFlippedCardIds((prev) => ({ ...prev, [slideId]: !prev[slideId] }));
    setMayaCount((c) => c + 1);
  };

  const handleNextBlessing = () => {
    setBlessingSpin(true);
    setBlessingIdx((i) => (i + 1) % ROMAN_NEPALI_BLESSINGS.length);
    setMayaCount((c) => c + 1);
    window.setTimeout(() => setBlessingSpin(false), 450);
  };

  const handleSendLantern = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = wishText.trim();
    if (!cleaned) return;
    setSavedWishes((prev) => [cleaned, ...prev].slice(0, 8));
    setWishText('');
    setMayaCount((c) => c + 1);
    const id = Date.now();
    const leftPct = 20 + Math.random() * 60;
    setFlyingLanterns((prev) => [...prev, { id, text: cleaned, leftPct }]);
    window.setTimeout(() => {
      setFlyingLanterns((prev) => prev.filter((item) => item.id !== id));
    }, 7800);
  };

  // Compact 6 unique celebration cards — tap to rotate and reveal Roman Nepali Stay Successful messages
  const featuredCards = useMemo(() => {
    const successMessages = [
      'Hajur sadhai safal hunuhos, Hemu! 2027 ma hajurko harek sapana pura hos. Ma sadhai hajur ma garva garchhu — Rijan.',
      'Hajurko harek kadam le safalta, shanti ra khushi lyaeos. Hajur sabai bhanda best sister hunuhunchha.',
      'Afai ma sadhai bishwas rakhnuhos, hajur. Harek garo din jitne shakti hajur sanga chha. Sadhai safal hunuhos!',
      'Rijan ko dil bata prarthana — hajurko mehnat ra dhairyata le 2027 ma sabai bhanda thulo jit paos.',
      'Sadhai safal, sadhai dayalu ra jastai hunuhunchha testai rahanuhos. Hajurko bhai sadhai hajurko saath ma chha.',
      'Yo naya barsha hajurko jindagi ko sabai bhanda chamkilo barsha banos — maya, swasthya ra safalta sangai.',
    ];
    return FESTIVAL_IMAGES.map((image, idx) => ({
      slide: slides[idx],
      image,
      loveMessage: successMessages[idx % successMessages.length],
    }));
  }, [slides]);

  const currentSlide = slides[activeIndex] ?? slides[0];
  const targetOpacity = phase === 'ready' || phase === 'out' ? 0 : 1;
  const transitionMs = phase === 'in' ? FADE_IN_MS : phase === 'out' ? FADE_OUT_MS : 350;

  return (
    <div
      className="relative min-h-screen overflow-x-hidden bg-[#0a070d] text-[#f5efe6] select-none"
      onClick={() => setMayaCount((c) => c + 1)}
    >
      {/* Hidden autoplaying background music — relative path works on GitHub Pages */}
      <audio
        ref={audioRef}
        src={BACKGROUND_SONG_URL}
        autoPlay
        loop
        playsInline
        preload="auto"
        onTimeUpdate={handleAudioTimeUpdate}
      />

      {/* Pre-rendered hardware-decoded looping MP4 of 58 glossy love shapes */}
      <video
        src={LOVE_EMOJIS_VIDEO_URL}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-20 h-full w-full object-cover opacity-90 mix-blend-screen"
      />

      {/* Event-driven tap & drag colorful multi-shape burst layer */}
      <InteractiveTouchFX />

      {/* Rising Sky Lantern Wishes */}
      {flyingLanterns.map((lantern) => (
        <div
          key={lantern.id}
          aria-hidden="true"
          className="animate-lantern-rise pointer-events-none fixed bottom-6 z-40 max-w-[230px] rounded-2xl border border-[#f2ddb4]/50 bg-gradient-to-b from-[#f2c879]/95 to-[#b87635]/90 px-4 py-3 text-center shadow-2xl shadow-[#e8c586]/35"
          style={{ left: `${lantern.leftPct}%` }}
        >
          <p className="font-display text-base font-semibold leading-snug text-[#1a1006]">
            {lantern.text}
          </p>
        </div>
      ))}

      {/* First-Time Opening Acknowledgment Overlay — Rijan & Sister Love in Roman Nepali */}
      {showIntro && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="rijan-intro-heading"
          onClick={(e) => {
            e.stopPropagation();
            handleEnterCelebration();
          }}
          className={`fixed inset-0 z-50 flex h-[100svh] w-full cursor-pointer items-center justify-center bg-[#0a070d]/95 px-6 backdrop-blur-md transition-opacity duration-700 ${
            introLeaving ? 'pointer-events-none opacity-0' : 'opacity-100'
          }`}
          style={{
            backgroundImage:
              'radial-gradient(ellipse 75% 55% at 50% 25%, rgba(232,197,134,0.16), transparent 70%), radial-gradient(ellipse 60% 45% at 50% 85%, rgba(255,133,162,0.12), transparent 65%)',
          }}
        >
          <div className="mx-auto flex max-w-lg flex-col items-center text-center">
            <p className="text-[11px] font-medium tracking-[0.18em] uppercase text-[#e8c586] sm:text-xs">
              Naya Barsha 2027 · Pahilo Sandesh
            </p>

            <h2
              id="rijan-intro-heading"
              className="mt-4 font-display text-[clamp(2.3rem,8.5vw,3.75rem)] font-semibold leading-[1.05] text-[#fdf8f0]"
              style={{ textWrap: 'balance' }}
            >
              <span className="italic text-[#e8c586]">Rijan</span> ko tarfa bata, Pyari{' '}
              <span className="italic text-[#ff9ebb]">Hemu</span> lai
            </h2>

            <div className="mt-6 space-y-3.5 font-display text-[clamp(1.2rem,4vw,1.5rem)] italic leading-[1.5] text-[#efe5d8]">
              <p>
                Mero naam Rijan ho. Ma dherai kura ma kamjor chhu, bhawana pokhna jandina, hajurlai
                dherai jiskauchhu ra galti pani garchhu.
              </p>
              <p>
                Tara hajurlai maya garnu mero jindagi ko sabai bhanda sajilo kura ho. Sadhai maafi
                dinubhayeko ma, saath dinubhayeko ma ra sabai bhanda best sister hunubhayeko ma
                dhanyabad. Hajur sadhai safal hunuhos!
              </p>
            </div>

            <div className="mt-8 h-px w-20 bg-[#e8c586]/45" aria-hidden="true" />

            <p className="mt-5 text-xs tracking-wide text-[#e8c586] animate-pulse">
              Suru garna kahi pani tap garnuhos
            </p>
          </div>
        </div>
      )}

      {/* Minimal Floating Top Strip */}
      <header className="fixed inset-x-0 top-0 z-40 h-14 bg-gradient-to-b from-[#0a070d]/85 via-[#0a070d]/40 to-transparent">
        <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
          <div className="flex items-baseline gap-2.5 min-w-0">
            <span className="font-display text-[22px] font-semibold leading-none text-[#fdf8f0] whitespace-nowrap shrink-0 sm:text-2xl">
              Hemu · 2027
            </span>
            <span className="text-[11px] tabular-nums text-[#e8c586] whitespace-nowrap shrink-0">
              {String(activeIndex + 1).padStart(2, '0')} / {slides.length}
            </span>
          </div>

          <button
            type="button"
            onClick={handleToggleMute}
            aria-label={isMuted ? 'Geet bajaaunuhos' : 'Geet banda garnuhos'}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#f5efe6]/20 bg-[#0a070d]/55 text-[#e8c586] backdrop-blur-sm transition-colors hover:border-[#e8c586]"
          >
            {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
          </button>
        </div>
      </header>

      <main className="relative z-10">
        {/* START SCREEN — Fit cleanly to mobile (100svh), immediately shows Hemu & Roman Nepali wish */}
        <section
          aria-label="Naya Barsha 2027 Hemu ko lagi shubhakamana"
          onClick={() => setHeroSpinDeg((d) => d + 360)}
          className="relative flex h-[100svh] min-h-[540px] w-full cursor-pointer flex-col justify-between overflow-hidden bg-[#0a070d] px-5 pt-20 pb-12 sm:px-8 sm:pt-24 sm:pb-14"
        >
          {/* Fading & Tap-Rotating Background Image (5s fade-in / 5s fade-out) */}
          <div
            key={`${currentSlide.id}-${slideRevision}`}
            className="absolute inset-0 will-change-[opacity,transform]"
            style={{
              opacity: targetOpacity,
              transform: `rotate(${heroSpinDeg}deg) scale(${heroSpinDeg % 720 !== 0 ? 1.08 : 1.0})`,
              transition: `opacity ${transitionMs}ms ease-in-out, transform 1200ms cubic-bezier(0.22, 1, 0.36, 1)`,
            }}
          >
            <img
              src={currentSlide.image}
              alt={currentSlide.title}
              referrerPolicy="no-referrer"
              className="animate-ken-burns h-full w-full object-cover"
              style={{
                objectPosition: currentSlide.objectPosition,
                filter: currentSlide.filter,
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#0a070d]/65 via-[#0a070d]/50 to-[#0a070d]/92" />
          </div>

          {/* Primary Identity — Always Clearly Visible */}
          <div className="relative z-20 mx-auto flex flex-col items-center text-center">
            <p className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#e8c586] sm:text-xs">
              Naya Barsha 2027 ko Shubhakamana
            </p>
            <h1 className="mt-1 font-display text-[clamp(3.3rem,14vw,6.2rem)] font-bold leading-[0.95] tracking-tight text-[#fdf8f0] drop-shadow-md">
              Hemu <span className="text-[#ff85a2]">❤</span>
            </h1>
            <p className="mt-1.5 text-xs text-[#e8dcd0]/90 sm:text-sm">
              Sabai Bhanda Best Sister · Rijan bata Dherai Maya
            </p>
          </div>

          {/* Autonomous Fading Heartfelt Roman Nepali Message */}
          <div
            key={`msg-${currentSlide.id}-${slideRevision}`}
            className="relative z-20 mx-auto my-auto max-w-2xl text-center will-change-[opacity,transform]"
            style={{
              opacity: targetOpacity,
              transform: targetOpacity === 1 ? 'translateY(0px)' : 'translateY(10px)',
              transition: `opacity ${transitionMs}ms ease-in-out, transform ${transitionMs}ms ease-out`,
            }}
          >
            <p className="text-xs text-[#e8c586]/90">
              {currentSlide.tag} · {String(currentSlide.id).padStart(2, '0')}
            </p>
            <h2
              className="mt-2 font-display text-[clamp(1.8rem,5.8vw,3rem)] font-semibold leading-[1.1] text-[#fdf8f0]"
              style={{ textWrap: 'balance' }}
            >
              {currentSlide.title}
            </h2>
            <p className="mx-auto mt-3 max-w-lg font-display text-[clamp(1.2rem,4.1vw,1.68rem)] italic leading-[1.38] text-[#f3e9dc]">
              “{currentSlide.message}”
            </p>
          </div>

          {/* Quiet Hint */}
          <p className="relative z-20 mx-auto text-center text-[11px] tracking-wide text-[#e8dcd0]/70">
            Hajur sadhai safal hunuhos · Tap ya drag garnuhos
          </p>

          {/* Ultra-Thin Golden Auto-Cycle Progress Line */}
          <div className="absolute inset-x-0 bottom-0 z-20 h-[3px] bg-[#f5efe6]/10">
            <div
              className="h-full bg-gradient-to-r from-[#b88e47] via-[#e8c586] to-[#f2ddb4] transition-[width] duration-150 ease-linear"
              style={{ width: `${cycleProgress}%` }}
            />
          </div>
        </section>

        {/* Quiet 2027 Countdown & Maya Counter Strip */}
        <section className="border-b border-[#f5efe6]/10 bg-[#0d0912]">
          <div className="mx-auto grid max-w-4xl grid-cols-2 gap-6 px-5 py-7 text-center sm:px-8">
            <div>
              <p className="text-[11px] tracking-wide text-[#b7abbe]">
                {countdown.arrived ? 'Swagat chha' : 'Naya Barsha 2027 pugna baki'}
              </p>
              <p className="mt-1 font-display text-2xl font-semibold tabular-nums text-[#e8c586] sm:text-3xl">
                {countdown.arrived
                  ? 'Naya Barsha 2027!'
                  : `${countdown.days}d ${String(countdown.hours).padStart(2, '0')}h ${String(
                      countdown.minutes,
                    ).padStart(2, '0')}m ${String(countdown.seconds).padStart(2, '0')}s`}
              </p>
            </div>
            <div>
              <p className="text-[11px] tracking-wide text-[#b7abbe]">Hajurlai pathayeko maya</p>
              <p className="mt-1 font-display text-2xl font-semibold tabular-nums text-[#ff9ebb] sm:text-3xl">
                {mayaCount.toLocaleString()} ❤
              </p>
            </div>
          </div>
        </section>

        {/* Heartfelt Confession Section — Roman Nepali */}
        <section className="mx-auto max-w-3xl px-5 py-16 text-center sm:px-8 sm:py-24">
          <p className="text-xs text-[#e8c586]">Hajurko Bhai, Rijan bata</p>
          <h2 className="mt-2 font-display text-3xl font-semibold leading-tight text-[#fdf8f0] sm:text-5xl">
            Hajur Sadhai Safal Hunuhos, Sabai Bhanda Best Sister
          </h2>
          <p className="mx-auto mt-5 max-w-xl font-display text-[20px] leading-[1.6] italic text-[#d8cdde] sm:text-[23px]">
            Hemu, ma Rijan hu. Ma sanga mahango gift chhaina, na ramro bolne kala chha. Ma galti
            garchhu, dherai kura birsanchhu ra hajurlai dherai jiskauchhu. Tei pani hajurle sadhai
            maafi dinuhunchha ra hamro jindagi ujyalo parnuhunchha. 2027 ma hajurlai dherai shanti,
            khushi ra safalta milos.
          </p>
        </section>

        {/* Compact 6 Rotating Image Cards — Tap to Rotate & Reveal Roman Nepali Love Message */}
        <section className="mx-auto max-w-5xl px-5 pb-16 sm:px-8 sm:pb-20">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {featuredCards.map(({ slide, image, loveMessage }) => {
              const rotated = Boolean(flippedCardIds[slide.id]);
              return (
                <div key={slide.id} className="perspective-1200 aspect-[4/3] w-full">
                  <div
                    role="button"
                    tabIndex={0}
                    aria-pressed={rotated}
                    aria-label={`${slide.title}. Ghumauna tap garnuhos`}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleToggleCardRotate(slide.id);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handleToggleCardRotate(slide.id);
                      }
                    }}
                    className={`preserve-3d relative h-full w-full cursor-pointer rounded-2xl transition-transform duration-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e8c586] ${
                      rotated ? 'rotate-y-180' : ''
                    }`}
                    style={{ transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)' }}
                  >
                    {/* Front Image Face */}
                    <div className="backface-hidden absolute inset-0 overflow-hidden rounded-2xl border border-[#f5efe6]/15 bg-[#15101a]">
                      <img
                        src={image}
                        alt={slide.title}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0a070d]/90 via-[#0a070d]/30 to-transparent" />
                      <div className="absolute inset-x-0 bottom-0 p-4">
                        <p className="text-[11px] tabular-nums text-[#e8c586]">
                          {String(slide.id).padStart(2, '0')} · Ghumauna tap garnuhos
                        </p>
                        <h3 className="mt-0.5 font-display text-xl font-semibold text-[#fdf8f0]">
                          {slide.title}
                        </h3>
                      </div>
                    </div>

                    {/* Back Rotated Roman Nepali Love & Stay Successful Message */}
                    <div
                      className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col items-center justify-center rounded-2xl border border-[#e8c586]/45 bg-[#1a1322] p-5 text-center"
                      style={{
                        backgroundImage:
                          'radial-gradient(circle at 50% 20%, rgba(232,197,134,0.16), transparent 65%)',
                      }}
                    >
                      <p className="text-[11px] font-medium tracking-[0.12em] uppercase text-[#e8c586]">
                        Sadhai Safal Hunuhos · Hemu
                      </p>
                      <p className="mt-3 font-display text-[20px] leading-[1.38] italic text-[#fdf8f0]">
                        “{loveMessage}”
                      </p>
                      <p className="mt-3 text-[11px] text-[#d8c4d0]">Dherai maya, Rijan</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Surprise Feature 1: Ek Tap, Ek Aashirwad (Daily Blessing Card) */}
        <section className="mx-auto max-w-4xl px-5 pb-16 sm:px-8 sm:pb-20">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {/* Tap-for-Blessing Card */}
            <div
              role="button"
              tabIndex={0}
              onClick={(e) => {
                e.stopPropagation();
                handleNextBlessing();
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleNextBlessing();
                }
              }}
              className="flex min-h-[210px] cursor-pointer flex-col items-center justify-center rounded-2xl border border-[#e8c586]/30 bg-[#15101b] p-6 text-center transition-transform duration-300 hover:border-[#e8c586]/60"
              style={{
                transform: blessingSpin ? 'scale(0.97)' : 'scale(1)',
                backgroundImage:
                  'radial-gradient(circle at 50% 0%, rgba(232,197,134,0.12), transparent 65%)',
              }}
            >
              <p className="text-[11px] tracking-wide text-[#e8c586]">
                Aashirwad #{String(blessingIdx + 1).padStart(2, '0')} · Arko herna tap garnuhos
              </p>
              <p className="mt-4 font-display text-2xl italic leading-snug text-[#fdf8f0]">
                “{ROMAN_NEPALI_BLESSINGS[blessingIdx]}”
              </p>
              <p className="mt-4 text-xs text-[#b7abbe]">Rijan ko dil bata prarthana</p>
            </div>

            {/* Surprise Feature 2: Aakash ko Batti / Sky Lantern Wish Release */}
            <form
              onClick={(e) => e.stopPropagation()}
              onSubmit={handleSendLantern}
              className="flex min-h-[210px] flex-col justify-between rounded-2xl border border-[#f5efe6]/12 bg-[#140f19] p-6"
            >
              <div>
                <p className="text-[11px] tracking-wide text-[#e8c586]">
                  2027 ko Aakash Batti
                </p>
                <p className="mt-1 font-display text-xl font-semibold text-[#fdf8f0]">
                  Hajurko euta ichchha aakashma pathaunuhos
                </p>
                <input
                  type="text"
                  maxLength={90}
                  value={wishText}
                  onChange={(e) => setWishText(e.target.value)}
                  placeholder="Yahan afno wish lekhnuhos..."
                  className="mt-3 w-full rounded-xl border border-[#f5efe6]/15 bg-[#0a070d] px-4 py-2.5 text-sm text-[#fdf8f0] placeholder:text-[#7c7084] focus:border-[#e8c586] focus:outline-none"
                />
              </div>

              <div className="mt-4 flex items-center justify-between gap-3">
                <span className="truncate text-[11px] text-[#b7abbe]">
                  {savedWishes[0] ? `Antim wish: ${savedWishes[0]}` : 'Device ma save hunchha'}
                </span>
                <button
                  type="submit"
                  className="shrink-0 rounded-full bg-[#e8c586] px-4 py-2 text-xs font-semibold text-[#130e17] transition-colors hover:bg-[#f2ddb4]"
                >
                  Pathaunuhos
                </button>
              </div>
            </form>
          </div>
        </section>
      </main>

      {/* Clean Minimal Footer with Re-open First Note Link */}
      <footer className="relative z-10 border-t border-[#f5efe6]/10 px-5 py-8 text-center">
        <p className="font-display text-xl text-[#f5efe6]">
          <span className="italic text-[#e8c586]">Rijan</span> ko tarfa bata{' '}
          <span className="italic text-[#e8c586]">Hemu</span> lai · Naya Barsha 2027
        </p>
        <p className="mt-2 flex flex-wrap items-center justify-center gap-2 text-xs text-[#a99db2]">
          <span>{slides.length} shubhakamana</span>
          <span aria-hidden="true">·</span>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setShowIntro(true);
            }}
            className="text-[#e8c586] underline-offset-4 hover:underline"
          >
            Rijan ko pahilo sandesh feri padhnuhos
          </button>
        </p>
      </footer>
    </div>
  );
}
