import { useEffect, useState } from 'react';
import { MapPin, Menu, X } from 'lucide-react';
import { BUSINESS_INFO } from '../../data/kopiLoka';
import { BrandMark } from '../ui/BrandMark';

const NAV_ITEMS = [
  { href: '#menu', label: 'Menu' },
  { href: '#suasana', label: 'Suasana 24 Jam' },
  { href: '#reservasi', label: 'Tanya Spot' },
  { href: '#lokasi', label: 'Lokasi' },
] as const;

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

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
      className={`fixed inset-x-0 top-0 z-30 transition-colors duration-200 ${
        scrolled || mobileMenuOpen
          ? 'border-b border-subtle bg-espresso/95'
          : 'bg-gradient-to-b from-espresso/85 via-espresso/45 to-transparent'
      }`}
      style={{ paddingTop: 'env(safe-area-inset-top, 0px)' }}
    >
      <a
        href="#menu"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-[8px] focus:bg-tungsten focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-espresso"
      >
        Lompat ke daftar menu
      </a>

      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a
          href="#hero"
          aria-label="Kembali ke atas halaman KOPI LOKA"
          className="inline-flex min-h-[44px] items-center rounded-[8px] px-1"
        >
          <BrandMark variant="lockup" />
        </a>

        <nav aria-label="Navigasi utama" className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="inline-flex min-h-[44px] items-center rounded-[8px] px-3.5 text-sm font-medium text-crema transition-colors hover:bg-charcoal hover:text-stucco"
            >
              {item.label}
            </a>
          ))}
          <a
            href={BUSINESS_INFO.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="tactile-press ml-2 inline-flex min-h-[44px] items-center gap-2 rounded-[8px] border border-control bg-charcoal px-3.5 text-sm font-medium text-stucco hover:border-tungsten-soft"
          >
            <MapPin className="h-4 w-4 text-tungsten-soft" strokeWidth={1.75} aria-hidden="true" />
            Rute Maps
          </a>
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-subtle bg-roast/90 px-3 py-1.5 text-xs font-medium text-stucco">
            <span className="h-2 w-2 rounded-full bg-ketapang" aria-hidden="true" />
            24 Jam
          </span>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-panel"
            aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            className="tactile-press flex h-11 w-11 items-center justify-center rounded-[8px] border border-control bg-charcoal/90 text-stucco"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          id="mobile-nav-panel"
          aria-label="Navigasi mobile"
          className="border-t border-subtle bg-espresso px-4 py-3 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-[44px] items-center rounded-[8px] px-3 text-base font-medium text-stucco hover:bg-charcoal"
              >
                {item.label}
              </a>
            ))}
            <a
              href={BUSINESS_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-1 flex min-h-[44px] items-center gap-2 rounded-[8px] border border-control bg-charcoal px-3 text-sm font-medium text-tungsten-soft"
            >
              <MapPin className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              Buka Rute Google Maps (Pakembaran, PCW)
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
