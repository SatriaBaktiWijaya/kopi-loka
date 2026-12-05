import { useMemo, useState, type PointerEvent } from 'react';
import { motion } from 'framer-motion';
import { Info, LayoutGrid, List, Plus, Search, X } from 'lucide-react';
import { MENU_CATEGORIES, MENU_ITEMS } from '../../data/kopiLoka';
import { useCart } from '../../context/CartContext';
import type { MenuCategoryId, MenuItem } from '../../types/kopiLoka';
import { formatRupiah } from '../../utils/formatCurrency';
import { HoverPhotoPreview } from '../menu/HoverPhotoPreview';
import { Button } from '../ui/Button';

interface MenuSectionProps {
  onSelectItemForCustomize: (item: MenuItem) => void;
}

type ActiveTab = MenuCategoryId | 'all';
type ViewMode = 'list' | 'grid';

/**
 * Minimalist Lassie Light Editorial Menu:
 * - Clean typography at rest (no noisy 35-photo wall)
 * - Desktop: List / Grid view toggle + GPU floating studio photo card on hover
 * - Mobile: Honest Greens-inspired sticky underline tabs (1 active category default) + tap row to preview photo & customize
 */
export function MenuSection({ onSelectItemForCustomize }: MenuSectionProps) {
  const { getItemQuantity } = useCart();
  const [activeCategory, setActiveCategory] = useState<ActiveTab>('coffee-milk');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<ViewMode>('list');
  const [hoveredItem, setHoveredItem] = useState<MenuItem | null>(null);
  const [pointerPos, setPointerPos] = useState<{ x: number; y: number } | null>(null);

  const trimmedQuery = searchQuery.trim().toLowerCase();

  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      if (trimmedQuery) {
        const haystack = [
          item.name,
          item.description,
          ...item.sensoryTags,
          item.category.replace('-', ' '),
        ]
          .join(' ')
          .toLowerCase();
        return haystack.includes(trimmedQuery);
      }
      if (activeCategory === 'all') return true;
      return item.category === activeCategory;
    });
  }, [activeCategory, trimmedQuery]);

  const groupedByCategory = useMemo(() => {
    return MENU_CATEGORIES.map((category) => ({
      category,
      items: filteredItems.filter((item) => item.category === category.id),
    })).filter((group) => group.items.length > 0);
  }, [filteredItems]);

  const handlePointerEnter = (item: MenuItem, event: PointerEvent<HTMLElement>) => {
    if (event.pointerType !== 'mouse') return;
    setHoveredItem(item);
    setPointerPos({ x: event.clientX, y: event.clientY });
  };

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType !== 'mouse' || !hoveredItem) return;
    setPointerPos({ x: event.clientX, y: event.clientY });
  };

  const handlePointerLeave = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType !== 'mouse') return;
    setHoveredItem(null);
  };

  return (
    <section
      id="menu"
      aria-labelledby="menu-heading"
      className="bg-paper py-16 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        {/* Lassie Minimal Editorial Section Header */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="font-mono-tabular text-xs font-medium uppercase tracking-[0.14em] text-muted">
              Daftar Menu &bull; {MENU_ITEMS.length} Pilihan
            </p>
            <h2
              id="menu-heading"
              className="mt-2 font-display text-4xl sm:text-5xl font-normal tracking-tight text-charcoal leading-[1.08]"
            >
              Racikan dingin.{' '}
              <span className="italic text-stone-ink">Teman duduk.</span>
            </h2>
          </div>

          {/* Search + Desktop List/Grid Switch */}
          <div className="flex w-full flex-col gap-3 sm:flex-row sm:items-end md:w-auto">
            <div className="w-full sm:w-64">
              <label
                htmlFor="menu-search"
                className="mb-1.5 block text-xs font-medium text-muted"
              >
                Cari menu atau rasa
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
                  placeholder="Sebangku, Matcha, Salt Bread..."
                  enterKeyHint="search"
                  className="min-h-[44px] w-full rounded-full border border-control bg-white pl-10 pr-10 text-base text-charcoal placeholder:text-muted focus:border-charcoal"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Hapus pencarian"
                    className="tactile-press absolute right-1.5 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full text-stone-ink hover:bg-sand"
                  >
                    <X className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>

            {/* Desktop List / Grid Toggle */}
            <div
              role="group"
              aria-label="Tampilan daftar menu"
              className="hidden lg:inline-flex items-center rounded-full border border-hairline bg-white p-1"
            >
              <button
                type="button"
                aria-pressed={viewMode === 'list'}
                onClick={() => setViewMode('list')}
                aria-label="Tampilan daftar"
                className={`tactile-press inline-flex min-h-[36px] items-center gap-1.5 rounded-full px-3 text-xs font-medium ${
                  viewMode === 'list'
                    ? 'bg-charcoal text-white'
                    : 'text-stone-ink hover:text-charcoal'
                }`}
              >
                <List className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                List
              </button>
              <button
                type="button"
                aria-pressed={viewMode === 'grid'}
                onClick={() => setViewMode('grid')}
                aria-label="Tampilan grid"
                className={`tactile-press inline-flex min-h-[36px] items-center gap-1.5 rounded-full px-3 text-xs font-medium ${
                  viewMode === 'grid'
                    ? 'bg-charcoal text-white'
                    : 'text-stone-ink hover:text-charcoal'
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                Grid
              </button>
            </div>
          </div>
        </div>

        {/* Honest Iced-Only & QRIS Note */}
        <div className="mt-6 flex items-start gap-2.5 rounded-[12px] bg-sand px-4 py-3 text-xs sm:text-sm text-stone-ink">
          <Info
            className="mt-0.5 h-4 w-4 shrink-0 text-lassie-text"
            strokeWidth={1.75}
            aria-hidden="true"
          />
          <p>
            <strong className="font-semibold text-charcoal">Catatan jendela seduh:</strong>{' '}
            Seluruh minuman disajikan dingin (Iced). Kategori Matcha menggunakan base
            pre-mixed manis standar.{' '}
            <span className="hidden lg:inline">
              Arahkan kursor ke nama menu untuk melihat foto.
            </span>
            <span className="lg:hidden">
              Ketuk nama menu untuk melihat foto dan atur es atau gula.
            </span>
          </p>
        </div>

        {/* Sticky Underline Category Tabs (Mobbin Honest Greens pattern) */}
        <div className="sticky top-[70px] z-20 -mx-4 mt-8 border-b border-hairline bg-paper/95 px-4 sm:-mx-6 sm:px-6">
          <div
            role="tablist"
            aria-label="Kategori menu KOPI LOKA"
            className="no-scrollbar flex items-center gap-1 overflow-x-auto"
            style={{ scrollSnapType: 'x proximity' }}
          >
            {MENU_CATEGORIES.map((category) => (
              <CategoryUnderlineTab
                key={category.id}
                active={!trimmedQuery && activeCategory === category.id}
                onClick={() => {
                  setSearchQuery('');
                  setActiveCategory(category.id);
                }}
                label={category.label}
              />
            ))}
            <CategoryUnderlineTab
              active={!trimmedQuery && activeCategory === 'all'}
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('all');
              }}
              label={`Semua (${MENU_ITEMS.length})`}
            />
          </div>
        </div>

        {/* No-Results State (R-27) */}
        {groupedByCategory.length === 0 ? (
          <div className="mt-10 rounded-[16px] border border-hairline bg-white px-6 py-12 text-center">
            <p className="font-display text-2xl text-charcoal">
              Menu tidak ditemukan untuk &ldquo;{searchQuery}&rdquo;
            </p>
            <p className="mt-2 text-sm text-stone-ink">
              Coba kata kunci lain seperti Sebangku, Matcha, Salt Bread, atau tampilkan semua menu.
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
          <div className="mt-8 space-y-12">
            {groupedByCategory.map(({ category, items }) => (
              <div key={category.id}>
                <div className="mb-3 flex items-baseline justify-between gap-4">
                  <div>
                    <h3 className="font-display text-2xl sm:text-3xl font-normal text-charcoal">
                      {category.label}
                    </h3>
                    <p className="mt-0.5 text-xs sm:text-sm text-muted">
                      {category.shortNote}
                    </p>
                  </div>
                  <span className="font-mono-tabular shrink-0 text-xs text-muted">
                    {items.length} menu
                  </span>
                </div>

                {viewMode === 'list' ? (
                  <div
                    className="divide-y divide-hairline border-y border-hairline"
                    onPointerMove={handlePointerMove}
                  >
                    {items.map((item) => {
                      const qty = getItemQuantity(item.id);
                      const isHovered = hoveredItem?.id === item.id;
                      return (
                        <div
                          key={item.id}
                          onPointerEnter={(e) => handlePointerEnter(item, e)}
                          onPointerLeave={handlePointerLeave}
                          className={`group flex items-center justify-between gap-4 py-4 transition-colors ${
                            isHovered ? 'bg-sand/55 -mx-3 px-3 rounded-[10px]' : ''
                          }`}
                        >
                          <button
                            type="button"
                            onClick={() => onSelectItemForCustomize(item)}
                            className="min-w-0 flex-1 text-left"
                          >
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="text-base font-semibold text-charcoal group-hover:text-lassie-text transition-colors">
                                {item.name}
                              </span>
                              {item.isSignature && (
                                <span className="rounded-full bg-sand px-2 py-0.5 text-[11px] font-medium text-lassie-text">
                                  Andalan
                                </span>
                              )}
                              {item.isPremixedSweet && (
                                <span className="rounded-full border border-hairline bg-white px-2 py-0.5 text-[11px] font-medium text-stone-ink">
                                  Pre-Mixed
                                </span>
                              )}
                            </div>

                            <p className="mt-1 line-clamp-1 text-xs sm:text-sm text-stone-ink">
                              {item.description}
                            </p>

                            <p className="mt-1 text-[11px] font-medium text-muted">
                              {item.sensoryTags.join(' • ')}
                              {item.servedIcedOnly ? ' • Iced' : ''}
                            </p>
                          </button>

                          <div className="flex shrink-0 items-center gap-3 sm:gap-4">
                            <span className="font-mono-tabular text-sm sm:text-base font-medium text-charcoal">
                              {formatRupiah(item.price)}
                            </span>

                            <button
                              type="button"
                              onClick={() => onSelectItemForCustomize(item)}
                              aria-label={`Lihat detail dan tambah ${item.name}`}
                              className={`tactile-press flex h-11 min-w-[44px] items-center justify-center gap-1 rounded-full px-3 text-sm font-semibold ${
                                qty > 0
                                  ? 'bg-lassie text-white'
                                  : 'border border-control bg-white text-charcoal hover:border-charcoal hover:bg-charcoal hover:text-white'
                              }`}
                            >
                              <Plus className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                              {qty > 0 && (
                                <span className="font-mono-tabular text-xs">{qty}</span>
                              )}
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div
                    className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3"
                    onPointerMove={handlePointerMove}
                  >
                    {items.map((item) => {
                      const qty = getItemQuantity(item.id);
                      return (
                        <article
                          key={item.id}
                          onPointerEnter={(e) => handlePointerEnter(item, e)}
                          onPointerLeave={handlePointerLeave}
                          className="flex flex-col justify-between rounded-[14px] border border-hairline bg-white p-5 transition-colors hover:border-control"
                        >
                          <button
                            type="button"
                            onClick={() => onSelectItemForCustomize(item)}
                            className="text-left"
                          >
                            <div className="flex items-start justify-between gap-2">
                              <h4 className="text-base font-semibold text-charcoal">
                                {item.name}
                              </h4>
                              <span className="font-mono-tabular shrink-0 text-sm font-medium text-lassie-text">
                                {formatRupiah(item.price)}
                              </span>
                            </div>

                            <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-stone-ink">
                              {item.description}
                            </p>
                          </button>

                          <div className="mt-4 flex items-center justify-between gap-2 border-t border-hairline pt-3">
                            <span className="truncate text-[11px] font-medium text-muted">
                              {item.sensoryTags[0]}
                              {item.isPremixedSweet ? ' • Pre-Mixed' : ''}
                            </span>

                            <button
                              type="button"
                              onClick={() => onSelectItemForCustomize(item)}
                              aria-label={`Lihat detail dan tambah ${item.name}`}
                              className={`tactile-press flex h-10 min-w-[40px] items-center justify-center gap-1 rounded-full px-3 text-xs font-semibold ${
                                qty > 0
                                  ? 'bg-lassie text-white'
                                  : 'border border-control bg-paper text-charcoal hover:bg-charcoal hover:text-white'
                              }`}
                            >
                              <Plus className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                              {qty > 0 ? qty : 'Pilih'}
                            </button>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Desktop Floating Hover Preview Card */}
      <HoverPhotoPreview item={hoveredItem} position={pointerPos} />
    </section>
  );
}

function CategoryUnderlineTab({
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
      className={`tactile-press relative min-h-[46px] shrink-0 px-3.5 text-sm transition-colors ${
        active
          ? 'font-semibold text-charcoal'
          : 'font-medium text-muted hover:text-charcoal'
      }`}
    >
      <span>{label}</span>
      {active && (
        <motion.span
          layoutId="menu-tab-underline"
          transition={{ duration: 0.24, ease: [0.77, 0, 0.175, 1] }}
          className="absolute inset-x-2 bottom-0 h-[2px] rounded-full bg-lassie"
          aria-hidden="true"
        />
      )}
    </button>
  );
}
