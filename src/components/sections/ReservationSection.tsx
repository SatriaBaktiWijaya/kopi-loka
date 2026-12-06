import { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Coffee,
  Copy,
  MessageCircle,
  Minus,
  Moon,
  Plus,
  Sun,
  Sunset,
} from 'lucide-react';
import { AREA_PHOTOS, BUSINESS_INFO } from '../../data/kopiLoka';
import type { SeatingArea, SpotPingDetails } from '../../types/kopiLoka';
import { buildWhatsAppUrl, formatSpotPingMessage } from '../../utils/whatsapp';
import { LokaCupMascot, type MascotMood } from '../booking/LokaCupMascot';
import { BottomSheet } from '../ui/BottomSheet';
import { Button, ButtonLink } from '../ui/Button';

const WEEKDAYS = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'] as const;

const MONTHS_ID = [
  'Januari',
  'Februari',
  'Maret',
  'April',
  'Mei',
  'Juni',
  'Juli',
  'Agustus',
  'September',
  'Oktober',
  'November',
  'Desember',
] as const;

const DAYS_SHORT_ID = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'] as const;

interface TimeSlotOption {
  time: string;
  tag: string;
  mood: MascotMood;
}

const TIME_SLOTS_24H: TimeSlotOption[] = [
  { time: '07:30', tag: 'Habis gym', mood: 'morning' },
  { time: '10:00', tag: 'Ngopi pagi', mood: 'morning' },
  { time: '13:30', tag: 'Siang teduh', mood: 'day' },
  { time: '16:30', tag: 'Sore santai', mood: 'evening' },
  { time: '19:30', tag: 'Nongkrong', mood: 'evening' },
  { time: '21:30', tag: 'Malam ramai', mood: 'evening' },
  { time: '23:00', tag: 'Nugas malam', mood: 'midnight' },
  { time: '01:00', tag: 'Dini hari', mood: 'midnight' },
];

const AREA_OPTIONS: {
  value: SeatingArea;
  label: string;
  helper: string;
  photo?: (typeof AREA_PHOTOS)['outdoor'] | (typeof AREA_PHOTOS)['indoor'];
}[] = [
  {
    value: 'Outdoor Bawah Ketapang',
    label: 'Outdoor Ketapang',
    helper: 'Kursi lipat sejuk di bawah pohon',
    photo: AREA_PHOTOS.outdoor,
  },
  {
    value: 'Indoor Hangat',
    label: 'Indoor Hangat',
    helper: 'Ruang ber-AC, kapasitas terbatas',
    photo: AREA_PHOTOS.indoor,
  },
  {
    value: 'Bebas (Mana Saja)',
    label: 'Bebas',
    helper: 'Spot terbaik yang tersedia',
  },
];

function startOfDay(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function isSameDay(a: Date, b: Date): boolean {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

function formatReadableDateLabel(date: Date, today: Date): string {
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);

  const shortDate = `${DAYS_SHORT_ID[date.getDay()]}, ${date.getDate()} ${MONTHS_ID[date.getMonth()].slice(0, 3)}`;
  if (isSameDay(date, today)) return `Hari ini (${shortDate})`;
  if (isSameDay(date, tomorrow)) return `Besok (${shortDate})`;
  return shortDate;
}

function getMonthGrid(year: number, month: number): (Date | null)[] {
  const firstDay = new Date(year, month, 1);
  // Convert Sunday=0..Saturday=6 into Monday=0..Sunday=6
  const startOffset = (firstDay.getDay() + 6) % 7;
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const cells: (Date | null)[] = [];
  for (let i = 0; i < startOffset; i += 1) cells.push(null);
  for (let d = 1; d <= daysInMonth; d += 1) cells.push(new Date(year, month, d));
  return cells;
}

function getMascotSpeech(mood: MascotMood, hoveredDayNum: number | null): string {
  if (hoveredDayNum !== null) {
    return `Tanggal ${hoveredDayNum}? Kursi lipat siap digelar.`;
  }
  switch (mood) {
    case 'morning':
      return 'Pagi segar habis olahraga, es kopi langsung siap.';
    case 'day':
      return 'Siang adem di bawah ketapang, enak buat rehat.';
    case 'evening':
      return 'Jam ramai nongkrong, pas banget kabarin dulu.';
    case 'midnight':
      return 'Mode nugas larut malam? Tenang, buka 24 jam.';
    case 'excited':
      return 'Siap! Tinggal konfirmasi detail di popup ya.';
    default:
      return 'Pilih tanggal & jam datangmu, nanti muncul popup konfirmasi.';
  }
}

/**
 * Cal.com-inspired interactive Booking Calendar with playful hover micro-animations
 * and a clean confirmation BottomSheet popup when a time slot is chosen.
 */
export function ReservationSection() {
  const prefersReducedMotion = useReducedMotion();
  const today = useMemo(() => startOfDay(new Date()), []);

  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth());
  const [selectedDate, setSelectedDate] = useState<Date>(today);
  const [hoveredDateKey, setHoveredDateKey] = useState<string | null>(null);
  const [hoveredDayNum, setHoveredDayNum] = useState<number | null>(null);
  const [mascotMood, setMascotMood] = useState<MascotMood>('idle');

  const [modalOpen, setModalOpen] = useState(false);
  const [showCustomTime, setShowCustomTime] = useState(false);
  const [customTime, setCustomTime] = useState('22:00');
  const [showPreview, setShowPreview] = useState(false);
  const [copied, setCopied] = useState(false);

  const [details, setDetails] = useState<SpotPingDetails>({
    customerName: '',
    dayLabel: formatReadableDateLabel(today, today),
    arrivalTime: '21:30',
    guestCount: 4,
    preferredArea: 'Outdoor Bawah Ketapang',
    purposeNote: '',
  });

  const calendarCells = useMemo(
    () => getMonthGrid(viewYear, viewMonth),
    [viewYear, viewMonth]
  );

  const canGoPrevMonth =
    viewYear > today.getFullYear() ||
    (viewYear === today.getFullYear() && viewMonth > today.getMonth());

  const handlePrevMonth = () => {
    if (!canGoPrevMonth) return;
    if (viewMonth === 0) {
      setViewYear((y) => y - 1);
      setViewMonth(11);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    if (viewMonth === 11) {
      setViewYear((y) => y + 1);
      setViewMonth(0);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const handleSelectDate = (date: Date) => {
    setSelectedDate(date);
    setMascotMood('excited');
    setDetails((prev) => ({
      ...prev,
      dayLabel: formatReadableDateLabel(date, today),
    }));
  };

  const handlePickTimeSlot = (time: string) => {
    setMascotMood('excited');
    setDetails((prev) => ({
      ...prev,
      dayLabel: formatReadableDateLabel(selectedDate, today),
      arrivalTime: time,
    }));
    setModalOpen(true);
  };

  const selectedDateHeader = `${DAYS_SHORT_ID[selectedDate.getDay()]} ${selectedDate.getDate()} ${MONTHS_ID[selectedDate.getMonth()].slice(0, 3)}`;
  const previewMessage = useMemo(() => formatSpotPingMessage(details), [details]);
  const whatsappUrl = useMemo(
    () => buildWhatsAppUrl(previewMessage, BUSINESS_INFO.whatsapp.bookingNumber),
    [previewMessage]
  );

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
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          {/* Left Column: Clean Editorial Intro + Cute Reactive KOPI LOKA Mascot */}
          <div className="lg:col-span-5">
            <h2
              id="reservasi-heading"
              className="font-display text-4xl sm:text-5xl font-normal tracking-tight text-charcoal leading-[1.06]"
            >
              Amankan spotmu.{' '}
              <span className="italic text-stone-ink">Pilih tanggal &amp; jam.</span>
            </h2>

            <p className="mt-4 text-sm sm:text-base leading-relaxed text-stone-ink">
              Pilih hari dan jam kedatangan langsung di kalender, lalu konfirmasi jumlah
              orang lewat popup singkat menuju WhatsApp barista.
            </p>

            {/* Cute Interactive KOPI LOKA Mascot Speech Card */}
            <div className="mt-7 flex items-center gap-4 rounded-[18px] border border-hairline bg-white p-4 shadow-xs">
              <LokaCupMascot mood={mascotMood} className="shrink-0" />
              <div className="min-w-0">
                <p className="text-xs font-semibold text-lassie-text">Barista LOKA</p>
                <AnimatePresence mode="wait">
                  <motion.p
                    key={`${mascotMood}-${hoveredDayNum ?? 'none'}`}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
                    transition={{ duration: 0.16 }}
                    className="mt-0.5 text-sm leading-snug text-charcoal"
                  >
                    {getMascotSpeech(mascotMood, hoveredDayNum)}
                  </motion.p>
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* Right Column: Cal.com-Style Interactive Split Calendar + 24H Time Slots */}
          <div className="overflow-hidden rounded-[22px] border border-hairline bg-white shadow-[0_18px_44px_-18px_rgba(23,22,20,0.14)] lg:col-span-7">
            <div className="grid grid-cols-1 divide-y divide-hairline sm:grid-cols-12 sm:divide-x sm:divide-y-0">
              {/* Calendar Panel */}
              <div className="p-3.5 sm:p-5 sm:col-span-7">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-base font-semibold text-charcoal">
                    {MONTHS_ID[viewMonth]}{' '}
                    <span className="font-normal text-muted">{viewYear}</span>
                  </h3>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={handlePrevMonth}
                      disabled={!canGoPrevMonth}
                      aria-label="Bulan sebelumnya"
                      className="tactile-press flex h-10 w-10 items-center justify-center rounded-full text-charcoal hover:bg-sand disabled:opacity-30"
                    >
                      <ChevronLeft className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNextMonth}
                      aria-label="Bulan berikutnya"
                      className="tactile-press flex h-10 w-10 items-center justify-center rounded-full text-charcoal hover:bg-sand"
                    >
                      <ChevronRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                    </button>
                  </div>
                </div>

                {/* Weekday Headers */}
                <div className="mt-4 grid grid-cols-7 text-center text-[11px] font-semibold text-muted">
                  {WEEKDAYS.map((day) => (
                    <span key={day} className="py-1.5">
                      {day}
                    </span>
                  ))}
                </div>

                {/* Interactive Date Cells with Playful Spring Tilt & Gliding Cute Cup Badge */}
                <div
                  className="mt-1 grid grid-cols-7 gap-1"
                  onPointerLeave={() => {
                    setHoveredDateKey(null);
                    setHoveredDayNum(null);
                    setMascotMood('idle');
                  }}
                >
                  {calendarCells.map((date, idx) => {
                    if (!date) {
                      return <span key={`empty-${idx}`} className="h-11" aria-hidden="true" />;
                    }

                    const key = `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;
                    const isPast = date.getTime() < today.getTime();
                    const isSelected = isSameDay(date, selectedDate);
                    const isToday = isSameDay(date, today);
                    const isHovered = hoveredDateKey === key && !isPast;
                    // Alternate playful tiny tilt per date cell
                    const hoverTilt = date.getDate() % 2 === 0 ? -4 : 4;

                    return (
                      <motion.button
                        key={key}
                        type="button"
                        disabled={isPast}
                        onClick={() => handleSelectDate(date)}
                        onPointerEnter={(event) => {
                          if (event.pointerType !== 'mouse' || isPast) return;
                          setHoveredDateKey(key);
                          setHoveredDayNum(date.getDate());
                          setMascotMood('day');
                        }}
                        whileHover={
                          !isPast && !prefersReducedMotion
                            ? { scale: 1.09, rotate: hoverTilt, y: -2 }
                            : undefined
                        }
                        whileTap={!isPast ? { scale: 0.93 } : undefined}
                        transition={{ type: 'spring', stiffness: 460, damping: 22 }}
                        aria-label={`Pilih tanggal ${date.getDate()} ${MONTHS_ID[date.getMonth()]} ${date.getFullYear()}`}
                        aria-pressed={isSelected}
                        className={`relative flex h-11 w-full flex-col items-center justify-center rounded-[12px] text-sm font-medium transition-colors ${
                          isPast
                            ? 'text-hairline'
                            : isSelected
                              ? 'bg-charcoal text-white font-semibold shadow-sm'
                              : isHovered
                                ? 'bg-sand text-charcoal font-semibold'
                                : 'text-charcoal hover:bg-sand/70'
                        }`}
                      >
                        {/* Cute tiny gliding cup peek badge on desktop hover */}
                        {isHovered && !isSelected && !prefersReducedMotion && (
                          <motion.span
                            layoutId="calendar-cute-cup"
                            transition={{ type: 'spring', stiffness: 500, damping: 28 }}
                            className="pointer-events-none absolute -top-2.5 right-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-lassie text-white shadow-sm"
                            aria-hidden="true"
                          >
                            <Coffee className="h-3 w-3" strokeWidth={2.2} />
                          </motion.span>
                        )}

                        <span className="font-mono-tabular leading-none">
                          {date.getDate()}
                        </span>

                        {isToday && (
                          <span
                            className={`mt-1 h-1 w-1 rounded-full ${
                              isSelected ? 'bg-lassie-vivid' : 'bg-lassie'
                            }`}
                            aria-hidden="true"
                          />
                        )}
                      </motion.button>
                    );
                  })}
                </div>
              </div>

              {/* 24-Hour Time Slot Panel (2-col grid on mobile so no nested scroll trap) */}
              <div className="flex flex-col p-4 sm:p-5 sm:col-span-5 bg-paper/45">
                <div className="flex items-center justify-between gap-2 pb-3">
                  <span className="text-sm font-semibold text-charcoal">
                    {selectedDateHeader}
                  </span>
                  <span className="rounded-full bg-sand px-2.5 py-0.5 text-[11px] font-medium text-stone-ink">
                    24 Jam WIB
                  </span>
                </div>

                <div
                  className="grid grid-cols-2 gap-2 sm:flex sm:max-h-[308px] sm:flex-col sm:overflow-y-auto sm:pr-0.5"
                  style={{ overscrollBehavior: 'contain' }}
                >
                  {TIME_SLOTS_24H.map((slot) => (
                    <motion.button
                      key={slot.time}
                      type="button"
                      onClick={() => handlePickTimeSlot(slot.time)}
                      onPointerEnter={(event) => {
                        if (event.pointerType !== 'mouse') return;
                        setHoveredDayNum(null);
                        setMascotMood(slot.mood);
                      }}
                      onPointerLeave={() => setMascotMood('idle')}
                      whileHover={prefersReducedMotion ? undefined : { x: 3 }}
                      whileTap={{ scale: 0.97 }}
                      transition={{ type: 'spring', stiffness: 450, damping: 28 }}
                      className="group flex min-h-[44px] w-full flex-col items-start justify-center gap-0.5 rounded-[12px] border border-hairline bg-white px-3 py-2 text-left transition-colors hover:border-charcoal sm:flex-row sm:items-center sm:justify-between sm:px-3.5 sm:py-2.5"
                    >
                      <span className="flex items-center gap-1.5 sm:gap-2">
                        <SlotMoodIcon mood={slot.mood} />
                        <span className="font-mono-tabular text-sm font-semibold text-charcoal">
                          {slot.time}
                        </span>
                      </span>
                      <span className="text-[11px] font-medium text-muted group-hover:text-lassie-text transition-colors">
                        {slot.tag}
                      </span>
                    </motion.button>
                  ))}

                  {/* Custom Hour Escape Hatch */}
                  {!showCustomTime ? (
                    <button
                      type="button"
                      onClick={() => setShowCustomTime(true)}
                      className="tactile-press col-span-2 mt-1 min-h-[44px] rounded-[12px] border border-dashed border-control bg-transparent px-3 text-xs font-medium text-stone-ink hover:border-charcoal hover:text-charcoal"
                    >
                      + Pilih jam lain (24 jam)
                    </button>
                  ) : (
                    <div className="col-span-2 mt-1 flex items-center gap-2 rounded-[12px] border border-control bg-white p-2">
                      <label htmlFor="custom-slot-time" className="sr-only">
                        Jam kedatangan kustom
                      </label>
                      <input
                        id="custom-slot-time"
                        type="time"
                        value={customTime}
                        onChange={(e) => setCustomTime(e.target.value || '22:00')}
                        className="font-mono-tabular min-h-[38px] flex-1 bg-transparent px-1 text-base text-charcoal"
                      />
                      <Button
                        size="sm"
                        variant="dark"
                        onClick={() => handlePickTimeSlot(customTime)}
                        className="min-h-[38px] px-3 text-xs"
                      >
                        Lanjut
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Step 2 Popup Confirmation Modal (Triggered upon picking a date & time slot) */}
      <BottomSheet
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Konfirmasi Booking Spot"
        subtitle="Lengkapi detail singkat lalu kirim langsung ke WhatsApp barista."
        footer={
          <div className="flex flex-col gap-2 sm:flex-row">
            <ButtonLink
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="primary"
              className="flex-1 min-h-[46px]"
            >
              <MessageCircle className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              Kirim Ping via WhatsApp
            </ButtonLink>
            <Button variant="secondary" onClick={handleCopy}>
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-ketapang" strokeWidth={2} aria-hidden="true" />
                  Tersalin
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                  Salin
                </>
              )}
            </Button>
          </div>
        }
      >
        <div className="space-y-5">
          {/* Selected Schedule Summary Pill */}
          <div className="flex items-center justify-between gap-3 rounded-[14px] border border-hairline bg-sand p-3.5">
            <div className="flex items-center gap-3">
              <LokaCupMascot mood="excited" className="scale-75 -m-2 shrink-0" />
              <div>
                <p className="flex items-center gap-1.5 text-sm font-semibold text-charcoal">
                  <CalendarDays className="h-3.5 w-3.5 text-lassie-text" aria-hidden="true" />
                  {details.dayLabel}
                </p>
                <p className="font-mono-tabular mt-0.5 flex items-center gap-1.5 text-xs text-stone-ink">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  Jam {details.arrivalTime} WIB
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="inline-flex min-h-[44px] shrink-0 items-center px-1 text-xs font-semibold text-lassie-text underline-offset-4 hover:underline"
            >
              Ganti jadwal
            </button>
          </div>

          {/* Customer Name */}
          <div>
            <label
              htmlFor="modal-ping-name"
              className="mb-1.5 block text-sm font-semibold text-charcoal"
            >
              Nama panggilan
            </label>
            <input
              id="modal-ping-name"
              type="text"
              value={details.customerName}
              onChange={(event) =>
                setDetails((prev) => ({ ...prev, customerName: event.target.value }))
              }
              placeholder="Nama kamu (opsional)"
              autoComplete="given-name"
              className="min-h-[44px] w-full rounded-[10px] border border-control bg-paper px-3.5 text-base text-charcoal placeholder:text-muted focus:border-charcoal focus:bg-white"
            />
          </div>

          {/* Guest Count Stepper */}
          <div>
            <span className="mb-1.5 block text-sm font-semibold text-charcoal">
              Jumlah orang
            </span>
            <div className="flex min-h-[44px] items-center justify-between rounded-full border border-control bg-paper px-1.5">
              <button
                type="button"
                onClick={() =>
                  setDetails((prev) => ({
                    ...prev,
                    guestCount: Math.max(1, prev.guestCount - 1),
                  }))
                }
                disabled={details.guestCount <= 1}
                aria-label="Kurangi jumlah orang"
                className="tactile-press flex h-10 w-10 items-center justify-center rounded-full text-charcoal hover:bg-white disabled:opacity-35"
              >
                <Minus className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              </button>
              <span className="font-mono-tabular text-sm font-semibold text-charcoal">
                {details.guestCount} orang
              </span>
              <button
                type="button"
                onClick={() =>
                  setDetails((prev) => ({
                    ...prev,
                    guestCount: Math.min(16, prev.guestCount + 1),
                  }))
                }
                disabled={details.guestCount >= 16}
                aria-label="Tambah jumlah orang"
                className="tactile-press flex h-10 w-10 items-center justify-center rounded-full text-charcoal hover:bg-white disabled:opacity-35"
              >
                <Plus className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Preferred Area */}
          <div>
            <span className="mb-2 block text-sm font-semibold text-charcoal">
              Pilihan area duduk
            </span>
            <div className="grid grid-cols-3 gap-2">
              {AREA_OPTIONS.map((option) => {
                const active = details.preferredArea === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    aria-pressed={active}
                    onClick={() =>
                      setDetails((prev) => ({ ...prev, preferredArea: option.value }))
                    }
                    className={`tactile-press flex flex-col overflow-hidden rounded-[12px] border text-left transition-colors ${
                      active
                        ? 'border-lassie ring-1 ring-lassie bg-paper'
                        : 'border-hairline bg-white hover:border-control'
                    }`}
                  >
                    {option.photo ? (
                      <div className="aspect-[16/10] w-full overflow-hidden bg-sand">
                        <img
                          src={option.photo.src}
                          alt={option.photo.alt}
                          width={option.photo.width}
                          height={option.photo.height}
                          className="h-full w-full object-cover"
                        />
                      </div>
                    ) : (
                      <div className="flex aspect-[16/10] w-full items-center justify-center bg-sand px-2 text-[11px] font-medium text-stone-ink">
                        Bebas
                      </div>
                    )}
                    <div className="p-2">
                      <span
                        className={`block text-[11px] font-semibold leading-tight ${
                          active ? 'text-lassie-text' : 'text-charcoal'
                        }`}
                      >
                        {option.label}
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
              htmlFor="modal-ping-note"
              className="mb-1.5 block text-sm font-semibold text-charcoal"
            >
              Catatan singkat (opsional)
            </label>
            <input
              id="modal-ping-note"
              type="text"
              value={details.purposeNote}
              onChange={(event) =>
                setDetails((prev) => ({ ...prev, purposeNote: event.target.value }))
              }
              placeholder="Contoh: Bawa laptop nugas, habis gym..."
              className="min-h-[44px] w-full rounded-[10px] border border-control bg-paper px-3.5 text-base text-charcoal placeholder:text-muted focus:border-charcoal focus:bg-white"
            />
          </div>

          {/* Collapsible WA Preview */}
          <div className="border-t border-hairline pt-3">
            <button
              type="button"
              aria-expanded={showPreview}
              onClick={() => setShowPreview((prev) => !prev)}
              className="inline-flex min-h-[44px] items-center text-xs font-semibold text-lassie-text underline-offset-4 hover:underline"
            >
              {showPreview ? 'Sembunyikan pratinjau pesan' : 'Lihat pratinjau pesan WhatsApp'}
            </button>
            {showPreview && (
              <pre className="mt-3 whitespace-pre-wrap break-words rounded-[12px] border border-hairline bg-paper p-3.5 font-sans text-xs leading-relaxed text-charcoal">
                {previewMessage}
              </pre>
            )}
          </div>
        </div>
      </BottomSheet>
    </section>
  );
}

function SlotMoodIcon({ mood }: { mood: MascotMood }) {
  if (mood === 'morning') {
    return <Sun className="h-3.5 w-3.5 text-lassie-text" strokeWidth={1.9} aria-hidden="true" />;
  }
  if (mood === 'evening') {
    return <Sunset className="h-3.5 w-3.5 text-lassie-text" strokeWidth={1.9} aria-hidden="true" />;
  }
  if (mood === 'midnight') {
    return <Moon className="h-3.5 w-3.5 text-charcoal" strokeWidth={1.9} aria-hidden="true" />;
  }
  return <Coffee className="h-3.5 w-3.5 text-stone-ink" strokeWidth={1.9} aria-hidden="true" />;
}
