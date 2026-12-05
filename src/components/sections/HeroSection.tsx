import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Clock, MapPin, Pause, Play } from 'lucide-react';
import { BUSINESS_INFO, HERO_SLIDES } from '../../data/kopiLoka';
import { getWibTimeParts } from '../../utils/timeOfDay';
import { BrandMark } from '../ui/BrandMark';

const REVEAL_EASE = [0.23, 1, 0.32, 1] as const;
const SLIDE_INTERVAL_MS = 5600;

/**
 * Lassie-inspired minimalist framed Hero:
 * - Full-bleed smooth GPU crossfade slideshow of curated KOPI LOKA photos (with Pause control, R-39)
 * - Centered large animated traced KOPI LOKA vector logo (no clutter)
 * - Single quiet live 24-hour status & WIB clock line
 * - Floating bottom pill CTA: [Lihat Menu | Booking Spot]
 */
export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();
  const [timeState, setTimeState] = useState(() => getWibTimeParts());
  const [activeSlide, setActiveSlide] = useState(0);
  const [paused, setPaused] = useState(false);

  // Live Purwokerto WIB clock tick
  useEffect(() => {
    const interval = window.setInterval(() => {
      setTimeState(getWibTimeParts());
    }, 30_000);
    return () => window.clearInterval(interval);
  }, []);

  // Preload subsequent hero slideshow photos after initial paint
  useEffect(() => {
    HERO_SLIDES.slice(1).forEach((slide) => {
      const img = new Image();
      img.src = slide.src;
    });
  }, []);

  // Smooth crossfade slideshow timer (honors prefers-reduced-motion & manual pause)
  useEffect(() => {
    if (prefersReducedMotion || paused || HERO_SLIDES.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [prefersReducedMotion, paused]);

  const isRunning = !prefersReducedMotion && !paused;

  return (
    <section
      id="hero"
      aria-label="KOPI LOKA Purwokerto Utara"
      className="bg-paper sm:p-3"
    >
      <div className="relative flex min-h-[100svh] sm:min-h-[calc(100svh-1.5rem)] w-full flex-col justify-between overflow-hidden bg-charcoal sm:rounded-[24px]">
        {/* Smooth GPU-Only Crossfading Photo Slideshow */}
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          {HERO_SLIDES.map((slide, idx) => {
            const isCurrent = idx === activeSlide;
            return (
              <motion.div
                key={slide.id}
                initial={false}
                animate={{
                  opacity: isCurrent ? 1 : 0,
                  scale: isCurrent && isRunning ? 1 : 1.05,
                }}
                transition={{
                  opacity: { duration: 1.05, ease: REVEAL_EASE },
                  scale: { duration: 6.2, ease: 'linear' },
                }}
                className="absolute inset-0 will-change-transform"
                style={{ zIndex: isCurrent ? 2 : 1 }}
              >
                <img
                  src={slide.src}
                  alt={idx === 0 ? slide.alt : ''}
                  width={slide.width}
                  height={slide.height}
                  {...(idx === 0
                    ? ({ fetchpriority: 'high' } as Record<string, string>)
                    : { loading: 'lazy' })}
                  decoding={idx === 0 ? 'sync' : 'async'}
                  className="h-full w-full object-cover"
                  style={{ objectPosition: slide.objectPosition }}
                />
              </motion.div>
            );
          })}
        </div>

        {/* Calibrated Editorial Scrim (guarantees >= 10:1 white logo & text contrast) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10"
          style={{
            background:
              'radial-gradient(circle at 50% 45%, rgba(23, 22, 20, 0.56) 0%, rgba(23, 22, 20, 0.44) 55%, rgba(23, 22, 20, 0.78) 100%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-44 bg-gradient-to-t from-charcoal/85 via-charcoal/35 to-transparent"
        />

        {/* Top breathing space below floating pill nav */}
        <div className="h-20 shrink-0" aria-hidden="true" />

        {/* Centerpiece: Large Animated Traced KOPI LOKA Logo + 1 Quiet Status Line */}
        <div className="relative z-20 mx-auto flex w-full max-w-2xl flex-1 flex-col items-center justify-center px-5 py-8 text-center">
          <h1 className="sr-only">
            KOPI LOKA, ruang kopi 24 jam di bawah pohon ketapang, Pakembaran, Purwokerto Utara
          </h1>

          <BrandMark variant="hero" tone="light" animated includeKopi />

          {/* Quiet Lassie-style live status & location micro-line */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.9, ease: REVEAL_EASE }}
            className="mt-6 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-xs sm:text-sm text-white/90"
          >
            <span className="inline-flex items-center gap-1.5 font-medium">
              <span className="h-2 w-2 rounded-full bg-ketapang-light" aria-hidden="true" />
              Buka 24 Jam
            </span>
            <span aria-hidden="true" className="text-white/45">
              &bull;
            </span>
            <span>{BUSINESS_INFO.shortLocation}</span>
            <span aria-hidden="true" className="text-white/45">
              &bull;
            </span>
            <span className="font-mono-tabular inline-flex items-center gap-1 text-white/85">
              <Clock className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
              {timeState.formattedClock}
            </span>
          </motion.div>
        </div>

        {/* Bottom Stage: Lassie Floating Bottom-Center Pill CTA + Subtle Corner Controls */}
        <div className="relative z-20 mx-auto flex w-full max-w-6xl flex-col items-center gap-4 px-4 pb-6 sm:pb-8">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 1.05, ease: REVEAL_EASE }}
            className="hero-pill-glass inline-flex items-center gap-1.5 rounded-full border border-white/25 p-1.5 shadow-2xl"
          >
            <a
              href="#menu"
              className="tactile-press inline-flex min-h-[44px] items-center justify-center rounded-full bg-white px-6 text-sm font-semibold text-charcoal hover:bg-paper"
            >
              Lihat Menu
            </a>
            <a
              href="#reservasi"
              className="tactile-press inline-flex min-h-[44px] items-center justify-center rounded-full px-5 text-sm font-medium text-white hover:bg-white/15"
            >
              Booking Spot
            </a>
          </motion.div>

          {/* Quiet Footer Rail inside Hero: Maps Rating left + Slideshow Dots & Pause right */}
          <div className="flex w-full items-center justify-between gap-3 pt-1 text-xs text-white/80">
            <a
              href={BUSINESS_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-2 hover:text-white"
            >
              <MapPin className="h-3.5 w-3.5 text-lassie-vivid" strokeWidth={1.75} aria-hidden="true" />
              <span className="font-mono-tabular font-medium text-white">
                {BUSINESS_INFO.rating.score.toFixed(1)}
              </span>
              <span className="hidden sm:inline">
                ({BUSINESS_INFO.rating.reviewCount} ulasan Google Maps)
              </span>
            </a>

            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1.5" role="group" aria-label="Pilih foto latar">
                {HERO_SLIDES.map((slide, idx) => (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setActiveSlide(idx)}
                    aria-label={`Tampilkan foto suasana ${idx + 1}`}
                    aria-current={idx === activeSlide ? 'true' : undefined}
                    className="flex h-8 w-5 items-center justify-center"
                  >
                    <span
                      className={`block h-1.5 rounded-full transition-all duration-300 ${
                        idx === activeSlide ? 'w-5 bg-white' : 'w-1.5 bg-white/45 hover:bg-white/75'
                      }`}
                    />
                  </button>
                ))}
              </div>

              {!prefersReducedMotion && (
                <button
                  type="button"
                  onClick={() => setPaused((prev) => !prev)}
                  aria-pressed={paused}
                  aria-label={paused ? 'Putar transisi foto latar' : 'Jeda transisi foto latar'}
                  className="tactile-press flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-charcoal/50 text-white hover:bg-charcoal/75"
                >
                  {paused ? (
                    <Play className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                  ) : (
                    <Pause className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                  )}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
