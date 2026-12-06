import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { HERO_SLIDES } from '../../data/kopiLoka';
import { BrandMark } from './BrandMark';

const CURTAIN_EASE = [0.23, 1, 0.32, 1] as const;
const MIN_DISPLAY_MS = 850;
const MAX_WAIT_MS = 2000;

/**
 * Lightweight KOPI LOKA intro curtain:
 * Decodes the primary Hero WebP image behind the animated traced LOKA logotype,
 * then lifts smoothly once ready (with a strict 2s ceiling so it never blocks).
 */
export function SplashScreen() {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(() => !prefersReducedMotion);

  useEffect(() => {
    if (prefersReducedMotion) {
      setVisible(false);
      return;
    }

    let cancelled = false;
    const startTime = performance.now();
    let hideTimer: number | undefined;

    const scheduleDismiss = () => {
      if (cancelled) return;
      const elapsed = performance.now() - startTime;
      const remaining = Math.max(0, MIN_DISPLAY_MS - elapsed);
      hideTimer = window.setTimeout(() => {
        if (!cancelled) setVisible(false);
      }, remaining);
    };

    const maxCeilingTimer = window.setTimeout(() => {
      if (!cancelled) setVisible(false);
    }, MAX_WAIT_MS);

    const firstSlide = HERO_SLIDES[0];
    if (firstSlide) {
      const img = new Image();
      img.src = firstSlide.src;
      if (typeof img.decode === 'function') {
        img
          .decode()
          .then(scheduleDismiss)
          .catch(scheduleDismiss);
      } else {
        img.onload = scheduleDismiss;
        img.onerror = scheduleDismiss;
      }
    } else {
      scheduleDismiss();
    }

    return () => {
      cancelled = true;
      window.clearTimeout(maxCeilingTimer);
      if (hideTimer !== undefined) window.clearTimeout(hideTimer);
    };
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (!visible) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="loka-splash"
          initial={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.56, ease: CURTAIN_EASE }}
          aria-hidden="true"
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-charcoal px-6 text-center"
        >
          <BrandMark variant="hero" tone="light" animated includeKopi />

          <div className="mt-8 h-[2px] w-28 overflow-hidden rounded-full bg-white/15">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.85, ease: CURTAIN_EASE }}
              className="h-full w-full origin-left rounded-full bg-lassie-vivid"
            />
          </div>

          <motion.p
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2, ease: CURTAIN_EASE }}
            className="mt-4 text-xs tracking-wide text-white/55"
          >
            Pakembaran, Purwokerto Utara
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
