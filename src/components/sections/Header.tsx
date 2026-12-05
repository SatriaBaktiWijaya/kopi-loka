import { useEffect, useState } from 'react';
import { MapPin, Menu, ShoppingBag, X } from 'lucide-react';
import { BUSINESS_INFO } from '../../data/kopiLoka';
import { useCart } from '../../context/CartContext';
import { BrandMark } from '../ui/BrandMark';

const NAV_ITEMS = [
  { href: '#menu', label: 'Menu' },
  { href: '#suasana', label: 'Suasana' },
  { href: '#lokasi', label: 'Lokasi' },
] as const;

interface HeaderProps {
  onOpenCart: () => void;
}

/**
 * Lassie-inspired floating segmented white pill navigation:
 * - Centered pill: [KOPI LOKA | Menu | Suasana | Lokasi]
 * - Top-right paired pill: [Booking | Pesan]
 */
export function Header({ onOpenCart }: HeaderProps) {
  const { totalCount } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  return (
    <header
      className="pointer-events-none fixed inset-x-0 top-0 z-30 px-3 sm:px-5 pt-3 sm:pt-5"
      style={{ paddingTop: 'max(0.75rem, env(safe-area-inset-top, 0px))' }}
    >
      <a
        href="#menu"
        className="sr-only focus:not-sr-only focus:pointer-events-auto focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-lassie focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Lompat ke daftar menu
      </a>

      {/* Desktop Lassie Floating Pill Layout */}
      <div className="mx-auto hidden max-w-6xl items-center justify-between md:grid md:grid-cols-3">
        <div />

        {/* Centered Segmented White Pill */}
        <nav
          aria-label="Navigasi utama"
          className="pointer-events-auto justify-self-center flex items-center gap-0.5 rounded-full border border-hairline bg-white/95 p-1 shadow-[0_8px_24px_-8px_rgba(23,22,20,0.16)]"
        >
          <a
            href="#hero"
            aria-label="Kembali ke atas halaman KOPI LOKA"
            className="inline-flex min-h-[40px] items-center rounded-full px-3.5 hover:bg-sand/70 transition-colors"
          >
            <BrandMark variant="lockup" tone="dark" includeKopi={false} />
          </a>

          <span className="h-4 w-px bg-hairline" aria-hidden="true" />

          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="inline-flex min-h-[40px] items-center rounded-full px-3.5 text-sm font-medium text-charcoal transition-colors hover:bg-sand"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Top-Right Paired Pill [Booking | Pesan] */}
        <div className="pointer-events-auto justify-self-end flex items-center gap-1 rounded-full border border-hairline bg-white/95 p-1 shadow-[0_8px_24px_-8px_rgba(23,22,20,0.16)]">
          <a
            href="#reservasi"
            className="tactile-press inline-flex min-h-[40px] items-center rounded-full px-4 text-sm font-medium text-charcoal hover:bg-sand"
          >
            Booking
          </a>
          {totalCount > 0 ? (
            <button
              type="button"
              onClick={onOpenCart}
              className="tactile-press inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-lassie px-4 text-sm font-semibold text-white hover:bg-lassie-hover"
            >
              <ShoppingBag className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
              <span>Pesan ({totalCount})</span>
            </button>
          ) : (
            <a
              href="#menu"
              className="tactile-press inline-flex min-h-[40px] items-center rounded-full bg-lassie px-4 text-sm font-semibold text-white hover:bg-lassie-hover"
            >
              Pesan
            </a>
          )}
        </div>
      </div>

      {/* Mobile Compact Floating White Pill Header */}
      <div className="pointer-events-auto mx-auto flex max-w-md items-center justify-between gap-2 rounded-full border border-hairline bg-white/95 px-2 py-1.5 shadow-[0_8px_24px_-8px_rgba(23,22,20,0.18)] md:hidden">
        <a
          href="#hero"
          aria-label="Kembali ke atas halaman KOPI LOKA"
          className="inline-flex min-h-[44px] items-center rounded-full pl-2.5 pr-2"
        >
          <BrandMark variant="lockup" tone="dark" />
        </a>

        <div className="flex items-center gap-1.5">
          <a
            href="#reservasi"
            className="tactile-press inline-flex min-h-[44px] items-center rounded-full bg-lassie px-3.5 text-xs font-semibold text-white"
          >
            Booking
          </a>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-panel"
            aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            className="tactile-press flex h-11 w-11 items-center justify-center rounded-full border border-hairline bg-paper text-charcoal"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Card */}
      {mobileMenuOpen && (
        <nav
          id="mobile-nav-panel"
          aria-label="Navigasi mobile"
          className="pointer-events-auto mx-auto mt-2 max-w-md rounded-[20px] border border-hairline bg-white p-3 shadow-xl md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-[44px] items-center rounded-[10px] px-3.5 text-base font-medium text-charcoal hover:bg-sand"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#reservasi"
              onClick={() => setMobileMenuOpen(false)}
              className="flex min-h-[44px] items-center rounded-[10px] px-3.5 text-base font-medium text-charcoal hover:bg-sand"
            >
              Booking &amp; Tanya Spot
            </a>
            <a
              href={BUSINESS_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-1 flex min-h-[44px] items-center gap-2 rounded-[10px] bg-sand px-3.5 text-sm font-semibold text-lassie-text"
            >
              <MapPin className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              Rute Google Maps (Pakembaran, PCW)
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
