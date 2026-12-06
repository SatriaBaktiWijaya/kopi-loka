import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUp, Instagram, MapPin, MessageCircle } from 'lucide-react';
import { BUSINESS_INFO } from '../../data/kopiLoka';
import { buildWhatsAppUrl } from '../../utils/whatsapp';
import { BrandMark } from '../ui/BrandMark';

/**
 * Hoplite-inspired debossed KOPI LOKA watermark footer
 * paired with a clean 3-column local utility band and social links.
 */
export function Footer() {
  const prefersReducedMotion = useReducedMotion();
  const directChatUrl = buildWhatsAppUrl(
    'Halo KOPI LOKA, saya mau tanya informasi seputar menu dan tempat ya kak.'
  );

  return (
    <footer
      id="lokasi"
      className="border-t border-hairline bg-sand pt-16 sm:pt-20"
      style={{ paddingBottom: 'calc(7rem + env(safe-area-inset-bottom, 0px))' }}
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        {/* Top 3-Column Utility Band */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">
          <div>
            <h2 className="text-xs font-semibold text-muted">
              Kontak &amp; Sosmed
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

            {/* Social Media Pill Buttons */}
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <a
                href={BUSINESS_INFO.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram KOPI LOKA"
                className="tactile-press inline-flex min-h-[44px] items-center gap-2 rounded-full border border-hairline bg-white px-3.5 text-xs font-semibold text-charcoal hover:border-charcoal"
              >
                <Instagram className="h-4 w-4 text-lassie-text" strokeWidth={1.8} aria-hidden="true" />
                Instagram
              </a>

              <a
                href={BUSINESS_INFO.socials.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok KOPI LOKA"
                className="tactile-press inline-flex min-h-[44px] items-center gap-2 rounded-full border border-hairline bg-white px-3.5 text-xs font-semibold text-charcoal hover:border-charcoal"
              >
                <TikTokIcon />
                TikTok
              </a>

              <a
                href={directChatUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp KOPI LOKA"
                className="tactile-press inline-flex h-11 w-11 items-center justify-center rounded-full border border-hairline bg-white text-charcoal hover:border-charcoal"
              >
                <MessageCircle className="h-4 w-4 text-lassie-text" strokeWidth={1.8} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div>
            <h2 className="text-xs font-semibold text-muted">
              Jam Buka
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
            <h2 className="text-xs font-semibold text-muted">
              Lokasi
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

        {/* Hoplite-style Debossed KOPI LOKA Sign-Off */}
        <div className="mt-14 border-t border-hairline pt-12">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.38, ease: [0.23, 1, 0.32, 1] }}
            className="flex justify-center"
          >
            <BrandMark variant="footer-big" tone="dark" />
          </motion.div>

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

function TikTokIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4 text-charcoal"
      aria-hidden="true"
    >
      <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
    </svg>
  );
}
