import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Info, Plus, Search, SlidersHorizontal, X } from 'lucide-react';
import { BUSINESS_INFO, MENU_CATEGORIES, MENU_ITEMS } from '../../data/kopiLoka';
import { useCart } from '../../context/CartContext';
import type { MenuCategoryId, MenuItem } from '../../types/kopiLoka';
import { formatCompactK, formatRupiah } from '../../utils/formatCurrency';
import { Button } from '../ui/Button';

interface MenuSectionProps {
  onSelectItemForCustomize: (item: MenuItem) => void;
}

type ActiveTab = 'all' | MenuCategoryId;

export function MenuSection({ onSelectItemForCustomize }: MenuSectionProps) {
  const { addItem, getItemQuantity } = useCart();
  const [activeCategory, setActiveCategory] = useState<ActiveTab>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const trimmedQuery = searchQuery.trim().toLowerCase();

  const signatureItems = useMemo(
    () => MENU_ITEMS.filter((item) => item.isSignature && item.photo),
    []
  );

  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      const matchesCategory =
        activeCategory === 'all' || item.category === activeCategory;
      if (!matchesCategory) return false;
      if (!trimmedQuery) return true;

      const haystack = [
        item.name,
        item.description,
        ...item.sensoryTags,
        item.category.replace('-', ' '),
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(trimmedQuery);
    });
  }, [activeCategory, trimmedQuery]);

  const groupedByCategory = useMemo(() => {
    return MENU_CATEGORIES.map((category) => ({
      category,
      items: filteredItems.filter((item) => item.category === category.id),
    })).filter((group) => group.items.length > 0);
  }, [filteredItems]);

  const handlePrimaryItemAction = (item: MenuItem) => {
    if (item.isDrink) {
      onSelectItemForCustomize(item);
      return;
    }
    addItem(item, { quantity: 1 });
  };

  return (
    <section
      id="menu"
      aria-labelledby="menu-heading"
      className="border-t border-subtle bg-espresso py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Top Context & Search Header (Blank Street mobile clarity + editorial ledger) */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono-tabular text-xs font-medium uppercase tracking-[0.12em] text-tungsten-soft">
              {BUSINESS_INFO.shortLocation} &bull; {BUSINESS_INFO.hoursShort}
            </p>
            <h2
              id="menu-heading"
              className="mt-2 font-display text-3xl sm:text-4xl font-medium tracking-tight text-stucco"
            >
              Daftar Seduh &amp; Teman Duduk
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-crema">
              Seluruh {MENU_ITEMS.length} menu dari papan kasir KOPI LOKA. Pilih langsung untuk
              dirangkai menjadi tiket pesanan WhatsApp tanpa biaya tambahan aplikasi.
            </p>
          </div>

          {/* Search Field with Visible Label (R-39 & 16px anti-zoom) */}
          <div className="w-full lg:max-w-xs">
            <label
              htmlFor="menu-search"
              className="mb-1.5 block text-xs font-medium text-crema"
            >
              Cari menu atau karakter rasa
            </label>
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <input
                id="menu-search"
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Contoh: Sebangku, Salt Bread, fruity..."
                enterKeyHint="search"
                className="min-h-[44px] w-full rounded-[8px] border border-control bg-charcoal pl-10 pr-10 text-base text-stucco placeholder:text-muted focus:border-tungsten"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Hapus kata pencarian"
                  className="tactile-press absolute right-1.5 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-[6px] text-crema hover:bg-roast hover:text-stucco"
                >
                  <X className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Operational Truth Strip (Iced-Only + QRIS) */}
        <div className="mt-6 flex items-start gap-3 rounded-[10px] border border-subtle bg-roast px-4 py-3 text-xs sm:text-sm text-crema">
          <Info
            className="mt-0.5 h-4 w-4 shrink-0 text-tungsten-soft"
            strokeWidth={1.75}
            aria-hidden="true"
          />
          <p>
            <strong className="font-semibold text-stucco">Catatan jendela seduh:</strong>{' '}
            Semua minuman disajikan dingin (Iced). Kategori Matcha memakai base pre-mixed
            manis standar. Pembayaran QRIS atau tunai dilakukan langsung di kasir.
          </p>
        </div>

        {/* Sticky Horizontal Category Rail (Blank Street inspired) */}
        <div className="sticky top-16 z-20 -mx-4 mt-8 border-y border-subtle bg-espresso/95 px-4 py-3 sm:-mx-6 sm:px-6">
          <div
            role="tablist"
            aria-label="Kategori menu KOPI LOKA"
            className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-0.5"
            style={{ scrollSnapType: 'x proximity' }}
          >
            <CategoryTabButton
              active={activeCategory === 'all'}
              onClick={() => setActiveCategory('all')}
              label={`Semua (${MENU_ITEMS.length})`}
            />
            {MENU_CATEGORIES.map((category) => (
              <CategoryTabButton
                key={category.id}
                active={activeCategory === category.id}
                onClick={() => setActiveCategory(category.id)}
                label={category.label}
              />
            ))}
          </div>
        </div>

        {/* Signature 2-Column Photo Cards (Inspired by Blank Street "What's New" cards) */}
        {activeCategory === 'all' && !trimmedQuery && (
          <div className="mt-10">
            <div className="mb-4 flex items-baseline justify-between gap-4">
              <h3 className="font-display text-xl sm:text-2xl font-medium text-stucco">
                Andalan di Meja Lipat
              </h3>
              <span className="font-mono-tabular text-xs text-muted">
                Foto asli KOPI LOKA
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {signatureItems.map((item) => {
                const qty = getItemQuantity(item.id);
                return (
                  <article
                    key={item.id}
                    className="flex flex-col overflow-hidden rounded-[12px] border border-subtle bg-roast"
                  >
                    {item.photo && (
                      <div className="relative aspect-[4/3] w-full overflow-hidden bg-charcoal">
                        <img
                          src={item.photo.src}
                          alt={item.photo.alt}
                          width={item.photo.width}
                          height={item.photo.height}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover"
                        />
                        {item.isDrink && (
                          <span className="absolute left-3 top-3 rounded-full bg-espresso/85 px-2.5 py-1 text-[11px] font-medium text-stucco">
                            Iced
                          </span>
                        )}
                      </div>
                    )}

                    <div className="flex flex-1 flex-col p-4">
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="text-base font-semibold leading-snug text-stucco">
                          {item.name}
                        </h4>
                        <span className="font-mono-tabular shrink-0 text-sm font-medium text-tungsten-soft">
                          {formatCompactK(item.price)}
                        </span>
                      </div>

                      <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-crema">
                        {item.description}
                      </p>

                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {item.sensoryTags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-subtle bg-charcoal px-2.5 py-0.5 text-[11px] font-medium text-crema"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <div className="mt-4 pt-2 flex items-center gap-2">
                        <Button
                          variant={qty > 0 ? 'secondary' : 'primary'}
                          size="sm"
                          onClick={() => handlePrimaryItemAction(item)}
                          className="w-full"
                        >
                          {item.isDrink ? (
                            <>
                              <SlidersHorizontal
                                className="h-3.5 w-3.5"
                                strokeWidth={1.75}
                                aria-hidden="true"
                              />
                              {qty > 0 ? `Tambah Lagi (${qty})` : 'Atur Es & Tambah'}
                            </>
                          ) : (
                            <>
                              <Plus className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                              {qty > 0 ? `Tambah Lagi (${qty})` : 'Tambah ke Pesanan'}
                            </>
                          )}
                        </Button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        )}

        {/* No-Results State (R-27) */}
        {groupedByCategory.length === 0 ? (
          <div className="mt-12 rounded-[12px] border border-subtle bg-roast px-6 py-12 text-center">
            <p className="font-display text-xl text-stucco">
              Menu tidak ditemukan untuk &ldquo;{searchQuery}&rdquo;
            </p>
            <p className="mt-2 text-sm text-crema">
              Coba kata kunci lain seperti Sebangku, Matcha, Salt Bread, atau lihat semua kategori.
            </p>
            <div className="mt-5">
              <Button
                variant="secondary"
                onClick={() => {
                  setSearchQuery('');
                  setActiveCategory('all');
                }}
              >
                Reset Pencarian
              </Button>
            </div>
          </div>
        ) : (
          /* Structured Editorial Menu Ledger */
          <div className="mt-12 space-y-12">
            {groupedByCategory.map(({ category, items }) => (
              <div key={category.id}>
                <div className="mb-4 flex flex-col gap-1 border-b border-subtle pb-3 sm:flex-row sm:items-baseline sm:justify-between">
                  <div>
                    <h3 className="font-display text-2xl font-medium text-stucco">
                      {category.label}
                    </h3>
                    <p className="mt-0.5 text-xs sm:text-sm text-muted">
                      {category.shortNote}
                    </p>
                  </div>
                  <span className="font-mono-tabular text-xs text-muted">
                    {items.length} pilihan
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                  {items.map((item) => (
                    <MenuLedgerRow
                      key={item.id}
                      item={item}
                      quantityInCart={getItemQuantity(item.id)}
                      onQuickAdd={() => handlePrimaryItemAction(item)}
                      onCustomize={() => onSelectItemForCustomize(item)}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function CategoryTabButton({
  active,
  onClick,
  label,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
}) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={active}
      onClick={onClick}
      style={{ scrollSnapAlign: 'start' }}
      className={`tactile-press relative min-h-[44px] shrink-0 rounded-full px-4 text-sm font-medium transition-colors ${
        active
          ? 'text-espresso'
          : 'border border-subtle bg-roast text-crema hover:border-control hover:text-stucco'
      }`}
    >
      {active && (
        <motion.span
          layoutId="active-menu-category"
          transition={{ type: 'spring', stiffness: 420, damping: 36 }}
          className="absolute inset-0 rounded-full bg-tungsten"
          aria-hidden="true"
        />
      )}
      <span className="relative z-10">{label}</span>
    </button>
  );
}

function MenuLedgerRow({
  item,
  quantityInCart,
  onQuickAdd,
  onCustomize,
}: {
  item: MenuItem;
  quantityInCart: number;
  onQuickAdd: () => void;
  onCustomize: () => void;
}) {
  return (
    <article className="flex items-start justify-between gap-4 rounded-[12px] border border-subtle bg-roast p-4 transition-colors hover:border-control">
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
          <h4 className="text-base font-semibold text-stucco">{item.name}</h4>
          <span className="font-mono-tabular text-sm font-medium text-tungsten-soft">
            {formatRupiah(item.price)}
          </span>
        </div>

        <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-crema">
          {item.description}
        </p>

        <div className="mt-3 flex flex-wrap items-center gap-1.5">
          {item.sensoryTags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-subtle bg-charcoal px-2.5 py-0.5 text-[11px] font-medium text-crema"
            >
              {tag}
            </span>
          ))}
          {item.servedIcedOnly && (
            <span className="rounded-full border border-subtle px-2 py-0.5 text-[11px] text-muted">
              Iced
            </span>
          )}
          {item.isPremixedSweet && (
            <span className="rounded-full border border-control px-2 py-0.5 text-[11px] text-tungsten-soft">
              Pre-Mixed
            </span>
          )}
        </div>
      </div>

      <div className="flex shrink-0 flex-col items-end gap-1.5">
        <button
          type="button"
          onClick={onQuickAdd}
          aria-label={
            item.isDrink
              ? `Atur es, gula, dan tambah ${item.name}`
              : `Tambah ${item.name} ke keranjang`
          }
          className={`tactile-press flex h-11 min-w-[44px] items-center justify-center gap-1 rounded-[8px] px-3 text-sm font-semibold ${
            quantityInCart > 0
              ? 'border border-tungsten bg-tungsten text-espresso'
              : 'border border-control bg-charcoal text-stucco hover:border-tungsten hover:text-tungsten-soft'
          }`}
        >
          <Plus className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          {quantityInCart > 0 && (
            <span className="font-mono-tabular text-xs">{quantityInCart}</span>
          )}
        </button>

        {!item.isDrink && (
          <button
            type="button"
            onClick={onCustomize}
            className="text-[11px] font-medium text-muted underline-offset-2 hover:text-crema hover:underline"
          >
            + Catatan
          </button>
        )}
      </div>
    </article>
  );
}
