import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { CartItem, IceLevel, MenuItem, SugarLevel } from '../types/kopiLoka';

const STORAGE_KEY = 'kopi-loka-cart-v1';

interface ToastState {
  id: number;
  message: string;
  canUndo?: boolean;
}

interface CartContextValue {
  items: CartItem[];
  totalCount: number;
  subtotal: number;
  toast: ToastState | null;
  addItem: (
    item: MenuItem,
    options?: {
      quantity?: number;
      iceLevel?: IceLevel;
      sugarLevel?: SugarLevel;
      note?: string;
    }
  ) => void;
  updateQuantity: (cartKey: string, delta: number) => void;
  removeItem: (cartKey: string) => void;
  replaceCartItem: (
    oldCartKey: string,
    item: MenuItem,
    options: {
      quantity: number;
      iceLevel?: IceLevel;
      sugarLevel?: SugarLevel;
      note?: string;
    }
  ) => void;
  clearCart: () => void;
  undoLastAction: () => void;
  dismissToast: () => void;
  showNotice: (message: string) => void;
  getItemQuantity: (menuItemId: string) => number;
}

const CartContext = createContext<CartContextValue | null>(null);

export function buildCartKey(
  itemId: string,
  iceLevel?: IceLevel,
  sugarLevel?: SugarLevel,
  note?: string
): string {
  return [
    itemId,
    iceLevel ?? '',
    sugarLevel ?? '',
    (note ?? '').trim().toLowerCase(),
  ].join('::');
}

function readInitialCart(): CartItem[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(readInitialCart);
  const [previousSnapshot, setPreviousSnapshot] = useState<CartItem[] | null>(null);
  const [toast, setToast] = useState<ToastState | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota errors in private browsing modes
    }
  }, [items]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => {
      setToast(null);
    }, 3600);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const showToast = useCallback((message: string, canUndo = false) => {
    setToast({ id: Date.now(), message, canUndo });
  }, []);

  const addItem = useCallback(
    (
      item: MenuItem,
      options?: {
        quantity?: number;
        iceLevel?: IceLevel;
        sugarLevel?: SugarLevel;
        note?: string;
      }
    ) => {
      const qty = Math.max(1, options?.quantity ?? 1);
      const iceLevel = item.isDrink ? (options?.iceLevel ?? 'Normal Ice') : undefined;
      const sugarLevel = item.isDrink
        ? item.isPremixedSweet
          ? 'Pre-Mixed Resep Standar'
          : (options?.sugarLevel ?? 'Normal Sugar')
        : undefined;
      const note = (options?.note ?? '').trim();
      const cartKey = buildCartKey(item.id, iceLevel, sugarLevel, note);

      setItems((current) => {
        setPreviousSnapshot(current);
        const existingIndex = current.findIndex((entry) => entry.cartKey === cartKey);
        if (existingIndex >= 0) {
          const updated = [...current];
          updated[existingIndex] = {
            ...updated[existingIndex],
            quantity: updated[existingIndex].quantity + qty,
          };
          return updated;
        }
        return [
          ...current,
          {
            cartKey,
            item,
            quantity: qty,
            iceLevel,
            sugarLevel,
            note: note || undefined,
          },
        ];
      });

      showToast(`Ditambahkan: ${item.name}`, true);
    },
    [showToast]
  );

  const updateQuantity = useCallback((cartKey: string, delta: number) => {
    setItems((current) => {
      setPreviousSnapshot(current);
      return current
        .map((entry) =>
          entry.cartKey === cartKey
            ? { ...entry, quantity: entry.quantity + delta }
            : entry
        )
        .filter((entry) => entry.quantity > 0);
    });
  }, []);

  const removeItem = useCallback(
    (cartKey: string) => {
      setItems((current) => {
        const target = current.find((entry) => entry.cartKey === cartKey);
        if (!target) return current;
        setPreviousSnapshot(current);
        showToast(`Dihapus: ${target.item.name}`, true);
        return current.filter((entry) => entry.cartKey !== cartKey);
      });
    },
    [showToast]
  );

  const replaceCartItem = useCallback(
    (
      oldCartKey: string,
      item: MenuItem,
      options: {
        quantity: number;
        iceLevel?: IceLevel;
        sugarLevel?: SugarLevel;
        note?: string;
      }
    ) => {
      const qty = Math.max(1, options.quantity);
      const iceLevel = item.isDrink ? (options.iceLevel ?? 'Normal Ice') : undefined;
      const sugarLevel = item.isDrink
        ? item.isPremixedSweet
          ? 'Pre-Mixed Resep Standar'
          : (options.sugarLevel ?? 'Normal Sugar')
        : undefined;
      const note = (options.note ?? '').trim();
      const nextKey = buildCartKey(item.id, iceLevel, sugarLevel, note);

      setItems((current) => {
        setPreviousSnapshot(current);
        const withoutOld = current.filter((entry) => entry.cartKey !== oldCartKey);
        const existingIdx = withoutOld.findIndex((entry) => entry.cartKey === nextKey);
        if (existingIdx >= 0) {
          const merged = [...withoutOld];
          merged[existingIdx] = {
            ...merged[existingIdx],
            quantity: merged[existingIdx].quantity + qty,
          };
          return merged;
        }
        return [
          ...withoutOld,
          {
            cartKey: nextKey,
            item,
            quantity: qty,
            iceLevel,
            sugarLevel,
            note: note || undefined,
          },
        ];
      });

      showToast(`Diperbarui: ${item.name}`, true);
    },
    [showToast]
  );

  const clearCart = useCallback(() => {
    setItems((current) => {
      if (current.length === 0) return current;
      setPreviousSnapshot(current);
      showToast('Keranjang dikosongkan', true);
      return [];
    });
  }, [showToast]);

  const undoLastAction = useCallback(() => {
    if (!previousSnapshot) return;
    setItems(previousSnapshot);
    setPreviousSnapshot(null);
    setToast(null);
  }, [previousSnapshot]);

  const dismissToast = useCallback(() => setToast(null), []);
  const showNotice = useCallback((message: string) => showToast(message, false), [showToast]);

  const getItemQuantity = useCallback(
    (menuItemId: string) =>
      items
        .filter((entry) => entry.item.id === menuItemId)
        .reduce((sum, entry) => sum + entry.quantity, 0),
    [items]
  );

  const totalCount = useMemo(
    () => items.reduce((sum, entry) => sum + entry.quantity, 0),
    [items]
  );

  const subtotal = useMemo(
    () => items.reduce((sum, entry) => sum + entry.item.price * entry.quantity, 0),
    [items]
  );

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      totalCount,
      subtotal,
      toast,
      addItem,
      updateQuantity,
      removeItem,
      replaceCartItem,
      clearCart,
      undoLastAction,
      dismissToast,
      showNotice,
      getItemQuantity,
    }),
    [
      items,
      totalCount,
      subtotal,
      toast,
      addItem,
      updateQuantity,
      removeItem,
      replaceCartItem,
      clearCart,
      undoLastAction,
      dismissToast,
      showNotice,
      getItemQuantity,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within CartProvider');
  }
  return ctx;
}
