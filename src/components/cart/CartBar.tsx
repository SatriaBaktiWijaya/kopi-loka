import { AnimatePresence, motion } from 'framer-motion';
import { ShoppingBag } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { formatRupiah } from '../../utils/formatCurrency';

interface CartBarProps {
  onOpenDrawer: () => void;
}

/**
 * Single glassmorphic surface on the page (strict antislop R-10 dose cap),
 * hovering cleanly above the mobile safe-area inset when cart has items.
 */
export function CartBar({ onOpenDrawer }: CartBarProps) {
  const { totalCount, subtotal } = useCart();

  return (
    <AnimatePresence>
      {totalCount > 0 && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
          className="bottom-safe fixed inset-x-0 z-30 mx-auto w-[calc(100%-1.5rem)] max-w-xl"
        >
          <button
            type="button"
            onClick={onOpenDrawer}
            aria-label={`Buka keranjang pesanan, ${totalCount} item, total ${formatRupiah(subtotal)}`}
            className="tactile-press cart-bar-glass flex min-h-[58px] w-full items-center justify-between gap-3 rounded-[12px] border border-tungsten/60 px-4 py-3 text-left shadow-2xl"
          >
            <div className="flex min-w-0 items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[8px] bg-tungsten text-espresso">
                <ShoppingBag className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <span className="block truncate text-sm font-semibold text-stucco">
                  {totalCount} item dipilih
                </span>
                <span className="block truncate text-xs text-crema">
                  Atur &amp; kirim via WhatsApp
                </span>
              </div>
            </div>

            <div className="shrink-0 whitespace-nowrap text-right">
              <span className="font-mono-tabular block text-sm sm:text-base font-semibold text-tungsten-soft">
                {formatRupiah(subtotal)}
              </span>
              <span className="block text-[11px] font-medium text-stucco">
                Lihat Pesanan
              </span>
            </div>
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
