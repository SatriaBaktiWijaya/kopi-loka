import { useState } from 'react';
import { ChevronLeft, ChevronRight, MapPin } from 'lucide-react';
import {
  BUSINESS_INFO,
  DAYPARTS,
  PRACTICAL_FACTS,
  SANCTUARY_GALLERY,
} from '../../data/kopiLoka';
import { getWibTimeParts, resolveDaypartId } from '../../utils/timeOfDay';

/**
 * Light warm-sand (#F2EFE9) asymmetric 42/58 showcase inspired by Little Amps Coffee (Mobbin),
 * paired with Lassie Newsreader Serif + Italic headline and honest field ledger.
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
      className="border-y border-hairline bg-sand py-16 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Left Narrative Rail */}
          <div className="lg:col-span-5">
            <p className="font-mono-tabular text-xs font-medium uppercase tracking-[0.14em] text-muted">
              {BUSINESS_INFO.shortLocation} &bull; {BUSINESS_INFO.hoursShort}
            </p>
            <h2
              id="suasana-heading"
              className="mt-2 font-display text-4xl sm:text-5xl font-normal tracking-tight text-charcoal leading-[1.08]"
            >
              Buka 24 jam.{' '}
              <span className="italic text-stone-ink">Di bawah ketapang.</span>
            </h2>

            {/* 4-Slot WIB Mood Strip */}
            <div className="mt-7">
              <div
                role="tablist"
                aria-label="Ritme suasana 24 jam KOPI LOKA"
                className="grid grid-cols-2 gap-2"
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
                      className={`tactile-press min-h-[44px] rounded-[10px] border px-3 py-2 text-left transition-colors ${
                        active
                          ? 'border-charcoal bg-white text-charcoal shadow-xs'
                          : 'border-hairline bg-paper/70 text-stone-ink hover:border-control hover:text-charcoal'
                      }`}
                    >
                      <span className="flex items-center gap-1.5 text-xs font-semibold leading-tight">
                        {active && (
                          <span
                            className="h-1.5 w-1.5 rounded-full bg-lassie"
                            aria-hidden="true"
                          />
                        )}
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

              <div className="mt-4 rounded-[12px] border border-hairline bg-white p-4">
                <p className="text-sm font-semibold text-charcoal">
                  {currentDaypart.label}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-stone-ink">
                  {currentDaypart.vibeNote}
                </p>
              </div>
            </div>

            <a
              href={BUSINESS_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-lassie-text underline-offset-4 hover:underline"
            >
              <MapPin className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              Buka Rute Google Maps ({BUSINESS_INFO.plusCode})
            </a>
          </div>

          {/* Right Real KOPI LOKA Photo Carousel */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-[16px] border border-hairline bg-white">
              <div className="relative aspect-[4/3] w-full bg-paper">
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

                <div className="absolute right-3 bottom-3 flex items-center gap-1.5">
                  <span className="font-mono-tabular rounded-full bg-white/95 px-3 py-1.5 text-xs font-medium text-charcoal shadow-sm">
                    {String(slideIndex + 1).padStart(2, '0')} /{' '}
                    {String(SANCTUARY_GALLERY.length).padStart(2, '0')}
                  </span>
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Foto suasana sebelumnya"
                    className="tactile-press flex h-11 w-11 items-center justify-center rounded-full border border-hairline bg-white/95 text-charcoal shadow-sm hover:border-charcoal"
                  >
                    <ChevronLeft className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Foto suasana berikutnya"
                    className="tactile-press flex h-11 w-11 items-center justify-center rounded-full border border-hairline bg-white/95 text-charcoal shadow-sm hover:border-charcoal"
                  >
                    <ChevronRight className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="flex flex-col gap-1 border-t border-hairline px-5 py-4 sm:flex-row sm:items-baseline sm:justify-between">
                <p className="text-sm text-stone-ink">{currentSlide.caption}</p>
                <span className="shrink-0 text-xs font-medium text-muted">
                  {currentSlide.tag}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Band B: Honest 2-Column Practical Field Ledger */}
        <div className="mt-14 border-t border-hairline pt-10">
          <div className="mb-6 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
            <h3 className="font-display text-2xl font-normal text-charcoal">
              Info praktis sebelum berangkat
            </h3>
            <p className="text-xs text-muted">
              Catatan jujur sesuai kondisi nyata di area PCW Pakembaran
            </p>
          </div>

          <dl className="grid grid-cols-1 gap-x-10 gap-y-6 md:grid-cols-2">
            {PRACTICAL_FACTS.map((fact) => (
              <div key={fact.id} className="border-t border-hairline pt-4">
                <dt className="flex flex-wrap items-center gap-2 text-sm font-semibold text-charcoal">
                  <span>{fact.title}</span>
                  {fact.isFieldVisitPending && (
                    <span className="rounded-full border border-control bg-white px-2.5 py-0.5 text-[11px] font-medium text-stone-ink">
                      Konfirmasi di lokasi
                    </span>
                  )}
                </dt>
                <dd className="mt-1.5 text-sm leading-relaxed text-stone-ink">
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
