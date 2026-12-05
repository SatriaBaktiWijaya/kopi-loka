import { useMemo, useState } from 'react';
import { Check, Copy, MessageCircle, Minus, Plus } from 'lucide-react';
import { AREA_PHOTOS } from '../../data/kopiLoka';
import type { SeatingArea, SpotPingDetails } from '../../types/kopiLoka';
import { buildWhatsAppUrl, formatSpotPingMessage } from '../../utils/whatsapp';
import { Button, ButtonLink } from '../ui/Button';

const TIME_PRESETS = ['07:30', '16:00', '21:00', '23:00', '01:00'] as const;

const AREA_OPTIONS: {
  value: SeatingArea;
  label: string;
  helper: string;
  photo?: (typeof AREA_PHOTOS)['outdoor'] | (typeof AREA_PHOTOS)['indoor'];
}[] = [
  {
    value: 'Outdoor Bawah Ketapang',
    label: 'Outdoor Bawah Ketapang',
    helper: 'Kursi lipat sejuk, luas, cek cuaca saat hujan',
    photo: AREA_PHOTOS.outdoor,
  },
  {
    value: 'Indoor Hangat',
    label: 'Indoor Hangat',
    helper: 'Ruangan nyaman ber-AC, kapasitas terbatas',
    photo: AREA_PHOTOS.indoor,
  },
  {
    value: 'Bebas (Mana Saja)',
    label: 'Bebas (Mana Saja)',
    helper: 'Mengikuti spot paling nyaman yang tersedia',
  },
];

export function ReservationSection() {
  const [form, setForm] = useState<SpotPingDetails>({
    customerName: '',
    dayLabel: 'Hari ini',
    arrivalTime: '23:00',
    guestCount: 4,
    preferredArea: 'Outdoor Bawah Ketapang',
    purposeNote: '',
  });
  const [copied, setCopied] = useState(false);

  const previewMessage = useMemo(() => formatSpotPingMessage(form), [form]);
  const whatsappUrl = useMemo(() => buildWhatsAppUrl(previewMessage), [previewMessage]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(previewMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="reservasi"
      aria-labelledby="reservasi-heading"
      className="border-t border-subtle bg-espresso py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="font-mono-tabular text-xs font-medium uppercase tracking-[0.12em] text-tungsten-soft">
            Nongkrong &amp; Nugas Ping
          </p>
          <h2
            id="reservasi-heading"
            className="mt-2 font-display text-3xl sm:text-4xl font-medium tracking-tight text-stucco"
          >
            Mau Datang Rombongan atau Tengah Malam?
          </h2>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-crema">
            Sore sampai malam KOPI LOKA sering ramai, dan ruang indoor kapasitasnya
            terbatas. Pilih jam kedatangan dan jumlah orang di bawah untuk langsung
            menanyakan ketersediaan spot ke barista lewat WhatsApp.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Interactive Builder Controls */}
          <div className="space-y-6 rounded-[14px] border border-subtle bg-roast p-5 sm:p-6 lg:col-span-7">
            {/* Customer Name */}
            <div>
              <label
                htmlFor="ping-name"
                className="mb-1.5 block text-sm font-medium text-stucco"
              >
                Nama panggilan
              </label>
              <input
                id="ping-name"
                type="text"
                value={form.customerName}
                onChange={(event) =>
                  setForm((prev) => ({ ...prev, customerName: event.target.value }))
                }
                placeholder="Nama kamu (opsional)"
                autoComplete="given-name"
                className="min-h-[44px] w-full rounded-[8px] border border-control bg-charcoal px-3.5 text-base text-stucco placeholder:text-muted focus:border-tungsten"
              />
            </div>

            {/* Day + Guest Count Row */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <span className="mb-1.5 block text-sm font-medium text-stucco">
                  Hari kedatangan
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {(['Hari ini', 'Besok'] as const).map((day) => {
                    const active = form.dayLabel === day;
                    return (
                      <button
                        key={day}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setForm((prev) => ({ ...prev, dayLabel: day }))}
                        className={`tactile-press min-h-[44px] rounded-[8px] border text-sm font-medium ${
                          active
                            ? 'border-tungsten bg-tungsten text-espresso font-semibold'
                            : 'border-control bg-charcoal text-stucco hover:border-tungsten-soft'
                        }`}
                      >
                        {day}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <span className="mb-1.5 block text-sm font-medium text-stucco">
                  Jumlah orang
                </span>
                <div className="flex min-h-[44px] items-center justify-between rounded-[8px] border border-control bg-charcoal px-2">
                  <button
                    type="button"
                    onClick={() =>
                      setForm((prev) => ({
                        ...prev,
                        guestCount: Math.max(1, prev.guestCount - 1),
                      }))
                    }
                    disabled={form.guestCount <= 1}
                    aria-label="Kurangi jumlah orang"
                    className="tactile-press flex h-10 w-10 items-center justify-center rounded-[6px] text-stucco hover:bg-roast disabled:opacity-35"
                  >
                    <Minus className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                  </button>
                  <span className="font-mono-tabular text-base font-semibold text-stucco">
                    {form.guestCount} orang
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setForm((prev) => ({
                        ...prev,
                        guestCount: Math.min(16, prev.guestCount + 1),
                      }))
                    }
                    disabled={form.guestCount >= 16}
                    aria-label="Tambah jumlah orang"
                    className="tactile-press flex h-10 w-10 items-center justify-center rounded-[6px] text-stucco hover:bg-roast disabled:opacity-35"
                  >
                    <Plus className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>

            {/* Arrival Time Presets + Custom Time Input */}
            <div>
              <label
                htmlFor="ping-time"
                className="mb-1.5 block text-sm font-medium text-stucco"
              >
                Perkiraan jam datang (WIB)
              </label>
              <div className="flex flex-wrap gap-2">
                {TIME_PRESETS.map((preset) => {
                  const active = form.arrivalTime === preset;
                  return (
                    <button
                      key={preset}
                      type="button"
                      aria-pressed={active}
                      onClick={() =>
                        setForm((prev) => ({ ...prev, arrivalTime: preset }))
                      }
                      className={`tactile-press font-mono-tabular min-h-[44px] rounded-[8px] border px-3.5 text-sm font-medium ${
                        active
                          ? 'border-tungsten bg-tungsten text-espresso font-semibold'
                          : 'border-control bg-charcoal text-stucco hover:border-tungsten-soft'
                      }`}
                    >
                      {preset}
                    </button>
                  );
                })}
                <input
                  id="ping-time"
                  type="time"
                  value={form.arrivalTime}
                  onChange={(event) =>
                    setForm((prev) => ({
                      ...prev,
                      arrivalTime: event.target.value || '23:00',
                    }))
                  }
                  aria-label="Pilih jam kedatangan kustom"
                  className="font-mono-tabular min-h-[44px] rounded-[8px] border border-control bg-charcoal px-3 text-base text-stucco focus:border-tungsten"
                />
              </div>
            </div>

            {/* Area Selection with Real KOPI LOKA Thumbnails */}
            <div>
              <span className="mb-2 block text-sm font-medium text-stucco">
                Pilihan area duduk
              </span>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {AREA_OPTIONS.map((option) => {
                  const active = form.preferredArea === option.value;
                  return (
                    <button
                      key={option.value}
                      type="button"
                      aria-pressed={active}
                      onClick={() =>
                        setForm((prev) => ({ ...prev, preferredArea: option.value }))
                      }
                      className={`tactile-press flex flex-col overflow-hidden rounded-[10px] border text-left transition-colors ${
                        active
                          ? 'border-tungsten bg-charcoal'
                          : 'border-subtle bg-espresso/60 hover:border-control'
                      }`}
                    >
                      {option.photo ? (
                        <div className="aspect-[16/9] w-full overflow-hidden bg-charcoal">
                          <img
                            src={option.photo.src}
                            alt={option.photo.alt}
                            width={option.photo.width}
                            height={option.photo.height}
                            loading="lazy"
                            decoding="async"
                            className="h-full w-full object-cover"
                          />
                        </div>
                      ) : (
                        <div className="flex aspect-[16/9] w-full items-center justify-center bg-charcoal px-3 text-xs font-medium text-crema">
                          Outdoor / Indoor
                        </div>
                      )}
                      <div className="p-3">
                        <span
                          className={`block text-xs font-semibold ${
                            active ? 'text-tungsten-soft' : 'text-stucco'
                          }`}
                        >
                          {option.label}
                        </span>
                        <span className="mt-1 block text-[11px] leading-snug text-crema">
                          {option.helper}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Optional Note */}
            <div>
              <label
                htmlFor="ping-note"
                className="mb-1.5 block text-sm font-medium text-stucco"
              >
                Catatan singkat (opsional)
              </label>
              <input
                id="ping-note"
                type="text"
                value={form.purposeNote}
                onChange={(event) =>
                  setForm((prev) => ({ ...prev, purposeNote: event.target.value }))
                }
                placeholder="Contoh: Bawa laptop buat nugas, habis gym di seberang..."
                className="min-h-[44px] w-full rounded-[8px] border border-control bg-charcoal px-3.5 text-base text-stucco placeholder:text-muted focus:border-tungsten"
              />
            </div>
          </div>

          {/* Live WhatsApp Message Preview Ticket */}
          <div className="rounded-[14px] border border-subtle bg-roast p-5 sm:p-6 lg:col-span-5 lg:sticky lg:top-24">
            <div className="flex items-center justify-between gap-2 border-b border-subtle pb-3">
              <span className="text-xs font-semibold uppercase tracking-[0.1em] text-tungsten-soft">
                Pratinjau Pesan WhatsApp
              </span>
              <span className="font-mono-tabular text-xs text-muted">
                Siap kirim
              </span>
            </div>

            <pre className="mt-4 whitespace-pre-wrap break-words rounded-[10px] border border-subtle bg-espresso p-4 font-sans text-sm leading-relaxed text-stucco">
              {previewMessage}
            </pre>

            <div className="mt-5 flex flex-col gap-2.5">
              <ButtonLink
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
                className="w-full"
              >
                <MessageCircle className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                Tanya Ketersediaan via WhatsApp
              </ButtonLink>

              <Button variant="secondary" onClick={handleCopy} className="w-full">
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-ketapang" strokeWidth={2} aria-hidden="true" />
                    Pesan Tersalin
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                    Salin Teks Pesan
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
