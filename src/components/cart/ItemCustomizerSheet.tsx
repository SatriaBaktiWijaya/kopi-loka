import { useEffect, useState } from 'react';
import { Info, Minus, Plus } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import type { CartItem, IceLevel, MenuItem, SugarLevel } from '../../types/kopiLoka';
import { formatRupiah } from '../../utils/formatCurrency';
import { BottomSheet } from '../ui/BottomSheet';
import { Button } from '../ui/Button';

const ICE_OPTIONS: IceLevel[] = ['Normal Ice', 'Less Ice', 'Extra Ice'];
const SUGAR_OPTIONS: Exclude<SugarLevel, 'Pre-Mixed Resep Standar'>[] = [
  'Normal Sugar',
  'Less Sugar',
  'No Sugar',
];

interface ItemCustomizerSheetProps {
  item: MenuItem | null;
  editingEntry?: CartItem | null;
  onClose: () => void;
}

export function ItemCustomizerSheet({
  item,
  editingEntry = null,
  onClose,
}: ItemCustomizerSheetProps) {
  const { addItem, replaceCartItem } = useCart();

  const [quantity, setQuantity] = useState(1);
  const [iceLevel, setIceLevel] = useState<IceLevel>('Normal Ice');
  const [sugarLevel, setSugarLevel] = useState<SugarLevel>('Normal Sugar');
  const [note, setNote] = useState('');

  useEffect(() => {
    if (!item) return;
    if (editingEntry) {
      setQuantity(editingEntry.quantity);
      setIceLevel(editingEntry.iceLevel ?? 'Normal Ice');
      setSugarLevel(
        item.isPremixedSweet
          ? 'Pre-Mixed Resep Standar'
          : (editingEntry.sugarLevel ?? 'Normal Sugar')
      );
      setNote(editingEntry.note ?? '');
    } else {
      setQuantity(1);
      setIceLevel('Normal Ice');
      setSugarLevel(item.isPremixedSweet ? 'Pre-Mixed Resep Standar' : 'Normal Sugar');
      setNote('');
    }
  }, [item, editingEntry]);

  const handleConfirm = () => {
    if (!item) return;

    const payload = {
      quantity,
      iceLevel: item.isDrink ? iceLevel : undefined,
      sugarLevel: item.isDrink
        ? item.isPremixedSweet
          ? ('Pre-Mixed Resep Standar' as const)
          : sugarLevel
        : undefined,
      note: note.trim(),
    };

    if (editingEntry) {
      replaceCartItem(editingEntry.cartKey, item, payload);
    } else {
      addItem(item, payload);
    }

    onClose();
  };

  const lineTotal = item ? item.price * quantity : 0;

  return (
    <BottomSheet
      open={Boolean(item)}
      onClose={onClose}
      title={item?.name ?? ''}
      subtitle={
        item
          ? `${formatRupiah(item.price)}${item.servedIcedOnly ? ' • Disajikan Dingin (Iced)' : ''}`
          : undefined
      }
      footer={
        item && (
          <div className="flex items-center gap-3">
            <div className="flex min-h-[44px] items-center rounded-[8px] border border-control bg-charcoal px-1">
              <button
                type="button"
                onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                disabled={quantity <= 1}
                aria-label="Kurangi jumlah item"
                className="tactile-press flex h-10 w-10 items-center justify-center rounded-[6px] text-stucco hover:bg-roast disabled:opacity-35"
              >
                <Minus className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              </button>
              <span className="font-mono-tabular min-w-[2.25rem] text-center text-sm font-semibold text-stucco">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((prev) => Math.min(20, prev + 1))}
                aria-label="Tambah jumlah item"
                className="tactile-press flex h-10 w-10 items-center justify-center rounded-[6px] text-stucco hover:bg-roast"
              >
                <Plus className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              </button>
            </div>

            <Button variant="primary" onClick={handleConfirm} className="flex-1">
              {editingEntry ? 'Simpan Perubahan' : 'Tambah'} &bull;{' '}
              <span className="font-mono-tabular">{formatRupiah(lineTotal)}</span>
            </Button>
          </div>
        )
      }
    >
      {item && (
        <div className="space-y-5">
          <p className="text-sm leading-relaxed text-crema">{item.description}</p>

          {/* Ice Level (Beverages only) */}
          {item.isDrink && (
            <div>
              <span className="mb-2 block text-sm font-semibold text-stucco">
                Takaran Es (Iced Only)
              </span>
              <div className="grid grid-cols-3 gap-2">
                {ICE_OPTIONS.map((option) => {
                  const active = iceLevel === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setIceLevel(option)}
                      className={`tactile-press min-h-[44px] rounded-[8px] border px-2 text-xs sm:text-sm font-medium ${
                        active
                          ? 'border-tungsten bg-tungsten text-espresso font-semibold'
                          : 'border-control bg-charcoal text-stucco hover:border-tungsten-soft'
                      }`}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Sugar Level with Real Pre-Mixed Matcha Safeguard */}
          {item.isDrink && (
            <div>
              <span className="mb-2 block text-sm font-semibold text-stucco">
                Tingkat Manis
              </span>

              {item.isPremixedSweet ? (
                <div className="rounded-[10px] border border-control bg-espresso p-3.5">
                  <div className="flex items-start gap-2.5">
                    <Info
                      className="mt-0.5 h-4 w-4 shrink-0 text-tungsten-soft"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <div className="text-xs sm:text-sm leading-relaxed text-crema">
                      <p className="font-semibold text-stucco">
                        Pre-Mixed Resep Standar
                      </p>
                      <p className="mt-1">
                        Base matcha di KOPI LOKA sudah diracik manis sejak awal, jadi opsi
                        tanpa gula tidak tersedia untuk kategori ini.
                      </p>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-3 gap-2">
                  {SUGAR_OPTIONS.map((option) => {
                    const active = sugarLevel === option;
                    return (
                      <button
                        key={option}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setSugarLevel(option)}
                        className={`tactile-press min-h-[44px] rounded-[8px] border px-2 text-xs sm:text-sm font-medium ${
                          active
                            ? 'border-tungsten bg-tungsten text-espresso font-semibold'
                            : 'border-control bg-charcoal text-stucco hover:border-tungsten-soft'
                        }`}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* Per-item Note */}
          <div>
            <label
              htmlFor="customizer-note"
              className="mb-1.5 block text-sm font-semibold text-stucco"
            >
              Catatan untuk barista (opsional)
            </label>
            <input
              id="customizer-note"
              type="text"
              maxLength={120}
              value={note}
              onChange={(event) => setNote(event.target.value)}
              placeholder={
                item.isDrink
                  ? 'Contoh: Jangan terlalu manis, sedotan dipisah...'
                  : 'Contoh: Tolong dipanaskan sebentar, saus terpisah...'
              }
              className="min-h-[44px] w-full rounded-[8px] border border-control bg-charcoal px-3.5 text-base text-stucco placeholder:text-muted focus:border-tungsten"
            />
          </div>
        </div>
      )}
    </BottomSheet>
  );
}
