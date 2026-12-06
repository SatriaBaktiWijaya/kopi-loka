import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { MapPin, Menu, X } from 'lucide-react';
import { BUSINESS_INFO } from '../../data/kopiLoka';
import { BrandMark } from '../ui/BrandMark';

const NAV_ITEMS = [
  { href: '#menu', label: 'Menu' },
  { href: '#suasana', label: 'Suasana' },
  { href: '#reservasi', label: 'Booking' },
  { href: '#lokasi', label: 'Lokasi' },
] as const;

const PILL_EASE: [number, number, number, number] = [0.23, 1, 0.32, 1];

/**
 * Minimalist floating centered white pill navigation.
 * Smoothly collapses into the LOKA brand mark while scrolling,
 * then expands back smoothly once scrolling stops (or on hover/focus).
 */
export function Header() {
  const prefersReducedMotion = useReducedMotion();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolling, setIsScrolling] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const idleTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const onScroll = () => {
      if (window.scrollY <= 40) {
        if (idleTimerRef.current !== null) {
          window.clearTimeout(idleTimerRef.current);
          idleTimerRef.current = null;
        }
        setIsScrolling(false);
        return;
      }

      setIsScrolling(true);
      if (idleTimerRef.current !== null) {
        window.clearTimeout(idleTimerRef.current);
      }
      idleTimerRef.current = window.setTimeout(() => {
        setIsScrolling(false);
        idleTimerRef.current = null;
      }, 360);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (idleTimerRef.current !== null) {
        window.clearTimeout(idleTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  const isCompact =
    !prefersReducedMotion && isScrolling && !isHovered && !isFocused && !mobileMenuOpen;

  const pillTransition = {
    duration: prefersReducedMotion ? 0 : 0.34,
    ease: PILL_EASE,
  };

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

      {/* Desktop Centered Floating White Pill */}
      <div className="mx-auto hidden max-w-6xl justify-center md:flex">
        <motion.nav
          aria-label="Navigasi utama"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onFocusCapture={() => setIsFocused(true)}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
              setIsFocused(false);
            }
          }}
          animate={{ scale: isCompact ? 0.96 : 1 }}
          transition={pillTransition}
          className="pointer-events-auto flex items-center overflow-hidden rounded-full border border-hairline bg-white/95 p-1 shadow-[0_8px_24px_-8px_rgba(23,22,20,0.16)] backdrop-blur-md"
        >
          <a
            href="#hero"
            aria-label="Kembali ke atas halaman KOPI LOKA"
            className="inline-flex min-h-[40px] shrink-0 items-center rounded-full px-3.5 transition-colors hover:bg-sand/70"
          >
            <BrandMark variant="lockup" tone="dark" includeKopi={false} />
          </a>

          <motion.div
            initial={false}
            animate={{
              width: isCompact ? 0 : 'auto',
              opacity: isCompact ? 0 : 1,
              x: isCompact ? -6 : 0,
            }}
            transition={pillTransition}
            aria-hidden={isCompact}
            className={`flex items-center overflow-hidden whitespace-nowrap ${
              isCompact ? 'pointer-events-none' : ''
            }`}
          >
            <span className="mx-0.5 h-4 w-px shrink-0 bg-hairline" aria-hidden="true" />

            <div className="flex items-center gap-0.5">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  tabIndex={isCompact ? -1 : 0}
                  className="inline-flex min-h-[40px] items-center rounded-full px-3.5 text-sm font-medium text-charcoal transition-colors hover:bg-sand"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </motion.div>
        </motion.nav>
      </div>

      {/* Mobile Compact Floating White Pill Header */}
      <div className="flex justify-center md:hidden">
        <motion.div
          animate={{ scale: isCompact ? 0.96 : 1 }}
          transition={pillTransition}
          className="pointer-events-auto flex items-center overflow-hidden rounded-full border border-hairline bg-white/95 p-1.5 shadow-[0_8px_24px_-8px_rgba(23,22,20,0.18)] backdrop-blur-md"
        >
          <a
            href="#hero"
            aria-label="Kembali ke atas halaman KOPI LOKA"
            className="inline-flex min-h-[44px] shrink-0 items-center rounded-full px-3.5"
          >
            <BrandMark variant="lockup" tone="dark" includeKopi={false} />
          </a>

          <motion.div
            initial={false}
            animate={{
              width: isCompact ? 0 : 'auto',
              opacity: isCompact ? 0 : 1,
            }}
            transition={pillTransition}
            aria-hidden={isCompact}
            className={`flex items-center overflow-hidden ${
              isCompact ? 'pointer-events-none' : 'pl-1'
            }`}
          >
            <span className="mr-2 h-4 w-px shrink-0 bg-hairline" aria-hidden="true" />
            <button
              type="button"
              tabIndex={isCompact ? -1 : 0}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-panel"
              aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
              className="tactile-press inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-full border border-hairline bg-paper px-3.5 text-xs font-semibold text-charcoal"
            >
              {mobileMenuOpen ? (
                <>
                  <X className="h-4 w-4" strokeWidth={1.9} aria-hidden="true" />
                  <span>Tutup</span>
                </>
              ) : (
                <>
                  <Menu className="h-4 w-4" strokeWidth={1.9} aria-hidden="true" />
                  <span>Menu</span>
                </>
              )}
            </button>
          </motion.div>
        </motion.div>
      </div>

      {/* Mobile Dropdown Card */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            id="mobile-nav-panel"
            aria-label="Navigasi mobile"
            initial={prefersReducedMotion ? false : { opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.22, ease: PILL_EASE }}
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
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
