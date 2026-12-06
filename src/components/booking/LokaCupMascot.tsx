import { motion, useReducedMotion } from 'framer-motion';

export type MascotMood = 'idle' | 'morning' | 'day' | 'evening' | 'midnight' | 'excited';

interface LokaCupMascotProps {
  mood: MascotMood;
  className?: string;
}

const SPRING_BOUNCE = {
  type: 'spring' as const,
  stiffness: 420,
  damping: 20,
};

/**
 * Playful minimalist coffee-cup character inspired by the real running-cup doodles
 * printed on KOPI LOKA's awning. Reacts to calendar date & 24-hour time hovers.
 */
export function LokaCupMascot({ mood, className = '' }: LokaCupMascotProps) {
  const prefersReducedMotion = useReducedMotion();

  const bodyAnimate = prefersReducedMotion
    ? {}
    : mood === 'excited'
      ? { y: [0, -7, 0], rotate: [0, -6, 5, 0] }
      : mood === 'morning'
        ? { y: [0, -4, 0], rotate: -4 }
        : mood === 'midnight'
          ? { y: 1, rotate: 4 }
          : mood === 'evening'
            ? { y: -3, rotate: -2 }
            : { y: 0, rotate: 0 };

  const drinkFill =
    mood === 'midnight'
      ? '#3B281E'
      : mood === 'morning'
        ? '#D98A4E'
        : mood === 'evening'
          ? '#C9490B'
          : '#C68B59';

  return (
    <motion.div
      animate={bodyAnimate}
      transition={SPRING_BOUNCE}
      className={`relative inline-flex items-center justify-center ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 88 92"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-16 w-16 sm:h-[72px] sm:w-[72px]"
      >
        {/* Subtle floating mood accent above lid */}
        {mood === 'morning' && (
          <motion.g
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={SPRING_BOUNCE}
          >
            <circle cx="71" cy="16" r="5" fill="#F26419" />
            <path
              d="M71 6V8.5M71 23.5V26M61 16H63.5M78.5 16H81"
              stroke="#F26419"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </motion.g>
        )}

        {mood === 'midnight' && (
          <motion.path
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={SPRING_BOUNCE}
            d="M72 10C68 11 66 15 67 19C68 23 72 25 76 24C73 24 70.5 21.5 70 18.5C69.5 15.5 70.5 12 72 10Z"
            fill="#C9490B"
          />
        )}

        {mood === 'excited' && (
          <motion.g
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={SPRING_BOUNCE}
          >
            <path
              d="M70 10L72 16L78 18L72 20L70 26L68 20L62 18L68 16L70 10Z"
              fill="#F26419"
            />
          </motion.g>
        )}

        {/* Cute ground shadow */}
        <ellipse cx="42" cy="84" rx="18" ry="3.5" fill="#171614" fillOpacity="0.12" />

        {/* Little playful legs (inspired by LOKA awning running cup) */}
        <path
          d={mood === 'excited' ? 'M34 73L28 81M49 73L56 80' : 'M35 73L33 81M48 73L50 81'}
          stroke="#171614"
          strokeWidth="2.8"
          strokeLinecap="round"
        />

        {/* Little waving arms */}
        <path
          d={
            mood === 'excited' || mood === 'morning'
              ? 'M23 50C16 47 13 42 15 37'
              : 'M23 52C17 53 15 57 17 60'
          }
          stroke="#171614"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        <path
          d={
            mood === 'excited'
              ? 'M61 50C68 46 71 40 69 35'
              : 'M61 52C67 53 69 57 67 60'
          }
          stroke="#171614"
          strokeWidth="2.8"
          strokeLinecap="round"
        />

        {/* Clear cup body */}
        <path
          d="M22 30H62L57.5 70C57.1 73 54.5 75 51.5 75H32.5C29.5 75 26.9 73 26.5 70L22 30Z"
          fill="#FFFFFF"
          stroke="#171614"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />

        {/* Liquid fill inside cup */}
        <path
          d="M24.8 42H59.2L56.2 69C55.9 71.2 54 72.8 51.8 72.8H32.2C30 72.8 28.1 71.2 27.8 69L24.8 42Z"
          fill={drinkFill}
          fillOpacity="0.34"
        />

        {/* Flat sip-lid + hinged stopper loop (matching loka-027 cup!) */}
        <rect
          x="19"
          y="23"
          width="46"
          height="7"
          rx="3.5"
          fill="#FAF9F6"
          stroke="#171614"
          strokeWidth="2.8"
        />
        <path
          d="M27 23V18.5C27 17.7 27.7 17 28.5 17H33.5C34.3 17 35 17.7 35 18.5V23"
          fill="#FAF9F6"
          stroke="#171614"
          strokeWidth="2.4"
        />
        <path
          d="M31 19C35 24 41 26 47 26.5"
          stroke="#171614"
          strokeWidth="2"
          strokeLinecap="round"
        />

        {/* Cute Reactive Face */}
        {mood === 'midnight' ? (
          /* Cozy half-closed night-owl eyes */
          <>
            <path
              d="M32 52C33.5 54 36.5 54 38 52"
              stroke="#171614"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <path
              d="M46 52C47.5 54 50.5 54 52 52"
              stroke="#171614"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <path
              d="M39 59C40.8 60.5 43.2 60.5 45 59"
              stroke="#171614"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          </>
        ) : mood === 'excited' ? (
          /* Happy arc eyes + big cheerful smile */
          <>
            <path
              d="M31.5 52.5C33 49.5 36.5 49.5 38 52.5"
              stroke="#171614"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <path
              d="M46 52.5C47.5 49.5 51 49.5 52.5 52.5"
              stroke="#171614"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <path
              d="M37 57.5C39 61.5 45 61.5 47 57.5"
              stroke="#171614"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
          </>
        ) : (
          /* Cute dot eyes + warm smile + blush cheeks */
          <>
            <circle cx="35" cy="52" r="2.3" fill="#171614" />
            <circle cx="49" cy="52" r="2.3" fill="#171614" />
            <circle cx="30.5" cy="55.5" r="2.2" fill="#F26419" fillOpacity="0.45" />
            <circle cx="53.5" cy="55.5" r="2.2" fill="#F26419" fillOpacity="0.45" />
            <path
              d="M38.5 57.5C40.2 59.8 43.8 59.8 45.5 57.5"
              stroke="#171614"
              strokeWidth="2.3"
              strokeLinecap="round"
            />
          </>
        )}
      </svg>
    </motion.div>
  );
}
