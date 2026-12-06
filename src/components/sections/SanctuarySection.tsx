import { useEffect, useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Clock, Navigation } from 'lucide-react';
import { BUSINESS_INFO, MENU_ITEMS } from '../../data/kopiLoka';
import type { MenuItem } from '../../types/kopiLoka';
import { formatCompactK } from '../../utils/formatCurrency';
import { getWibTimeParts, resolveDaypartId } from '../../utils/timeOfDay';
import { Button } from '../ui/Button';

interface SanctuarySectionProps {
  onSelectItemForCustomize: (item: MenuItem) => void;
}

const FEATURED_BY_DAYPART: Record<
  ReturnType<typeof resolveDaypartId>,
  { itemId: string; momentLabel: string }
> = {
  pagi: { itemId: 'americano-og', momentLabel: 'Pas buat pagi ini' },
  siang: { itemId: 'berry-breeze', momentLabel: 'Segar buat siang ini' },
  malam: { itemId: 'tiramisu-cookies', momentLabel: 'Favorit malam ini' },
  dinihari: { itemId: 'kopi-susu-sebangku', momentLabel: 'Teman dini hari ini' },
};

interface AtmosphereSlot {
  src: string;
  alt: string;
  width: number;
  height: number;
  objectPosition: string;
  moodLabel: string;
}

function getAtmosphereForHour(hour: number): AtmosphereSlot {
  if (hour >= 5 && hour <= 10) {
    return {
      src: '/images/kopi-loka/hero/loka-069-editorial-portrait.webp',
      alt: 'Suasana pagi cerah KOPI LOKA di bawah pohon ketapang',
      width: 900,
      height: 1600,
      objectPosition: '50% 58%',
      moodLabel: 'Pagi di Ketapang',
    };
  }
  if (hour >= 11 && hour <= 14) {
    return {
      src: '/images/kopi-loka/hero/loka-119-editorial-portrait.webp',
      alt: 'Suasana siang teduh di fasad putih KOPI LOKA bawah pepohonan ketapang',
      width: 900,
      height: 1600,
      objectPosition: '50% 56%',
      moodLabel: 'Siang Teduh',
    };
  }
  if (hour >= 15 && hour <= 17) {
    return {
      src: '/images/kopi-loka/hero/loka-118-editorial-portrait.webp',
      alt: 'Suasana sore golden hour KOPI LOKA dengan lampu dinding hangat mulai menyala',
      width: 900,
      height: 1600,
      objectPosition: '50% 58%',
      moodLabel: 'Sore Hangat',
    };
  }
  if (hour >= 18 && hour <= 22) {
    return {
      src: '/images/kopi-loka/hero-night-courtyard.webp',
      alt: 'Suasana malam KOPI LOKA di bawah pepohonan ketapang bercahaya hangat',
      width: 1600,
      height: 900,
      objectPosition: '50% 52%',
      moodLabel: 'Malam Bawah Ketapang',
    };
  }
  return {
    src: '/images/kopi-loka/hero/loka-045-editorial-portrait.webp',
    alt: 'Suasana dini hari tenang KOPI LOKA yang tetap buka 24 jam',
    width: 900,
    height: 1600,
    objectPosition: '50% 56%',
    moodLabel: 'Dini Hari 24 Jam',
  };
}

/**
 * 2-Band Architectural Bento:
 * - Band 1: Left time-aware real KOPI LOKA photo (adapts to Pagi/Siang/Sore/Malam/Dini Hari WIB) | Right best menu right now
 * - Band 2: Left "Bawa aku ke sana." + Maps CTA | Right Interactive 3D Isometric Map
 */
export function SanctuarySection({ onSelectItemForCustomize }: SanctuarySectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const [timeState, setTimeState] = useState(() => getWibTimeParts());

  useEffect(() => {
    const interval = window.setInterval(() => {
      setTimeState(getWibTimeParts());
    }, 30_000);
    return () => window.clearInterval(interval);
  }, []);

  const daypartId = resolveDaypartId(timeState.hour);
  const featuredMeta = FEATURED_BY_DAYPART[daypartId];
  const atmosphere = getAtmosphereForHour(timeState.hour);

  const featuredItem = useMemo(
    () =>
      MENU_ITEMS.find((item) => item.id === featuredMeta.itemId) ?? MENU_ITEMS[0],
    [featuredMeta.itemId]
  );

  return (
    <section
      id="suasana"
      aria-labelledby="suasana-heading"
      className="bg-paper py-16 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.34, ease: [0.23, 1, 0.32, 1] }}
          className="text-center"
        >
          <h2
            id="suasana-heading"
            className="font-display text-4xl sm:text-6xl font-normal tracking-tight text-charcoal leading-[1.04]"
          >
            Buka 24 jam.{' '}
            <span className="italic text-stone-ink">Di bawah ketapang.</span>
          </h2>
        </motion.div>

        <div className="mt-10 space-y-4">
          {/* BAND 1: Deep Espresso Frame -> Left Time-Aware Real Photo | Right Best Menu Right Now */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16, scale: 0.985 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
            className="grid grid-cols-1 gap-3.5 rounded-[24px] bg-charcoal p-3.5 lg:grid-cols-12"
          >
            <div className="relative aspect-[4/3] overflow-hidden rounded-[18px] bg-charcoal lg:col-span-7 lg:aspect-auto lg:min-h-[420px]">
              <img
                src={atmosphere.src}
                alt={atmosphere.alt}
                width={atmosphere.width}
                height={atmosphere.height}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover"
                style={{ objectPosition: atmosphere.objectPosition }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-charcoal/85 via-charcoal/25 to-transparent"
              />
              <div className="absolute bottom-4 left-4 inline-flex flex-wrap items-center gap-2 rounded-full bg-charcoal/85 px-3.5 py-2 text-xs font-medium text-white">
                <span className="h-2 w-2 rounded-full bg-ketapang-light" aria-hidden="true" />
                <span>{atmosphere.moodLabel}</span>
                <span className="text-white/45" aria-hidden="true">
                  &bull;
                </span>
                <span className="font-mono-tabular inline-flex items-center gap-1 text-white/85">
                  <Clock className="h-3 w-3" strokeWidth={1.75} aria-hidden="true" />
                  {timeState.formattedClock}
                </span>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-[18px] bg-sand p-5 sm:p-6 lg:col-span-5">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-lassie-text">
                    {featuredMeta.momentLabel}
                  </span>
                  <span className="font-mono-tabular text-sm font-semibold text-charcoal">
                    {formatCompactK(featuredItem.price)}
                  </span>
                </div>

                <div className="mt-4 aspect-[4/3] w-full overflow-hidden rounded-[12px] bg-paper">
                  <img
                    src={featuredItem.photo.src}
                    alt={featuredItem.photo.alt}
                    width={featuredItem.photo.width}
                    height={featuredItem.photo.height}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                </div>

                <h3 className="mt-4 font-display text-2xl sm:text-3xl font-normal text-charcoal leading-tight">
                  {featuredItem.name}
                </h3>

                <div className="mt-2 flex flex-wrap gap-1.5">
                  {featuredItem.sensoryTags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-white px-2.5 py-0.5 text-xs font-medium text-stone-ink"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-5">
                <Button
                  variant="primary"
                  onClick={() => onSelectItemForCustomize(featuredItem)}
                  className="w-full"
                >
                  Pesan {featuredItem.name}
                </Button>
              </div>
            </div>
          </motion.div>

          {/* BAND 2: Lassie Burnt-Orange Frame -> Left "Bawa aku ke sana." | Right 3D Isometric Map */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16, scale: 0.985 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4, delay: 0.06, ease: [0.23, 1, 0.32, 1] }}
            className="grid grid-cols-1 gap-3.5 rounded-[24px] bg-lassie p-3.5 lg:grid-cols-12"
          >
            <div className="flex flex-col justify-between rounded-[18px] bg-[#24120A] p-6 sm:p-8 text-white lg:col-span-5">
              <div>
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-lassie text-white">
                  <Navigation className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                </span>

                <h3 className="mt-6 font-display text-3xl sm:text-4xl font-normal leading-[1.08] text-white">
                  Bawa aku{' '}
                  <span className="italic text-white/85">ke sana.</span>
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-white/80">
                  {BUSINESS_INFO.shortLocation}, Purwokerto Utara. Dekat kawasan
                  Unsoed, terbuka 24 jam setiap hari.
                </p>
              </div>

              <div className="mt-8">
                <a
                  href={BUSINESS_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tactile-press inline-flex min-h-[44px] items-center gap-2 rounded-full bg-white px-5 text-sm font-semibold text-charcoal hover:bg-paper"
                >
                  Buka Google Maps
                  <ArrowUpRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                </a>
              </div>
            </div>

            <a
              href={BUSINESS_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Buka lokasi KOPI LOKA Pakembaran di Google Maps"
              className="group relative flex min-h-[300px] sm:min-h-[340px] flex-col justify-between overflow-hidden rounded-[18px] bg-paper p-5 lg:col-span-7"
            >
              <div
                aria-hidden="true"
                className="absolute inset-0 flex items-center justify-center overflow-hidden"
                style={{ perspective: '900px' }}
              >
                <div className="scale-[0.82] sm:scale-100">
                  <div
                    className="relative h-[320px] w-[460px] transition-transform duration-500 ease-out group-hover:[transform:rotateX(48deg)_rotateZ(-24deg)_scale(1.04)]"
                    style={{
                      transform: 'rotateX(52deg) rotateZ(-28deg)',
                      transformStyle: 'preserve-3d',
                    }}
                  >
                  <svg
                    viewBox="0 0 460 320"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-full w-full"
                  >
                    <rect x="0" y="0" width="460" height="320" rx="20" fill="#EFECE5" />
                    <rect x="28" y="24" width="128" height="86" rx="12" fill="#E5E0D6" />
                    <rect x="184" y="24" width="136" height="86" rx="12" fill="#E5E0D6" />
                    <rect x="346" y="24" width="88" height="122" rx="12" fill="#E5E0D6" />
                    <rect x="28" y="144" width="128" height="148" rx="12" fill="#E5E0D6" />
                    <rect x="346" y="176" width="88" height="116" rx="12" fill="#E5E0D6" />

                    <path d="M 170 0 L 170 320" stroke="#FAF9F6" strokeWidth="18" />
                    <path d="M 0 128 L 460 128" stroke="#FAF9F6" strokeWidth="16" />
                    <path d="M 332 0 L 332 320" stroke="#FAF9F6" strokeWidth="14" />

                    <rect
                      x="184"
                      y="144"
                      width="136"
                      height="148"
                      rx="16"
                      fill="#DFD9CE"
                      stroke="#C9490B"
                      strokeWidth="2"
                    />

                    <circle cx="212" cy="176" r="20" fill="#74B881" fillOpacity="0.45" />
                    <circle cx="292" cy="174" r="18" fill="#74B881" fillOpacity="0.4" />
                    <circle cx="290" cy="258" r="22" fill="#74B881" fillOpacity="0.45" />
                    <circle cx="214" cy="260" r="16" fill="#74B881" fillOpacity="0.38" />

                    <rect
                      x="224"
                      y="194"
                      width="56"
                      height="44"
                      rx="8"
                      fill="#FFFFFF"
                      stroke="#171614"
                      strokeWidth="2"
                    />
                    <rect x="234" y="186" width="36" height="8" rx="3" fill="#C9490B" />

                    <path
                      d="M 170 16 L 170 128 L 252 128 L 252 184"
                      stroke="#C9490B"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeDasharray="6 6"
                    />
                  </svg>

                  <div
                    className="absolute left-[54%] top-[56%] -translate-x-1/2 -translate-y-1/2"
                    style={{ transform: 'translate(-50%, -50%) translateZ(34px)' }}
                  >
                    <div className="flex items-center gap-1.5 rounded-full bg-charcoal px-3.5 py-1.5 text-xs font-semibold text-white shadow-[0_16px_26px_rgba(23,22,20,0.35)]">
                      <span className="h-2 w-2 rounded-full bg-lassie-vivid" />
                      KOPI LOKA
                    </div>
                  </div>
                </div>
                </div>
              </div>

              <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full border border-hairline bg-white/95 px-3 py-1 text-xs font-medium text-charcoal shadow-xs">
                  Area PCW &bull; Dekat Unsoed
                </span>
                <span className="font-mono-tabular rounded-full border border-hairline bg-white/95 px-3 py-1 text-[11px] text-muted shadow-xs">
                  {BUSINESS_INFO.coordinates.display}
                </span>
              </div>

              <div className="relative z-10 mt-auto flex items-center justify-between gap-3 rounded-full border border-hairline bg-white/95 px-4 py-2.5 shadow-md">
                <span className="truncate text-xs sm:text-sm font-medium text-charcoal">
                  Pakembaran, Bancarkembar ({BUSINESS_INFO.plusCode})
                </span>
                <span className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-lassie-text">
                  Navigasi
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                </span>
              </div>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
