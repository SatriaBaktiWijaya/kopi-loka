import { motion } from 'framer-motion';

interface LokaLogoProps {
  /** Render the hero-scale animated draw-in sequence */
  animated?: boolean;
  /** Show "KOPI" paired beside/above the traced LOKA logotype */
  includeKopi?: boolean;
  /** Visual variant: hero centerpiece, compact pill lockup, or oversized editorial footer */
  variant?: 'hero' | 'lockup' | 'footer-big';
  /** Ink tone for dark photo backgrounds vs light paper surfaces */
  tone?: 'light' | 'dark';
  className?: string;
}

const STROKE_EASE = [0.23, 1, 0.32, 1] as const;

/**
 * Custom vector logotype faithfully traced from KOPI LOKA's real awning,
 * iced coffee cups, and 3D facade signage in Pakembaran, Purwokerto Utara.
 */
export function BrandMark({
  animated = false,
  includeKopi = true,
  variant = 'lockup',
  tone = 'dark',
  className = '',
}: LokaLogoProps) {
  const inkClass = tone === 'light' ? 'text-white' : 'text-charcoal';

  if (variant === 'hero') {
    const strokeInitial = animated
      ? { strokeDashoffset: 1, opacity: 0 }
      : { strokeDashoffset: 0, opacity: 1 };
    const strokeAnimate = { strokeDashoffset: 0, opacity: 1 };

    return (
      <div
        className={`inline-flex flex-col items-center select-none ${className}`}
        aria-label="KOPI LOKA"
      >
        {includeKopi && (
          <motion.span
            initial={animated ? { opacity: 0, y: 8, letterSpacing: '0.42em' } : false}
            animate={{ opacity: 1, y: 0, letterSpacing: '0.36em' }}
            transition={{ duration: 0.6, delay: 0.06, ease: STROKE_EASE }}
            className="mb-3 pl-[0.36em] text-xs sm:text-sm font-semibold uppercase text-white/90"
          >
            KOPI
          </motion.span>
        )}

        <svg
          viewBox="0 0 268 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={`w-[240px] sm:w-[320px] md:w-[390px] h-auto ${inkClass}`}
          role="img"
          aria-label="Logo KOPI LOKA"
        >
          <motion.path
            d="M 18 16 L 18 74 Q 18 84 28 84 L 106 84"
            pathLength={1}
            strokeDasharray={1}
            stroke="currentColor"
            strokeWidth="12"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={strokeInitial}
            animate={strokeAnimate}
            transition={{ duration: 0.72, delay: 0.14, ease: STROKE_EASE }}
          />
          <motion.circle
            cx="71"
            cy="41"
            r="23"
            pathLength={1}
            strokeDasharray={1}
            stroke="currentColor"
            strokeWidth="11.5"
            strokeLinecap="round"
            initial={strokeInitial}
            animate={strokeAnimate}
            transition={{ duration: 0.66, delay: 0.32, ease: STROKE_EASE }}
          />
          <motion.path
            d="M 132 16 L 132 84"
            pathLength={1}
            strokeDasharray={1}
            stroke="currentColor"
            strokeWidth="12"
            strokeLinecap="round"
            initial={strokeInitial}
            animate={strokeAnimate}
            transition={{ duration: 0.44, delay: 0.46, ease: STROKE_EASE }}
          />
          <motion.path
            d="M 178 17 L 146 47 L 176 79 Q 181 84 188 84 L 222 84"
            pathLength={1}
            strokeDasharray={1}
            stroke="currentColor"
            strokeWidth="11.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={strokeInitial}
            animate={strokeAnimate}
            transition={{ duration: 0.76, delay: 0.54, ease: STROKE_EASE }}
          />
          <motion.path
            d="M 188 61 L 213 19 Q 216 14 219 19 L 250 84"
            pathLength={1}
            strokeDasharray={1}
            stroke="currentColor"
            strokeWidth="11.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={strokeInitial}
            animate={strokeAnimate}
            transition={{ duration: 0.64, delay: 0.72, ease: STROKE_EASE }}
          />
        </svg>

        <motion.span
          aria-hidden="true"
          initial={animated ? { scaleX: 0, opacity: 0 } : false}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 0.55, delay: 0.94, ease: STROKE_EASE }}
          className="mt-5 block h-[2px] w-14 origin-center rounded-full bg-lassie-vivid"
        />
      </div>
    );
  }

  if (variant === 'footer-big') {
    return (
      <div className={`w-full select-none ${className}`} aria-hidden="true">
        <svg
          viewBox="0 0 268 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={`h-auto w-full max-w-4xl ${inkClass}`}
        >
          <path
            d="M 18 16 L 18 74 Q 18 84 28 84 L 106 84"
            stroke="currentColor"
            strokeWidth="11"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="71" cy="41" r="23" stroke="currentColor" strokeWidth="10.5" />
          <path d="M 132 16 L 132 84" stroke="currentColor" strokeWidth="11" strokeLinecap="round" />
          <path
            d="M 178 17 L 146 47 L 176 79 Q 181 84 188 84 L 222 84"
            stroke="currentColor"
            strokeWidth="10.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M 188 61 L 213 19 Q 216 14 219 19 L 250 84"
            stroke="currentColor"
            strokeWidth="10.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    );
  }

  return (
    <span className={`inline-flex items-center gap-2 ${inkClass} ${className}`}>
      {includeKopi && (
        <span className="text-[12px] font-bold tracking-[0.14em] uppercase">
          KOPI
        </span>
      )}
      <svg
        viewBox="0 0 268 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-[18px] w-auto"
        aria-hidden="true"
      >
        <path
          d="M 18 16 L 18 74 Q 18 84 28 84 L 106 84"
          stroke="currentColor"
          strokeWidth="13"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="71" cy="41" r="23" stroke="currentColor" strokeWidth="12.5" />
        <path d="M 132 16 L 132 84" stroke="currentColor" strokeWidth="13" strokeLinecap="round" />
        <path
          d="M 178 17 L 146 47 L 176 79 Q 181 84 188 84 L 222 84"
          stroke="currentColor"
          strokeWidth="12.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M 188 61 L 213 19 Q 216 14 219 19 L 250 84"
          stroke="currentColor"
          strokeWidth="12.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}
