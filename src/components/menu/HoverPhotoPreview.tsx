import { AnimatePresence, motion } from 'framer-motion';
import type { MenuItem } from '../../types/kopiLoka';
import { formatCompactK } from '../../utils/formatCurrency';

interface HoverPhotoPreviewProps {
  item: MenuItem | null;
  position: { x: number; y: number } | null;
}

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

/**
 * Desktop-only GPU-accelerated floating preview card revealed on fine-pointer hover.
 * Shows the studio photo and concise sensory flavor pills (e.g. Creamy & Bold, Manis Gurih).
 */
export function HoverPhotoPreview({ item, position }: HoverPhotoPreviewProps) {
  const cardWidth = 244;
  const cardHeight = 248;

  let x = position?.x ?? 0;
  let y = position?.y ?? 0;

  if (typeof window !== 'undefined' && position) {
    const maxX = window.innerWidth - cardWidth - 20;
    const maxY = window.innerHeight - cardHeight - 20;
    x = Math.max(16, Math.min(position.x + 24, maxX));
    y = Math.max(88, Math.min(position.y - cardHeight / 2, maxY));
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-40 hidden lg:block"
    >
      <AnimatePresence>
        {item && position && (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, scale: 0.94, x, y }}
            animate={{ opacity: 1, scale: 1, x, y }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{
              opacity: { duration: 0.16, ease: EASE_OUT },
              scale: { duration: 0.18, ease: EASE_OUT },
              x: { type: 'spring', stiffness: 420, damping: 36 },
              y: { type: 'spring', stiffness: 420, damping: 36 },
            }}
            style={{ width: cardWidth }}
            className="overflow-hidden rounded-[16px] border border-hairline bg-white p-2 shadow-[0_20px_48px_-14px_rgba(23,22,20,0.22)]"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[12px] bg-sand">
              <img
                src={item.photo.src}
                alt=""
                width={item.photo.width}
                height={item.photo.height}
                className="h-full w-full object-cover"
              />
              {item.isDrink && (
                <span className="absolute left-2 top-2 rounded-full bg-charcoal/80 px-2 py-0.5 text-[10px] font-medium text-white">
                  Iced
                </span>
              )}
            </div>

            <div className="px-1.5 pt-2.5 pb-1">
              <div className="flex items-baseline justify-between gap-2">
                <p className="truncate text-sm font-semibold text-charcoal">
                  {item.name}
                </p>
                <span className="font-mono-tabular shrink-0 text-xs font-semibold text-lassie-text">
                  {formatCompactK(item.price)}
                </span>
              </div>

              <div className="mt-2 flex flex-wrap gap-1">
                {item.sensoryTags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-sand px-2 py-0.5 text-[11px] font-medium text-stone-ink"
                  >
                    {tag}
                  </span>
                ))}
                {item.isPremixedSweet && (
                  <span className="rounded-full border border-hairline bg-paper px-2 py-0.5 text-[11px] font-medium text-lassie-text">
                    Pre-Mixed
                  </span>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
