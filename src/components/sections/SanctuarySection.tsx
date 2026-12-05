import { useState } from 'react';
import { ChevronLeft, ChevronRight, MapPin } from 'lucide-react';
import {
  BUSINESS_INFO,
  DAYPARTS,
  PRACTICAL_FACTS,
  SANCTUARY_GALLERY,
} from '../../data/kopiLoka';
import { getWibTimeParts, resolveDaypartId } from '../../utils/timeOfDay';
import { ButtonLink } from '../ui/Button';

/**
 * Asymmetric 40/60 editorial space & hours showcase inspired by Little Amps Coffee (Mobbin),
 * paired with an honest practical field ledger for KOPI LOKA's 24-hour Ketapang courtyard.
 */
export function SanctuarySection() {
  const [slideIndex, setSlideIndex] = useState(0);
  const [selectedDaypartId, setSelectedDaypartId] = useState(() =>
    resolveDaypartId(getWibTimeParts().hour)
  );

  const currentSlide = SANCTUARY_GALLERY[slideIndex];
  const currentDaypart =
    DAYPARTS.find((d) => d.id === selectedDaypartId) ?? DAYPARTS[2];

  const handlePrev = () => {
    setSlideIndex((prev) =>
      prev === 0 ? SANCTUARY_GALLERY.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setSlideIndex((prev) =>
      prev === SANCTUARY_GALLERY.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <section
      id="suasana"
      aria-labelledby="suasana-heading"
      className="border-t border-subtle bg-roast py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Band A: Asymmetric Editorial Split (42% info rail / 58% real architectural photo carousel) */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          <div className="lg:col-span-5">
            <h2
              id="suasana-heading"
              className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-stucco"
            >
              24 Jam di Bawah Pohon Ketapang
            </h2>

            <p className="mt-3 text-sm font-medium text-tungsten-soft">
              {BUSINESS_INFO.shortLocation}, Purwokerto Utara
            </p>

            <p className="font-mono-tabular mt-1.5 text-xs text-crema">
              {BUSINESS_INFO.hoursShort} &bull; {BUSINESS_INFO.coordinates.display}
            </p>

            {/* Interactive 4-Slot 24-Hour Rhythm Tabs */}
            <div className="mt-7">
              <p className="text-xs font-medium uppercase tracking-[0.1em] text-muted">
                Ritme Suasana Sepanjang Hari
              </p>
              <div
                role="tablist"
                aria-label="Ritme suasana 24 jam KOPI LOKA"
                className="mt-2.5 grid grid-cols-2 gap-2"
              >
                {DAYPARTS.map((daypart) => {
                  const active = daypart.id === selectedDaypartId;
                  return (
                    <button
                      key={daypart.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSelectedDaypartId(daypart.id)}
                      className={`tactile-press min-h-[44px] rounded-[8px] border px-3 py-2 text-left transition-colors ${
                        active
                          ? 'border-tungsten bg-charcoal text-stucco'
                          : 'border-subtle bg-espresso/60 text-crema hover:border-control hover:text-stucco'
                      }`}
                    >
                      <span className="block text-xs font-semibold leading-tight">
                        {daypart.id === 'pagi'
                          ? 'Pagi'
                          : daypart.id === 'siang'
                            ? 'Siang'
                            : daypart.id === 'malam'
                              ? 'Sore - Malam'
                              : 'Dini Hari'}
                      </span>
                      <span className="font-mono-tabular mt-0.5 block text-[11px] text-muted">
                        {daypart.hoursLabel.replace(' WIB', '')}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 rounded-[10px] border border-subtle bg-espresso/75 p-4">
                <p className="text-sm font-semibold text-stucco">
                  {currentDaypart.label}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-crema">
                  {currentDaypart.vibeNote}
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <ButtonLink
                href={BUSINESS_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
              >
                <MapPin className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                Buka Google Maps
              </ButtonLink>
              <ButtonLink href="#reservasi" variant="secondary">
                Tanya Spot Duduk
              </ButtonLink>
            </div>
          </div>

          {/* Right Stage: Editorial Photo Carousel with 01 / 04 Counter */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-[14px] border border-subtle bg-espresso">
              <div className="relative aspect-[4/3] w-full bg-charcoal">
                <img
                  key={currentSlide.id}
                  src={currentSlide.src}
                  alt={currentSlide.alt}
                  width={currentSlide.width}
                  height={currentSlide.height}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />

                {/* Bottom dark scrim for clean counter legibility */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-espresso/90 via-espresso/40 to-transparent"
                />

                <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-4">
                  <span className="rounded-full bg-espresso/85 px-3 py-1.5 text-xs font-medium text-stucco">
                    {currentSlide.tag}
                  </span>

                  <div className="flex items-center gap-2">
                    <span className="font-mono-tabular rounded-[8px] bg-espresso/85 px-2.5 py-1.5 text-xs text-stucco">
                      {String(slideIndex + 1).padStart(2, '0')} /{' '}
                      {String(SANCTUARY_GALLERY.length).padStart(2, '0')}
                    </span>
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Foto suasana sebelumnya"
                      className="tactile-press flex h-11 w-11 items-center justify-center rounded-[8px] border border-control bg-espresso/90 text-stucco hover:border-tungsten"
                    >
                      <ChevronLeft className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Foto suasana berikutnya"
                      className="tactile-press flex h-11 w-11 items-center justify-center rounded-[8px] border border-control bg-espresso/90 text-stucco hover:border-tungsten"
                    >
                      <ChevronRight className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>

              <div className="border-t border-subtle px-5 py-4">
                <p className="text-sm leading-relaxed text-crema">
                  {currentSlide.caption}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Band B: Honest Practical Field Ledger */}
        <div className="mt-14 border-t border-subtle pt-12">
          <div className="mb-6 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
            <h3 className="font-display text-2xl font-medium text-stucco">
              Catatan Lapangan Sebelum Berangkat
            </h3>
            <p className="text-xs text-muted">
              Info jujur sesuai kondisi nyata di area PCW Pakembaran
            </p>
          </div>

          <dl className="grid grid-cols-1 gap-x-10 gap-y-6 md:grid-cols-2">
            {PRACTICAL_FACTS.map((fact) => (
              <div
                key={fact.id}
                className="border-t border-subtle pt-4"
              >
                <dt className="flex flex-wrap items-center gap-2 text-sm font-semibold text-stucco">
                  <span>{fact.title}</span>
                  {fact.isFieldVisitPending && (
                    <span className="rounded-full border border-control px-2.5 py-0.5 text-[11px] font-medium text-tungsten-soft">
                      Konfirmasi di lokasi
                    </span>
                  )}
                </dt>
                <dd className="mt-1.5 text-sm leading-relaxed text-crema">
                  {fact.detail}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
