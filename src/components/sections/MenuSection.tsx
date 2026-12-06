import { useMemo, useRef, useState, type PointerEvent } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Plus, Search, X } from 'lucide-react';
import { MENU_CATEGORIES, MENU_ITEMS } from '../../data/kopiLoka';
import { useCart } from '../../context/CartContext';
import type { MenuCategoryId, MenuItem } from '../../types/kopiLoka';
import { formatRupiah } from '../../utils/formatCurrency';
import { HoverPhotoPreview } from '../menu/HoverPhotoPreview';
import { Button } from '../ui/Button';

interface MenuSectionProps {
  onSelectItemForCustomize: (item: MenuItem) => void;
}

type ActiveSelection = MenuCategoryId | 'all' | null;

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

/**
 * Two-stage progressive Menu experience:
 * - Stage 1 (Initial): Clean visual Category Selector Grid (studio thumbnail + title per category)
 * - Stage 2 (Selected): Smooth enter transition into ultra-minimal Title + Price list
 *   (Avoids AnimatePresence mode="wait" + nested layoutId exit-stall bug when clicking Back)
 */
export function MenuSection({ onSelectItemForCustomize }: MenuSectionProps) {
  const { getItemQuantity } = useCart();
  const sectionRef = useRef<HTMLElement>(null);
  const [selectedCategory, setSelectedCategory] = useState<ActiveSelection>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [hoveredItem, setHoveredItem] = useState<MenuItem | null>(null);
  const [pointerPos, setPointerPos] = useState<{ x: number; y: number } | null>(null);

  const trimmedQuery = searchQuery.trim().toLowerCase();
  const isShowingList = selectedCategory !== null || trimmedQuery.length > 0;

  const categoryCards = useMemo(() => {
    return MENU_CATEGORIES.map((category) => {
      const itemsInCategory = MENU_ITEMS.filter((item) => item.category === category.id);
      const featured =
        itemsInCategory.find((item) => item.isSignature) ?? itemsInCategory[0];
      return {
        ...category,
        count: itemsInCategory.length,
        photo: featured.photo,
      };
    });
  }, []);

  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      if (trimmedQuery) {
        const haystack = [
          item.name,
          ...item.sensoryTags,
          item.category.replace('-', ' '),
        ]
          .join(' ')
          .toLowerCase();
        return haystack.includes(trimmedQuery);
      }
      if (selectedCategory === 'all') return true;
      return item.category === selectedCategory;
    });
  }, [selectedCategory, trimmedQuery]);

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

  const handleBackToCategories = () => {
    setHoveredItem(null);
    setSearchQuery('');
    setSelectedCategory(null);
    // Keep the category grid comfortably in view if the user had scrolled down a long list
    if (sectionRef.current) {
      const rect = sectionRef.current.getBoundingClientRect();
      if (rect.top < 0) {
        sectionRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  return (
    <section
      ref={sectionRef}
      id="menu"
      aria-labelledby="menu-heading"
      className="bg-paper py-16 sm:py-24"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <motion.h2
            id="menu-heading"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.42, ease: EASE_OUT }}
            className="font-display text-4xl sm:text-5xl font-normal tracking-tight text-charcoal leading-[1.06]"
          >
            Racikan dingin.{' '}
            <span className="italic text-stone-ink">Teman duduk.</span>
          </motion.h2>

          <div className="flex items-center gap-2.5">
            {!isShowingList ? (
              <Button
                variant="dark"
                size="sm"
                onClick={() => setSelectedCategory('all')}
              >
                Lihat Semua Menu
              </Button>
            ) : (
              <div className="relative w-full sm:w-64">
                <label htmlFor="menu-search" className="sr-only">
                  Cari menu atau karakter rasa
                </label>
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
                  placeholder="Cari menu atau rasa..."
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
            )}
          </div>
        </div>

        {/* Clean immediate mount transitions (zero mode="wait" stall on Back) */}
        {!isShowingList ? (
          <motion.div
            key="category-grid"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.26, ease: EASE_OUT }}
            className="mt-10 grid grid-cols-2 gap-3.5 sm:grid-cols-4 sm:gap-4"
          >
            {categoryCards.map((cat, idx) => (
              <motion.button
                key={cat.id}
                type="button"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.28,
                  delay: Math.min(idx * 0.035, 0.24),
                  ease: EASE_OUT,
                }}
                onClick={() => setSelectedCategory(cat.id)}
                className="tactile-press group flex flex-col overflow-hidden rounded-[16px] border border-hairline bg-sand/75 p-3 text-center transition-colors hover:border-control hover:bg-white"
              >
                <div className="aspect-[4/3] w-full overflow-hidden rounded-[12px] bg-paper">
                  <img
                    src={cat.photo.src}
                    alt={cat.label}
                    width={cat.photo.width}
                    height={cat.photo.height}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.04]"
                  />
                </div>
                <span className="mt-3.5 pb-1 text-sm sm:text-base font-semibold tracking-tight text-charcoal transition-colors group-hover:text-lassie-text">
                  {cat.label}
                </span>
              </motion.button>
            ))}
          </motion.div>
        ) : (
          <motion.div
            key="menu-list"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.24, ease: EASE_OUT }}
            className="mt-8"
          >
            {/* Back to Categories + Sticky Quick Category Switcher */}
            <div className="sticky top-[70px] z-20 -mx-4 flex items-center gap-2 border-b border-hairline bg-paper/95 px-4 pb-2 pt-1 sm:-mx-6 sm:px-6">
              <button
                type="button"
                onClick={handleBackToCategories}
                className="tactile-press inline-flex min-h-[42px] shrink-0 items-center gap-1.5 rounded-full border border-hairline bg-white px-3.5 text-xs font-semibold text-charcoal hover:border-charcoal"
              >
                <ArrowLeft className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                Kategori
              </button>

              <div
                role="tablist"
                aria-label="Pindah kategori menu"
                className="no-scrollbar flex items-center gap-1 overflow-x-auto"
                style={{ scrollSnapType: 'x proximity' }}
              >
                {MENU_CATEGORIES.map((category) => (
                  <CategoryUnderlineTab
                    key={category.id}
                    active={!trimmedQuery && selectedCategory === category.id}
                    onClick={() => {
                      setSearchQuery('');
                      setSelectedCategory(category.id);
                    }}
                    label={category.label}
                  />
                ))}
                <CategoryUnderlineTab
                  active={!trimmedQuery && selectedCategory === 'all'}
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('all');
                  }}
                  label="Semua"
                />
              </div>
            </div>

            {groupedByCategory.length === 0 ? (
              <div className="mt-10 rounded-[16px] border border-hairline bg-white px-6 py-12 text-center">
                <p className="font-display text-2xl text-charcoal">
                  Menu tidak ditemukan untuk &ldquo;{searchQuery}&rdquo;
                </p>
                <div className="mt-5">
                  <Button
                    variant="secondary"
                    onClick={() => {
                      setSearchQuery('');
                      setSelectedCategory('all');
                    }}
                  >
                    Reset Pencarian
                  </Button>
                </div>
              </div>
            ) : (
              <motion.div
                key={`${selectedCategory ?? 'search'}-${trimmedQuery}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2, ease: EASE_OUT }}
                className="mt-8 space-y-10"
              >
                {groupedByCategory.map(({ category, items }) => (
                  <div key={category.id}>
                    <div className="mb-3 flex items-baseline justify-between">
                      <h3 className="font-display text-2xl sm:text-3xl font-normal text-charcoal">
                        {category.label}
                      </h3>
                      <span className="font-mono-tabular text-xs text-muted">
                        {items.length}
                      </span>
                    </div>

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
                            className={`group flex items-center justify-between gap-4 py-3.5 transition-colors ${
                              isHovered ? 'bg-sand/60 -mx-3 px-3 rounded-[10px]' : ''
                            }`}
                          >
                            <button
                              type="button"
                              onClick={() => onSelectItemForCustomize(item)}
                              className="min-w-0 flex-1 py-1 text-left"
                            >
                              <span className="block truncate text-base sm:text-lg font-medium text-charcoal transition-colors group-hover:text-lassie-text">
                                {item.name}
                              </span>
                            </button>

                            <div className="flex shrink-0 items-center gap-3 sm:gap-4">
                              <span className="font-mono-tabular text-sm sm:text-base text-stone-ink">
                                {formatRupiah(item.price)}
                              </span>

                              <button
                                type="button"
                                onClick={() => onSelectItemForCustomize(item)}
                                aria-label={`Pilih dan tambah ${item.name}`}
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
                  </div>
                ))}
              </motion.div>
            )}
          </motion.div>
        )}
      </div>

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
      className={`tactile-press relative min-h-[44px] shrink-0 px-3 text-sm transition-colors ${
        active
          ? 'font-semibold text-charcoal'
          : 'font-medium text-muted hover:text-charcoal'
      }`}
    >
      <span>{label}</span>
      {active && (
        <motion.span
          layoutId="menu-tab-underline"
          transition={{ duration: 0.22, ease: [0.77, 0, 0.175, 1] }}
          className="absolute inset-x-2 bottom-0 h-[2px] rounded-full bg-lassie"
          aria-hidden="true"
        />
      )}
    </button>
  );
}
