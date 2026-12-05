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
            transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
            className="pointer-events-auto flex items-center justify-between gap-3 rounded-full bg-charcoal px-4 py-2.5 text-sm text-white shadow-xl"
          >
            <span className="min-w-0 truncate pl-1 font-medium">{toast.message}</span>
            <div className="flex shrink-0 items-center gap-1">
              {toast.canUndo && (
                <button
                  type="button"
                  onClick={undoLastAction}
                  className="tactile-press inline-flex min-h-[36px] items-center gap-1 rounded-full bg-white/15 px-3 text-xs font-semibold text-white hover:bg-white/25"
                >
                  <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                  Urungkan
                </button>
              )}
              <button
                type="button"
                onClick={dismissToast}
                aria-label="Tutup notifikasi"
                className="tactile-press flex h-9 w-9 items-center justify-center rounded-full text-white/80 hover:bg-white/15 hover:text-white"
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
