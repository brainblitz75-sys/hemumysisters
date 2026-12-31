import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { InteractiveTouchFX } from './components/InteractiveTouchFX';
import {
  BACKGROUND_SONG_URL,
  FESTIVAL_IMAGES,
  FIFTY_SLIDES,
  type SisterSlide,
} from './data/sisterSlides';

const FADE_IN_MS = 5000;
const HOLD_MS = 4000;
const FADE_OUT_MS = 5000;
const CYCLE_TOTAL_MS = FADE_IN_MS + HOLD_MS + FADE_OUT_MS;
const AUDIO_FADE_MS = 5000;
const FIRST_VISIT_KEY = 'hemu-2027-seen-rijan';

type SlidePhase = 'ready' | 'in' | 'hold' | 'out';

export default function App() {
  const [slides] = useState<SisterSlide[]>(FIFTY_SLIDES);
  const [activeIndex, setActiveIndex] = useState(0);
  // First-time opening acknowledgment overlay from Rijan
  const [showIntro, setShowIntro] = useState(() => {
    try {
      return window.localStorage.getItem(FIRST_VISIT_KEY) !== '1';
    } catch {
      return true;
    }
  });
  const [introLeaving, setIntroLeaving] = useState(false);
  // Opening screen shows immediately so main message is crisp from frame 1
  const [phase, setPhase] = useState<SlidePhase>('hold');
  const [isFirstMount, setIsFirstMount] = useState(true);
  const [cycleProgress, setCycleProgress] = useState(0);
  const [slideRevision, setSlideRevision] = useState(0);
  // Tap-to-rotate state for the 6 image cards & main hero spin
  const [flippedCardIds, setFlippedCardIds] = useState<Record<number, boolean>>({});
  const [heroSpinDeg, setHeroSpinDeg] = useState(0);

  // Silent looping background music (NO bottom audio bar)
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeFrameRef = useRef<number | null>(null);
  const [isMuted, setIsMuted] = useState(false);

  const targetVolume = 0.72;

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
      // Browser blocked unmuted autoplay; first tap/drag anywhere starts it automatically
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
      // ignore storage errors
    }
    setIntroLeaving(true);
    void startMusicAuto();
    window.setTimeout(() => {
      setShowIntro(false);
      setIntroLeaving(false);
    }, 850);
  };

  // Autonomous slideshow loop: 5s fade-in -> 4s hold -> 5s fade-out across 52 heartfelt messages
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
  };

  // Compact 6 unique celebration cards — tap to rotate and reveal love & Stay Successful messages
  const featuredCards = useMemo(() => {
    const successMessages = [
      'Stay successful, Hemu! Keep shining brightly in everything you dream of in 2027. Always proud of you — Rijan.',
      'May every step you take bring real success, calm peace, and endless smiles. Love you always, best sister ever.',
      'Never stop believing in yourself, Hemu. You have the heart and strength to win every chapter ahead. Stay successful!',
      'I am rooting for you in 2027 and forever. May your hard work turn into proud, joyful victories.',
      'Stay successful, stay kind, and stay unapologetically you. Your brother Rijan is always in your corner.',
      'Here is to your brightest year yet — love, health, and unstoppable success follow you wherever you go.',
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
    <div className="relative min-h-screen overflow-x-hidden bg-[#0a070d] text-[#f5efe6] select-none">
      {/* Hidden autoplaying background music — zero bottom audio controller */}
      <audio
        ref={audioRef}
        src={BACKGROUND_SONG_URL}
        autoPlay
        loop
        playsInline
        preload="auto"
        onTimeUpdate={handleAudioTimeUpdate}
      />

      {/* Pre-rendered hardware-decoded looping MP4 of 58 glossy love shapes (NO realtime render lag!) */}
      <video
        src="/assets/love_emojis_loop.mp4"
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-20 h-full w-full object-cover opacity-90 mix-blend-screen"
      />

      {/* Event-driven tap & drag colorful multi-shape burst layer (0% CPU when idle!) */}
      <InteractiveTouchFX />

      {/* First-Time Opening Acknowledgment Overlay — About Rijan & Sister Love */}
      {showIntro && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="rijan-intro-heading"
          onClick={handleEnterCelebration}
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
              Happy New Year 2027 · First Note
            </p>

            <h2
              id="rijan-intro-heading"
              className="mt-4 font-display text-[clamp(2.4rem,9vw,3.9rem)] font-semibold leading-[1.04] text-[#fdf8f0]"
              style={{ textWrap: 'balance' }}
            >
              From <span className="italic text-[#e8c586]">Rijan</span>, To My Sister{' '}
              <span className="italic text-[#ff9ebb]">Hemu</span>
            </h2>

            <div className="mt-6 space-y-3.5 font-display text-[clamp(1.22rem,4vw,1.55rem)] italic leading-[1.48] text-[#efe5d8]">
              <p>
                My name is Rijan. I am honestly not great at expressing feelings, I tease you too
                much, and I make plenty of mistakes along the way.
              </p>
              <p>
                Still, loving my sister is the easiest thing in the world. Thank you for always
                forgiving me, standing by my side, and being the best sister ever.
              </p>
            </div>

            <div className="mt-8 h-px w-20 bg-[#e8c586]/45" aria-hidden="true" />

            <p className="mt-5 text-xs tracking-wide text-[#e8c586] animate-pulse">
              Tap anywhere to begin
            </p>
          </div>
        </div>
      )}

      {/* Minimal Floating Top Strip — NO tabs, NO extra buttons */}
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
            aria-label={isMuted ? 'Unmute background music' : 'Mute background music'}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#f5efe6]/20 bg-[#0a070d]/55 text-[#e8c586] backdrop-blur-sm transition-colors hover:border-[#e8c586]"
          >
            {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
          </button>
        </div>
      </header>

      <main className="relative z-10">
        {/* START SCREEN — Fit cleanly to mobile (100svh), fully interactive tap/drag, zero buttons/tabs */}
        <section
          aria-label="Happy New Year 2027 autonomous love tribute for Hemu"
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

          {/* Primary Identity — Always Shown Immediately on Start Screen */}
          <div className="relative z-20 mx-auto flex flex-col items-center text-center">
            <p className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#e8c586] sm:text-xs">
              Happy New Year 2027
            </p>
            <h1 className="mt-1 font-display text-[clamp(3.3rem,14vw,6.2rem)] font-bold leading-[0.95] tracking-tight text-[#fdf8f0] drop-shadow-md">
              Hemu <span className="text-[#ff85a2]">❤</span>
            </h1>
            <p className="mt-1.5 text-xs text-[#e8dcd0]/90 sm:text-sm">
              Best Sister Ever · Always Loved
            </p>
          </div>

          {/* Autonomous Fading Heartfelt Love Message */}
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
              className="mt-2 font-display text-[clamp(1.9rem,6vw,3.15rem)] font-semibold leading-[1.08] text-[#fdf8f0]"
              style={{ textWrap: 'balance' }}
            >
              {currentSlide.title}
            </h2>
            <p className="mx-auto mt-3 max-w-lg font-display text-[clamp(1.25rem,4.2vw,1.72rem)] italic leading-[1.35] text-[#f3e9dc]">
              “{currentSlide.message}”
            </p>
          </div>

          {/* Quiet Interaction Hint (no buttons!) */}
          <p className="relative z-20 mx-auto text-center text-[11px] tracking-wide text-[#e8dcd0]/70">
            Stay Successful, Hemu · Tap any image to rotate
          </p>

          {/* Ultra-Thin Golden Auto-Cycle Progress Line */}
          <div className="absolute inset-x-0 bottom-0 z-20 h-[3px] bg-[#f5efe6]/10">
            <div
              className="h-full bg-gradient-to-r from-[#b88e47] via-[#e8c586] to-[#f2ddb4] transition-[width] duration-150 ease-linear"
              style={{ width: `${cycleProgress}%` }}
            />
          </div>
        </section>

        {/* Heartfelt Confession Section — Pure Love & Stay Successful */}
        <section className="mx-auto max-w-3xl px-5 py-16 text-center sm:px-8 sm:py-24">
          <p className="text-xs text-[#e8c586]">From Your Brother, Rijan</p>
          <h2 className="mt-2 font-display text-3xl font-semibold leading-tight text-[#fdf8f0] sm:text-5xl">
            Stay Successful, Best Sister Ever
          </h2>
          <p className="mx-auto mt-5 max-w-xl font-display text-[20px] leading-[1.55] italic text-[#d8cdde] sm:text-[24px]">
            Hemu, I am Rijan — I do not have fancy gifts or perfect words. I mess up, I forget
            things, and I tease you way too much. Still, you always forgive me, stay by my side,
            and light up our lives. May 2027 bring you peace, joy, and unstoppable success.
          </p>
        </section>

        {/* Compact 6 Rotating Image Cards — Tap Any Image to Rotate & Reveal Love Message */}
        <section className="mx-auto max-w-5xl px-5 pb-16 sm:px-8 sm:pb-24">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {featuredCards.map(({ slide, image, loveMessage }) => {
              const rotated = Boolean(flippedCardIds[slide.id]);
              return (
                <div key={slide.id} className="perspective-1200 aspect-[4/3] w-full">
                  <div
                    role="button"
                    tabIndex={0}
                    aria-pressed={rotated}
                    aria-label={`${slide.title}. Tap to rotate and read love message`}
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
                          {String(slide.id).padStart(2, '0')} · Tap to rotate
                        </p>
                        <h3 className="mt-0.5 font-display text-xl font-semibold text-[#fdf8f0]">
                          {slide.title}
                        </h3>
                      </div>
                    </div>

                    {/* Back Rotated Love & Stay Successful Message Face */}
                    <div
                      className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col items-center justify-center rounded-2xl border border-[#e8c586]/45 bg-[#1a1322] p-5 text-center"
                      style={{
                        backgroundImage:
                          'radial-gradient(circle at 50% 20%, rgba(232,197,134,0.16), transparent 65%)',
                      }}
                    >
                      <p className="text-[11px] font-medium tracking-[0.12em] uppercase text-[#e8c586]">
                        Stay Successful · Hemu
                      </p>
                      <p className="mt-3 font-display text-[21px] leading-[1.35] italic text-[#fdf8f0]">
                        “{loveMessage}”
                      </p>
                      <p className="mt-3 text-[11px] text-[#d8c4d0]">With love, Rijan</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </main>

      {/* Clean Minimal Footer */}
      <footer className="relative z-10 border-t border-[#f5efe6]/10 px-5 py-8 text-center">
        <p className="font-display text-xl text-[#f5efe6]">
          With love from <span className="italic text-[#e8c586]">Rijan</span> to{' '}
          <span className="italic text-[#e8c586]">Hemu</span> · Happy 2027
        </p>
        <p className="mt-1 text-xs text-[#a99db2]">
          {slides.length} heartfelt notes · pure love only
        </p>
      </footer>
    </div>
  );
}
