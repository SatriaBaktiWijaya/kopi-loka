import { useEffect, useRef, type ReactNode } from 'react';
import { AnimatePresence, motion, useDragControls } from 'framer-motion';
import { X } from 'lucide-react';

interface BottomSheetProps {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  children: ReactNode;
  footer?: ReactNode;
}

const DRAWER_EASE = [0.32, 0.72, 0, 1] as const;

export function BottomSheet({
  open,
  onClose,
  title,
  subtitle,
  children,
  footer,
}: BottomSheetProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const dragControls = useDragControls();

  useEffect(() => {
    if (!open) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 60);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = originalOverflow;
      previousFocusRef.current?.focus?.();
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="bottom-sheet-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-charcoal/55"
            aria-hidden="true"
          />

          <motion.div
            initial={{ y: '100%', opacity: 0.96 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: '100%', opacity: 0.96 }}
            transition={{ duration: 0.36, ease: DRAWER_EASE }}
            drag="y"
            dragControls={dragControls}
            dragListener={false}
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0, bottom: 0.32 }}
            onDragEnd={(_event, info) => {
              if (info.offset.y > 110 || info.velocity.y > 500) {
                onClose();
              }
            }}
            className="relative z-10 flex max-h-[90dvh] w-full max-w-lg flex-col rounded-t-[20px] sm:rounded-[20px] border border-hairline bg-white shadow-2xl"
          >
            {/* Dedicated drag handle zone so body scroll on mobile is never hijacked */}
            <div
              onPointerDown={(event) => dragControls.start(event)}
              style={{ touchAction: 'none' }}
              className="cursor-grab active:cursor-grabbing"
            >
              <div className="flex justify-center pt-3 pb-1 sm:hidden" aria-hidden="true">
                <span className="h-1 w-10 rounded-full bg-hairline" />
              </div>

              <div className="flex items-start justify-between gap-4 border-b border-hairline px-5 py-4">
                <div className="min-w-0">
                  <h2
                    id="bottom-sheet-title"
                    className="font-display text-2xl font-normal text-charcoal leading-tight"
                  >
                    {title}
                  </h2>
                  {subtitle && (
                    <p className="mt-1 text-sm text-stone-ink">{subtitle}</p>
                  )}
                </div>

                <button
                  ref={closeButtonRef}
                  type="button"
                  onPointerDown={(event) => event.stopPropagation()}
                  onClick={onClose}
                  aria-label="Tutup panel"
                  className="tactile-press flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-hairline bg-paper text-charcoal hover:border-charcoal"
                >
                  <X className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                </button>
              </div>
            </div>

            <div
              className="flex-1 overflow-y-auto px-5 py-4"
              style={{ overscrollBehavior: 'contain' }}
            >
              {children}
            </div>

            {footer && (
              <div className="border-t border-hairline bg-white px-5 pt-4 pb-safe rounded-b-[20px]">
                {footer}
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
