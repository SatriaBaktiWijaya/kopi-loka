import { AnimatePresence, motion } from 'framer-motion';
import { RotateCcw, X } from 'lucide-react';
import { useCart } from '../../context/CartContext';

export function ToastNotice() {
  const { toast, undoLastAction, dismissToast, totalCount } = useCart();

  return (
    <div
      aria-live="polite"
      aria-atomic="true"
      className={`pointer-events-none fixed left-1/2 z-40 w-[calc(100%-2rem)] max-w-md -translate-x-1/2 transition-all duration-200 ${
        totalCount > 0 ? 'bottom-24' : 'bottom-6'
      }`}
    >
      <AnimatePresence mode="wait">
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.18 }}
            className="pointer-events-auto flex items-center justify-between gap-3 rounded-[10px] border border-control bg-roast px-4 py-3 text-sm text-stucco shadow-xl"
          >
            <span className="min-w-0 truncate font-medium">{toast.message}</span>
            <div className="flex shrink-0 items-center gap-1.5">
              {toast.canUndo && (
                <button
                  type="button"
                  onClick={undoLastAction}
                  className="tactile-press inline-flex min-h-[36px] items-center gap-1 rounded-[6px] border border-control bg-charcoal px-2.5 text-xs font-semibold text-tungsten-soft hover:border-tungsten"
                >
                  <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                  Urungkan
                </button>
              )}
              <button
                type="button"
                onClick={dismissToast}
                aria-label="Tutup notifikasi"
                className="tactile-press flex h-9 w-9 items-center justify-center rounded-[6px] text-crema hover:bg-charcoal hover:text-stucco"
              >
                <X className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
