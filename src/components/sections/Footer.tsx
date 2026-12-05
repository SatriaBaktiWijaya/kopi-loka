import { MapPin, MessageCircle } from 'lucide-react';
import { BUSINESS_INFO } from '../../data/kopiLoka';
import { buildWhatsAppUrl } from '../../utils/whatsapp';
import { BrandMark } from '../ui/BrandMark';

/**
 * Grounded 3-column local anchor footer inspired by Monte (Mobbin),
 * avoiding generic 4-column SaaS link dumps (antislop R-05).
 */
export function Footer() {
  const directChatUrl = buildWhatsAppUrl(
    'Halo KOPI LOKA, saya mau tanya informasi seputar menu dan tempat ya kak.'
  );

  return (
    <footer
      id="lokasi"
      className="border-t-2 border-terracotta/80 bg-roast pt-14 pb-28 sm:pt-16 sm:pb-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">
          {/* Column 1: KONTAK */}
          <div>
            <h2 className="font-mono-tabular text-xs font-medium uppercase tracking-[0.14em] text-tungsten-soft">
              Kontak Barista
            </h2>
            <a
              href={directChatUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex min-h-[44px] items-center gap-2 text-base font-medium text-stucco hover:text-tungsten-soft"
            >
              <MessageCircle className="h-4 w-4 text-tungsten-soft" strokeWidth={1.75} aria-hidden="true" />
              {BUSINESS_INFO.whatsapp.displayNumber}
            </a>
            <p className="mt-1 text-sm text-crema">
              Self-service jendela kayu &bull; QRIS &amp; Tunai
            </p>
          </div>

          {/* Column 2: JAM BUKA */}
          <div>
            <h2 className="font-mono-tabular text-xs font-medium uppercase tracking-[0.14em] text-tungsten-soft">
              Jam Operasional
            </h2>
            <p className="mt-3 text-base font-semibold text-stucco">
              {BUSINESS_INFO.hoursLabel}
            </p>
            <p className="font-mono-tabular mt-1 text-xs text-crema">
              {BUSINESS_INFO.hoursShort}
            </p>
            <p className="mt-2 text-xs text-muted">
              Rating {BUSINESS_INFO.rating.score.toFixed(1)} / 5 ({BUSINESS_INFO.rating.reviewCount} ulasan Google Maps)
            </p>
          </div>

          {/* Column 3: LOKASI */}
          <div>
            <h2 className="font-mono-tabular text-xs font-medium uppercase tracking-[0.14em] text-tungsten-soft">
              Temukan Kami
            </h2>
            <address className="mt-3 not-italic text-sm leading-relaxed text-stucco">
              {BUSINESS_INFO.fullAddress}
            </address>
            <a
              href={BUSINESS_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-tungsten-soft underline-offset-4 hover:underline"
            >
              <MapPin className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              Buka Google Maps ({BUSINESS_INFO.plusCode})
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-subtle pt-8 sm:flex-row sm:items-center">
          <BrandMark variant="lockup" />
          <p className="text-xs text-muted">
            &copy; {new Date().getFullYear()} KOPI LOKA &bull; Pakembaran, Bancarkembar, Purwokerto Utara
          </p>
        </div>
      </div>
    </footer>
  );
}
