import { motion } from 'framer-motion';

interface LokaLogoProps {
  /** Render the hero-scale animated draw-in sequence */
  animated?: boolean;
  /** Show "KOPI" paired beside/above the traced LOKA logotype */
  includeKopi?: boolean;
  /** Compact inline lockup for navbar/footer */
  variant?: 'hero' | 'lockup' | 'mark';
  className?: string;
}

const STROKE_EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Custom vector logotype faithfully traced from KOPI LOKA's real awning,
 * iced coffee cups, and 3D facade signage in Pakembaran, Purwokerto Utara.
 *
 * Architectural signature:
 * - L extends horizontally as a shelf underneath the geometric O ring.
 * - K's lower diagonal arm extends horizontally as a mirrored shelf underneath
 *   the crossbar-less geometric A, whose left leg floats cleanly above the shelf.
 */
export function BrandMark({
  animated = false,
  includeKopi = true,
  variant = 'lockup',
  className = '',
}: LokaLogoProps) {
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
            initial={animated ? { opacity: 0, y: 10, letterSpacing: '0.42em' } : false}
            animate={{ opacity: 1, y: 0, letterSpacing: '0.34em' }}
            transition={{ duration: 0.65, delay: 0.08, ease: STROKE_EASE }}
            className="mb-3 pl-[0.34em] text-xs sm:text-sm font-semibold uppercase text-tungsten-soft"
          >
            KOPI
          </motion.span>
        )}

        <svg
          viewBox="0 0 268 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-[230px] sm:w-[310px] md:w-[360px] h-auto text-stucco"
          role="img"
          aria-label="Logo KOPI LOKA"
        >
          {/* L + extended shelf under O */}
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
            transition={{ duration: 0.72, delay: 0.15, ease: STROKE_EASE }}
          />

          {/* O nestled above L's horizontal shelf */}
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
            transition={{ duration: 0.68, delay: 0.34, ease: STROKE_EASE }}
          />

          {/* K vertical stem */}
          <motion.path
            d="M 132 16 L 132 84"
            pathLength={1}
            strokeDasharray={1}
            stroke="currentColor"
            strokeWidth="12"
            strokeLinecap="round"
            initial={strokeInitial}
            animate={strokeAnimate}
            transition={{ duration: 0.45, delay: 0.48, ease: STROKE_EASE }}
          />

          {/* K diagonal arm sweeping into mirrored shelf under A */}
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
            transition={{ duration: 0.78, delay: 0.56, ease: STROKE_EASE }}
          />

          {/* Crossbar-less A with lifted left leg floating over K's shelf */}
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
            transition={{ duration: 0.65, delay: 0.74, ease: STROKE_EASE }}
          />
        </svg>

        {/* Subtle tungsten architectural underline rule */}
        <motion.span
          aria-hidden="true"
          initial={animated ? { scaleX: 0, opacity: 0 } : false}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.98, ease: STROKE_EASE }}
          className="mt-4 block h-[2px] w-16 origin-center rounded-full bg-tungsten"
        />
      </div>
    );
  }

  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      {includeKopi && variant === 'lockup' && (
        <span className="text-[13px] font-bold tracking-[0.14em] uppercase text-stucco">
          KOPI
        </span>
      )}
      <svg
        viewBox="0 0 268 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-5 w-auto text-stucco"
        aria-hidden="true"
      >
        <path
          d="M 18 16 L 18 74 Q 18 84 28 84 L 106 84"
          stroke="currentColor"
          strokeWidth="12.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="71" cy="41" r="23" stroke="currentColor" strokeWidth="12" />
        <path d="M 132 16 L 132 84" stroke="currentColor" strokeWidth="12.5" strokeLinecap="round" />
        <path
          d="M 178 17 L 146 47 L 176 79 Q 181 84 188 84 L 222 84"
          stroke="currentColor"
          strokeWidth="12"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M 188 61 L 213 19 Q 216 14 219 19 L 250 84"
          stroke="currentColor"
          strokeWidth="12"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}
