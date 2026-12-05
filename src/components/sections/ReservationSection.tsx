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
    label: 'Outdoor Ketapang',
    helper: 'Kursi lipat sejuk, luas, cek cuaca saat hujan',
    photo: AREA_PHOTOS.outdoor,
  },
  {
    value: 'Indoor Hangat',
    label: 'Indoor Hangat',
    helper: 'Ruangan ber-AC nyaman, kapasitas terbatas',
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
      className="bg-paper py-16 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="max-w-xl">
          <p className="font-mono-tabular text-xs font-medium uppercase tracking-[0.14em] text-muted">
            Booking &amp; Tanya Spot
          </p>
          <h2
            id="reservasi-heading"
            className="mt-2 font-display text-4xl sm:text-5xl font-normal tracking-tight text-charcoal leading-[1.08]"
          >
            Datang rombongan?{' '}
            <span className="italic text-stone-ink">Tanya spot dulu.</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-stone-ink">
            Sore sampai malam halaman sering ramai dan ruang indoor terbatas. Pilih
            rencana datang di bawah untuk kirim ping singkat ke barista via WhatsApp.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Interactive Builder Card */}
          <div className="space-y-6 rounded-[16px] border border-hairline bg-white p-5 sm:p-7 lg:col-span-7">
            <div>
              <label
                htmlFor="ping-name"
                className="mb-1.5 block text-sm font-medium text-charcoal"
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
                className="min-h-[44px] w-full rounded-[10px] border border-control bg-paper px-3.5 text-base text-charcoal placeholder:text-muted focus:border-charcoal focus:bg-white"
              />
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <span className="mb-1.5 block text-sm font-medium text-charcoal">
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
                        className={`tactile-press min-h-[44px] rounded-full border text-sm font-medium ${
                          active
                            ? 'border-charcoal bg-charcoal text-white font-semibold'
                            : 'border-control bg-white text-charcoal hover:bg-sand'
                        }`}
                      >
                        {day}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <span className="mb-1.5 block text-sm font-medium text-charcoal">
                  Jumlah orang
                </span>
                <div className="flex min-h-[44px] items-center justify-between rounded-full border border-control bg-paper px-1.5">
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
                    className="tactile-press flex h-10 w-10 items-center justify-center rounded-full text-charcoal hover:bg-white disabled:opacity-35"
                  >
                    <Minus className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                  </button>
                  <span className="font-mono-tabular text-sm font-semibold text-charcoal">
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
                    className="tactile-press flex h-10 w-10 items-center justify-center rounded-full text-charcoal hover:bg-white disabled:opacity-35"
                  >
                    <Plus className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>

            <div>
              <label
                htmlFor="ping-time"
                className="mb-1.5 block text-sm font-medium text-charcoal"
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
                      className={`tactile-press font-mono-tabular min-h-[44px] rounded-full border px-4 text-sm font-medium ${
                        active
                          ? 'border-charcoal bg-charcoal text-white font-semibold'
                          : 'border-control bg-white text-charcoal hover:bg-sand'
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
                  className="font-mono-tabular min-h-[44px] rounded-full border border-control bg-paper px-3.5 text-base text-charcoal focus:border-charcoal focus:bg-white"
                />
              </div>
            </div>

            <div>
              <span className="mb-2 block text-sm font-medium text-charcoal">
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
                      className={`tactile-press flex flex-col overflow-hidden rounded-[12px] border text-left transition-colors ${
                        active
                          ? 'border-lassie ring-1 ring-lassie bg-paper'
                          : 'border-hairline bg-white hover:border-control'
                      }`}
                    >
                      {option.photo ? (
                        <div className="aspect-[16/9] w-full overflow-hidden bg-sand">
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
                        <div className="flex aspect-[16/9] w-full items-center justify-center bg-sand px-3 text-xs font-medium text-stone-ink">
                          Outdoor / Indoor
                        </div>
                      )}
                      <div className="p-3">
                        <span
                          className={`block text-xs font-semibold ${
                            active ? 'text-lassie-text' : 'text-charcoal'
                          }`}
                        >
                          {option.label}
                        </span>
                        <span className="mt-1 block text-[11px] leading-snug text-stone-ink">
                          {option.helper}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label
                htmlFor="ping-note"
                className="mb-1.5 block text-sm font-medium text-charcoal"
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
                className="min-h-[44px] w-full rounded-[10px] border border-control bg-paper px-3.5 text-base text-charcoal placeholder:text-muted focus:border-charcoal focus:bg-white"
              />
            </div>
          </div>

          {/* Live WhatsApp Preview Card */}
          <div className="rounded-[16px] border border-hairline bg-sand p-5 sm:p-6 lg:col-span-5 lg:sticky lg:top-24">
            <div className="flex items-center justify-between gap-2 pb-3">
              <span className="font-mono-tabular text-xs font-medium uppercase tracking-[0.12em] text-muted">
                Pratinjau WhatsApp
              </span>
              <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-medium text-ketapang">
                Siap kirim
              </span>
            </div>

            <pre className="whitespace-pre-wrap break-words rounded-[12px] border border-hairline bg-white p-4 font-sans text-sm leading-relaxed text-charcoal">
              {previewMessage}
            </pre>

            <div className="mt-5 flex flex-col gap-2.5">
              <ButtonLink
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
                className="w-full min-h-[48px]"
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
