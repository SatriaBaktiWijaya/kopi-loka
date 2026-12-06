import { useMemo } from 'react';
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

/**
 * 2-Band Architectural Bento inspired by the user's reference:
 * - Clean centered headline only (no mono kicker, no 4-tab daypart clutter, no "Info Praktis")
 * - Band 1 (Espresso frame): Left night courtyard photo | Right best drink right now + Pesan CTA
 * - Band 2 (Lassie Orange frame): Left "Bawa aku ke sana." + Maps CTA | Right Interactive 3D Isometric Map
 */
export function SanctuarySection({ onSelectItemForCustomize }: SanctuarySectionProps) {
  const { hour, formattedClock } = useMemo(() => getWibTimeParts(), []);
  const daypartId = resolveDaypartId(hour);
  const featuredMeta = FEATURED_BY_DAYPART[daypartId];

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
        {/* Clean Minimal Centered Headline */}
        <div className="text-center">
          <h2
            id="suasana-heading"
            className="font-display text-4xl sm:text-6xl font-normal tracking-tight text-charcoal leading-[1.04]"
          >
            Buka 24 jam.{' '}
            <span className="italic text-stone-ink">Di bawah ketapang.</span>
          </h2>
        </div>

        {/* Stacked 2-Band Architectural Bento */}
        <div className="mt-10 space-y-4">
          {/* BAND 1: Deep Espresso Frame -> Left Night Photo | Right Best Menu Right Now */}
          <div className="grid grid-cols-1 gap-3.5 rounded-[24px] bg-charcoal p-3.5 lg:grid-cols-12">
            {/* Top-Left: Nighttime Courtyard Atmosphere Photo */}
            <div className="relative overflow-hidden rounded-[18px] bg-charcoal lg:col-span-7 min-h-[280px] sm:min-h-[360px]">
              <img
                src="/images/kopi-loka/hero-night-courtyard.jpg"
                alt="Suasana malam KOPI LOKA yang buka 24 jam di bawah pepohonan ketapang bercahaya hangat"
                width={1600}
                height={900}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-charcoal/85 via-charcoal/25 to-transparent"
              />
              <div className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full bg-charcoal/85 px-3.5 py-2 text-xs font-medium text-white">
                <span className="h-2 w-2 rounded-full bg-ketapang-light" aria-hidden="true" />
                <span>Buka 24 Jam</span>
                <span className="text-white/45" aria-hidden="true">
                  &bull;
                </span>
                <span className="font-mono-tabular inline-flex items-center gap-1 text-white/85">
                  <Clock className="h-3 w-3" strokeWidth={1.75} aria-hidden="true" />
                  {formattedClock}
                </span>
              </div>
            </div>

            {/* Top-Right: Best Menu for This Hour + Direct Pesan CTA */}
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
          </div>

          {/* BAND 2: Lassie Burnt-Orange Frame -> Left "Bawa aku ke sana." | Right 3D Isometric Map */}
          <div className="grid grid-cols-1 gap-3.5 rounded-[24px] bg-lassie p-3.5 lg:grid-cols-12">
            {/* Bottom-Left: Editorial Direction Card */}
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

            {/* Bottom-Right: Interactive 3D Isometric Architectural Location Card */}
            <a
              href={BUSINESS_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Buka lokasi KOPI LOKA Pakembaran di Google Maps"
              className="group relative flex min-h-[300px] sm:min-h-[340px] flex-col justify-between overflow-hidden rounded-[18px] bg-paper p-5 lg:col-span-7"
            >
              {/* Subtle Architectural Map Plane with 3D Isometric Depth */}
              <div
                aria-hidden="true"
                className="absolute inset-0 flex items-center justify-center overflow-hidden"
                style={{ perspective: '900px' }}
              >
                <div
                  className="relative h-[320px] w-[460px] transition-transform duration-500 ease-out group-hover:[transform:rotateX(48deg)_rotateZ(-24deg)_scale(1.04)]"
                  style={{
                    transform: 'rotateX(52deg) rotateZ(-28deg)',
                    transformStyle: 'preserve-3d',
                  }}
                >
                  {/* Stylized Ground Plane + Purwokerto Utara Road Arteries */}
                  <svg
                    viewBox="0 0 460 320"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-full w-full"
                  >
                    {/* Base Map Blocks */}
                    <rect x="0" y="0" width="460" height="320" rx="20" fill="#EFECE5" />
                    <rect x="28" y="24" width="128" height="86" rx="12" fill="#E5E0D6" />
                    <rect x="184" y="24" width="136" height="86" rx="12" fill="#E5E0D6" />
                    <rect x="346" y="24" width="88" height="122" rx="12" fill="#E5E0D6" />
                    <rect x="28" y="144" width="128" height="148" rx="12" fill="#E5E0D6" />
                    <rect x="346" y="176" width="88" height="116" rx="12" fill="#E5E0D6" />

                    {/* Roads (Jl. HR Boenyamin & Pakembaran PCW access) */}
                    <path d="M 170 0 L 170 320" stroke="#FAF9F6" strokeWidth="18" />
                    <path d="M 0 128 L 460 128" stroke="#FAF9F6" strokeWidth="16" />
                    <path d="M 332 0 L 332 320" stroke="#FAF9F6" strokeWidth="14" />

                    {/* KOPI LOKA Courtyard Gravel Lot */}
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

                    {/* Ketapang Tree Canopy Circles */}
                    <circle cx="212" cy="176" r="20" fill="#74B881" fillOpacity="0.45" />
                    <circle cx="292" cy="174" r="18" fill="#74B881" fillOpacity="0.4" />
                    <circle cx="290" cy="258" r="22" fill="#74B881" fillOpacity="0.45" />
                    <circle cx="214" cy="260" r="16" fill="#74B881" fillOpacity="0.38" />

                    {/* 3D-feel White Pavilion Footprint */}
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

                    {/* Dashed Route Line from Jl. HR Boenyamin to KOPI LOKA */}
                    <path
                      d="M 170 16 L 170 128 L 252 128 L 252 184"
                      stroke="#C9490B"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeDasharray="6 6"
                    />
                  </svg>

                  {/* Elevated 3D Pin Floating Above the Pavilion */}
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

              {/* Top Landmark Chips */}
              <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full border border-hairline bg-white/95 px-3 py-1 text-xs font-medium text-charcoal shadow-xs">
                  Area PCW &bull; Dekat Unsoed
                </span>
                <span className="font-mono-tabular rounded-full border border-hairline bg-white/95 px-3 py-1 text-[11px] text-muted shadow-xs">
                  {BUSINESS_INFO.coordinates.display}
                </span>
              </div>

              {/* Bottom Floating Navigation Bar */}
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
          </div>
        </div>
      </div>
    </section>
  );
}
