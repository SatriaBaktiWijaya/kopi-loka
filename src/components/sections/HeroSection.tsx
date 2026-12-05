import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Clock, MapPin } from 'lucide-react';
import { BUSINESS_INFO, HERO_PHOTO } from '../../data/kopiLoka';
import { getDaypartForHour, getWibTimeParts } from '../../utils/timeOfDay';
import { BrandMark } from '../ui/BrandMark';
import { ButtonLink } from '../ui/Button';

const REVEAL_EASE = [0.22, 1, 0.36, 1] as const;

export function HeroSection() {
  const [timeState, setTimeState] = useState(() => getWibTimeParts());

  useEffect(() => {
    const interval = window.setInterval(() => {
      setTimeState(getWibTimeParts());
    }, 30_000);
    return () => window.clearInterval(interval);
  }, []);

  const currentDaypart = getDaypartForHour(timeState.hour);

  return (
    <section
      id="hero"
      aria-label="Selamat datang di KOPI LOKA"
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-espresso"
    >
      {/* Full-bleed quiet nighttime KOPI LOKA facade photograph (eager LCP hero image, R-40) */}
      <motion.div
        initial={{ scale: 1.045, opacity: 0.85 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.35, ease: REVEAL_EASE }}
        className="pointer-events-none absolute inset-0"
      >
        <img
          src={HERO_PHOTO.src}
          alt={HERO_PHOTO.alt}
          width={HERO_PHOTO.width}
          height={HERO_PHOTO.height}
          {...({ fetchpriority: 'high' } as Record<string, string>)}
          decoding="sync"
          className="h-full w-full object-cover object-[50%_46%]"
        />
      </motion.div>

      {/* Multi-stop espresso scrim guaranteeing >= 7:1 contrast over bright white stucco highlights (R-25) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 44%, rgba(17, 14, 12, 0.72) 0%, rgba(17, 14, 12, 0.54) 55%, rgba(17, 14, 12, 0.86) 100%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-espresso via-espresso/85 to-transparent"
      />

      {/* Top spacer for fixed header */}
      <div className="h-20 shrink-0" aria-hidden="true" />

      {/* Center Stage: Quiet Cafe Atmosphere -> Animated Traced LOKA Logo -> Status & CTA */}
      <div className="relative z-10 mx-auto flex w-full max-w-3xl flex-1 flex-col items-center justify-center px-5 py-10 text-center">
        <h1 className="sr-only">
          KOPI LOKA, ruang kopi 24 jam di bawah pohon ketapang, Pakembaran, Purwokerto Utara
        </h1>

        <BrandMark variant="hero" animated includeKopi />

        {/* Live 24-Hour Status & Local WIB Clock */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.92, ease: REVEAL_EASE }}
          className="mt-7 inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-1 rounded-full border border-control/80 bg-espresso/85 px-4 py-2 text-xs sm:text-sm text-stucco"
        >
          <span className="inline-flex items-center gap-2 font-medium">
            <span className="h-2 w-2 rounded-full bg-ketapang" aria-hidden="true" />
            Sedang Seduh &bull; Buka 24 Jam
          </span>
          <span aria-hidden="true" className="text-muted">
            |
          </span>
          <span className="font-mono-tabular inline-flex items-center gap-1.5 text-tungsten-soft">
            <Clock className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
            {timeState.formattedClock}
          </span>
        </motion.div>

        {/* Time-aware Purwokerto narrative line */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 1.05, ease: REVEAL_EASE }}
          className="mt-5 max-w-[46ch] font-display text-lg sm:text-xl font-normal leading-relaxed text-stucco"
        >
          {currentDaypart.heroCaption}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 1.15, ease: REVEAL_EASE }}
          className="mt-2 text-xs sm:text-sm text-crema"
        >
          {BUSINESS_INFO.shortLocation}, Purwokerto Utara
        </motion.p>

        {/* Focused Action CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 1.24, ease: REVEAL_EASE }}
          className="mt-8 flex w-full max-w-sm flex-col gap-3 sm:max-w-none sm:flex-row sm:justify-center"
        >
          <ButtonLink href="#menu" variant="primary" className="w-full sm:w-auto sm:px-7">
            Lihat Menu &amp; Pesan
          </ButtonLink>
          <ButtonLink
            href={BUSINESS_INFO.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            variant="secondary"
            className="w-full sm:w-auto sm:px-6"
          >
            <MapPin className="h-4 w-4 text-tungsten-soft" strokeWidth={1.75} aria-hidden="true" />
            Rute Google Maps
          </ButtonLink>
        </motion.div>
      </div>

      {/* Bottom Grounded Proof & Scroll Cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 1.4 }}
        className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-5 pb-6 pt-2 text-xs text-crema"
      >
        <a
          href={BUSINESS_INFO.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-[8px] px-1 hover:text-stucco"
        >
          <span className="font-mono-tabular font-medium text-tungsten-soft">
            {BUSINESS_INFO.rating.score.toFixed(1)} / 5
          </span>
          <span>
            dari {BUSINESS_INFO.rating.reviewCount} ulasan {BUSINESS_INFO.rating.sourceLabel}
          </span>
        </a>

        <a
          href="#menu"
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[8px] px-1 text-crema hover:text-stucco"
        >
          <span>Gulir ke menu</span>
          <ArrowDown className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
        </a>
      </motion.div>
    </section>
  );
}
