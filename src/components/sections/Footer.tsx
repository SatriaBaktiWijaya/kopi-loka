import { ArrowUp, MapPin, MessageCircle } from 'lucide-react';
import { BUSINESS_INFO } from '../../data/kopiLoka';
import { buildWhatsAppUrl } from '../../utils/whatsapp';
import { BrandMark } from '../ui/BrandMark';

/**
 * Lassie-inspired oversized editorial display footer paired with
 * Monte's clean 3-column local hospitality band.
 */
export function Footer() {
  const directChatUrl = buildWhatsAppUrl(
    'Halo KOPI LOKA, saya mau tanya informasi seputar menu dan tempat ya kak.'
  );

  return (
    <footer
      id="lokasi"
      className="border-t border-hairline bg-sand pt-16 pb-28 sm:pt-20 sm:pb-24"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        {/* Top 3-Column Utility Band */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">
          <div>
            <h2 className="font-mono-tabular text-xs font-medium uppercase tracking-[0.14em] text-muted">
              Kontak Barista
            </h2>
            <a
              href={directChatUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex min-h-[44px] items-center gap-2 text-base font-semibold text-charcoal hover:text-lassie-text"
            >
              <MessageCircle className="h-4 w-4 text-lassie-text" strokeWidth={1.75} aria-hidden="true" />
              {BUSINESS_INFO.whatsapp.displayNumber}
            </a>
            <p className="mt-1 text-sm text-stone-ink">
              Self-service jendela kayu &bull; QRIS &amp; Tunai
            </p>
          </div>

          <div>
            <h2 className="font-mono-tabular text-xs font-medium uppercase tracking-[0.14em] text-muted">
              Jam Operasional
            </h2>
            <p className="mt-3 text-base font-semibold text-charcoal">
              {BUSINESS_INFO.hoursLabel}
            </p>
            <p className="font-mono-tabular mt-1 text-xs text-stone-ink">
              {BUSINESS_INFO.hoursShort}
            </p>
            <p className="mt-2 text-xs text-muted">
              Rating {BUSINESS_INFO.rating.score.toFixed(1)} / 5 ({BUSINESS_INFO.rating.reviewCount} ulasan Google Maps)
            </p>
          </div>

          <div>
            <h2 className="font-mono-tabular text-xs font-medium uppercase tracking-[0.14em] text-muted">
              Temukan Kami
            </h2>
            <address className="mt-3 not-italic text-sm leading-relaxed text-charcoal">
              {BUSINESS_INFO.fullAddress}
            </address>
            <a
              href={BUSINESS_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-lassie-text underline-offset-4 hover:underline"
            >
              <MapPin className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              Buka Google Maps ({BUSINESS_INFO.plusCode})
            </a>
          </div>
        </div>

        {/* Lassie Oversized Architectural Brand Sign-Off */}
        <div className="mt-14 border-t border-hairline pt-12">
          <div className="flex justify-center">
            <BrandMark variant="footer-big" tone="dark" className="opacity-90" />
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-hairline pt-6 text-xs text-muted sm:flex-row sm:items-center">
            <p>
              &copy; {new Date().getFullYear()} KOPI LOKA &bull; Pakembaran, Bancarkembar, Purwokerto Utara
            </p>
            <a
              href="#hero"
              className="inline-flex min-h-[44px] items-center gap-1.5 font-medium text-charcoal hover:text-lassie-text"
            >
              Kembali ke atas
              <ArrowUp className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
