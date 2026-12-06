import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ShoppingBag } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { formatRupiah } from '../../utils/formatCurrency';

interface CartBarProps {
  onOpenDrawer: () => void;
}

/**
 * High-contrast floating Lassie-style charcoal pill on warm light canvas.
 * Guaranteed single-line price & CTA on 375px mobile viewports.
 */
export function CartBar({ onOpenDrawer }: CartBarProps) {
  const { totalCount, subtotal } = useCart();
  const prefersReducedMotion = useReducedMotion();

  return (
    <AnimatePresence>
      {totalCount > 0 && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
          className="bottom-safe fixed inset-x-0 z-30 mx-auto w-[calc(100%-1.5rem)] max-w-lg"
        >
          <button
            type="button"
            onClick={onOpenDrawer}
            aria-label={`Buka keranjang pesanan, ${totalCount} item, total ${formatRupiah(subtotal)}`}
            className="tactile-press flex min-h-[58px] w-full items-center justify-between gap-3 rounded-full bg-charcoal p-2 pl-2.5 text-left text-white shadow-[0_18px_40px_-10px_rgba(23,22,20,0.38)]"
          >
            <div className="flex min-w-0 items-center gap-3">
              <motion.span
                key={totalCount}
                initial={prefersReducedMotion ? false : { scale: 0.94 }}
                animate={{ scale: prefersReducedMotion ? 1 : [1, 1.12, 1] }}
                transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-lassie text-white"
              >
                <ShoppingBag className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              </motion.span>
              <div className="min-w-0">
                <span className="block truncate text-sm font-semibold text-white">
                  {totalCount} item dipilih
                </span>
                <span className="font-mono-tabular block truncate text-xs text-white/75">
                  {formatRupiah(subtotal)}
                </span>
              </div>
            </div>

            <span className="shrink-0 whitespace-nowrap rounded-full bg-white px-4 py-2.5 text-xs sm:text-sm font-semibold text-charcoal">
              Lihat Pesanan
            </span>
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
