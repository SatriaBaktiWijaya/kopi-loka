import { useMemo, useState } from 'react';
import {
  AlertCircle,
  Check,
  Copy,
  MessageCircle,
  Minus,
  Pencil,
  Plus,
  Trash2,
} from 'lucide-react';
import { BUSINESS_INFO } from '../../data/kopiLoka';
import { useCart } from '../../context/CartContext';
import type {
  CartItem,
  FulfillmentType,
  OrderDetails,
  PaymentPreference,
  PickupEta,
  SeatingArea,
} from '../../types/kopiLoka';
import { formatRupiah } from '../../utils/formatCurrency';
import { buildWhatsAppUrl, formatDirectOrderMessage } from '../../utils/whatsapp';
import { BottomSheet } from '../ui/BottomSheet';
import { Button } from '../ui/Button';

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
  onEditCartItem: (entry: CartItem) => void;
}

const SEATING_AREAS: SeatingArea[] = [
  'Outdoor Bawah Ketapang',
  'Indoor Hangat',
  'Bebas (Mana Saja)',
];

const PICKUP_ETAS: PickupEta[] = [
  'Langsung ambil',
  '15 menit lagi',
  '30 menit lagi',
];

const PAYMENT_OPTIONS: PaymentPreference[] = ['QRIS di Kasir', 'Tunai'];

export function CartDrawer({ open, onClose, onEditCartItem }: CartDrawerProps) {
  const { items, subtotal, updateQuantity, removeItem, clearCart, showNotice } =
    useCart();

  const [details, setDetails] = useState<OrderDetails>({
    customerName: '',
    fulfillment: 'dine-in',
    seatingArea: 'Outdoor Bawah Ketapang',
    tableOrSpotLabel: '',
    pickupEta: '15 menit lagi',
    paymentMethod: 'QRIS di Kasir',
    generalNote: '',
  });
  const [nameTouched, setNameTouched] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [copied, setCopied] = useState(false);

  const nameError =
    nameTouched && details.customerName.trim().length === 0
      ? 'Masukkan nama panggilan agar barista mudah memanggil pesananmu.'
      : null;

  const formattedMessage = useMemo(
    () => formatDirectOrderMessage(items, details),
    [items, details]
  );

  const handleSendWhatsApp = () => {
    setNameTouched(true);
    if (items.length === 0 || details.customerName.trim().length === 0) {
      return;
    }
    const url = buildWhatsAppUrl(formattedMessage, BUSINESS_INFO.whatsapp.orderNumber);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleCopyTicket = async () => {
    setNameTouched(true);
    if (items.length === 0 || details.customerName.trim().length === 0) {
      return;
    }
    try {
      await navigator.clipboard.writeText(formattedMessage);
      setCopied(true);
      showNotice('Format pesanan tersalin ke clipboard');
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <BottomSheet
      open={open}
      onClose={onClose}
      title="Keranjang Pesanan"
      subtitle={
        items.length > 0
          ? 'Periksa detail lalu kirim langsung ke WhatsApp barista.'
          : undefined
      }
      footer={
        items.length > 0 && (
          <div className="space-y-3">
            <div className="flex items-baseline justify-between">
              <span className="text-sm text-stone-ink">Estimasi Total (Bayar di Kasir)</span>
              <span className="font-mono-tabular text-lg font-semibold text-charcoal">
                {formatRupiah(subtotal)}
              </span>
            </div>

            <div className="flex flex-col gap-2 sm:flex-row">
              <Button
                variant="primary"
                onClick={handleSendWhatsApp}
                className="flex-1 min-h-[46px]"
              >
                <MessageCircle className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                Kirim Pesanan ke WhatsApp
              </Button>
              <Button variant="secondary" onClick={handleCopyTicket}>
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-ketapang" strokeWidth={2} aria-hidden="true" />
                    Tersalin
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                    Salin
                  </>
                )}
              </Button>
            </div>
          </div>
        )
      }
    >
      {items.length === 0 ? (
        <div className="py-10 text-center">
          <p className="font-display text-2xl text-charcoal">Keranjang masih kosong</p>
          <p className="mt-2 text-sm text-stone-ink">
            Pilih es kopi, matcha, atau camilan hangat dulu dari daftar menu KOPI LOKA.
          </p>
          <div className="mt-5">
            <Button variant="primary" onClick={onClose}>
              Lihat Daftar Menu
            </Button>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          <div>
            <div className="mb-2.5 flex items-center justify-between">
              <h3 className="text-xs font-semibold text-muted">
                Detail Item ({items.length})
              </h3>
              <button
                type="button"
                onClick={clearCart}
                className="inline-flex min-h-[44px] items-center px-1 text-xs font-medium text-muted hover:text-clay-error"
              >
                Kosongkan semua
              </button>
            </div>

            <div className="space-y-3">
              {items.map((entry) => (
                <div
                  key={entry.cartKey}
                  className="rounded-[14px] border border-hairline bg-paper p-3.5"
                >
                  <div className="flex items-start gap-3">
                    <img
                      src={entry.item.photo.src}
                      alt=""
                      width={48}
                      height={48}
                      className="h-12 w-12 shrink-0 rounded-[8px] object-cover bg-sand"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-sm font-semibold text-charcoal">
                          {entry.item.name}
                        </p>
                        <span className="font-mono-tabular shrink-0 text-sm font-medium text-charcoal">
                          {formatRupiah(entry.item.price * entry.quantity)}
                        </span>
                      </div>

                      {entry.item.isDrink && (
                        <p className="mt-0.5 text-xs text-stone-ink">
                          {entry.iceLevel ?? 'Normal Ice'} &bull;{' '}
                          {entry.item.isPremixedSweet
                            ? 'Pre-Mixed Resep Standar'
                            : (entry.sugarLevel ?? 'Normal Sugar')}
                        </p>
                      )}
                      {entry.note && (
                        <p className="mt-1 break-words text-xs text-lassie-text">
                          Catatan: {entry.note}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="mt-3 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => onEditCartItem(entry)}
                      className="tactile-press inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-hairline bg-white px-3.5 text-xs font-medium text-stone-ink hover:border-charcoal hover:text-charcoal"
                    >
                      <Pencil className="h-3 w-3" strokeWidth={1.75} aria-hidden="true" />
                      Ubah
                    </button>

                    <div className="flex min-h-[44px] items-center gap-1 rounded-full border border-hairline bg-white p-0.5">
                      <button
                        type="button"
                        onClick={() =>
                          entry.quantity === 1
                            ? removeItem(entry.cartKey)
                            : updateQuantity(entry.cartKey, -1)
                        }
                        aria-label={
                          entry.quantity === 1
                            ? `Hapus ${entry.item.name}`
                            : `Kurangi jumlah ${entry.item.name}`
                        }
                        className="tactile-press flex h-10 w-10 items-center justify-center rounded-full text-charcoal hover:bg-sand"
                      >
                        {entry.quantity === 1 ? (
                          <Trash2 className="h-3.5 w-3.5 text-clay-error" strokeWidth={1.75} aria-hidden="true" />
                        ) : (
                          <Minus className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                        )}
                      </button>
                      <span className="font-mono-tabular min-w-[1.75rem] text-center text-xs font-semibold text-charcoal">
                        {entry.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(entry.cartKey, 1)}
                        aria-label={`Tambah jumlah ${entry.item.name}`}
                        className="tactile-press flex h-10 w-10 items-center justify-center rounded-full text-charcoal hover:bg-sand"
                      >
                        <Plus className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4 border-t border-hairline pt-5">
            <div>
              <span className="mb-2 block text-sm font-semibold text-charcoal">
                Cara pengambilan
              </span>
              <div className="grid grid-cols-2 gap-2">
                {(
                  [
                    { id: 'dine-in', label: 'Dine-in di Lokasi' },
                    { id: 'pickup', label: 'Ambil di Jendela' },
                  ] as { id: FulfillmentType; label: string }[]
                ).map((mode) => {
                  const active = details.fulfillment === mode.id;
                  return (
                    <button
                      key={mode.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() =>
                        setDetails((prev) => ({ ...prev, fulfillment: mode.id }))
                      }
                      className={`tactile-press min-h-[44px] rounded-full border text-sm font-medium ${
                        active
                          ? 'border-charcoal bg-charcoal text-white font-semibold'
                          : 'border-control bg-white text-charcoal hover:bg-sand'
                      }`}
                    >
                      {mode.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label
                htmlFor="order-customer-name"
                className="mb-1.5 block text-sm font-semibold text-charcoal"
              >
                Nama pemesan <span className="text-lassie-text">*</span>
              </label>
              <input
                id="order-customer-name"
                type="text"
                required
                value={details.customerName}
                onChange={(event) =>
                  setDetails((prev) => ({
                    ...prev,
                    customerName: event.target.value,
                  }))
                }
                onBlur={() => setNameTouched(true)}
                aria-invalid={Boolean(nameError)}
                aria-describedby={nameError ? 'order-name-error' : undefined}
                placeholder="Nama panggilan kamu"
                autoComplete="given-name"
                className={`min-h-[44px] w-full rounded-[10px] border bg-paper px-3.5 text-base text-charcoal placeholder:text-muted focus:bg-white ${
                  nameError ? 'border-clay-error' : 'border-control focus:border-charcoal'
                }`}
              />
              {nameError && (
                <p
                  id="order-name-error"
                  role="alert"
                  className="mt-1.5 flex items-start gap-1.5 text-xs font-medium text-clay-error"
                >
                  <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
                  <span>{nameError}</span>
                </p>
              )}
            </div>

            {details.fulfillment === 'dine-in' ? (
              <>
                <div>
                  <span className="mb-2 block text-sm font-semibold text-charcoal">
                    Area duduk
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {SEATING_AREAS.map((area) => {
                      const active = details.seatingArea === area;
                      return (
                        <button
                          key={area}
                          type="button"
                          aria-pressed={active}
                          onClick={() =>
                            setDetails((prev) => ({ ...prev, seatingArea: area }))
                          }
                          className={`tactile-press min-h-[44px] rounded-full border px-3.5 text-xs sm:text-sm font-medium ${
                            active
                              ? 'border-lassie bg-sand text-lassie-text font-semibold'
                              : 'border-hairline bg-white text-stone-ink hover:border-control'
                          }`}
                        >
                          {area}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="order-spot-label"
                    className="mb-1.5 block text-sm font-semibold text-charcoal"
                  >
                    Patokan meja atau posisi duduk (opsional)
                  </label>
                  <input
                    id="order-spot-label"
                    type="text"
                    value={details.tableOrSpotLabel}
                    onChange={(event) =>
                      setDetails((prev) => ({
                        ...prev,
                        tableOrSpotLabel: event.target.value,
                      }))
                    }
                    placeholder="Contoh: Kursi dekat cermin atau Meja indoor"
                    className="min-h-[44px] w-full rounded-[10px] border border-control bg-paper px-3.5 text-base text-charcoal placeholder:text-muted focus:border-charcoal focus:bg-white"
                  />
                </div>
              </>
            ) : (
              <div>
                <span className="mb-2 block text-sm font-semibold text-charcoal">
                  Estimasi tiba di jendela kasir
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {PICKUP_ETAS.map((eta) => {
                    const active = details.pickupEta === eta;
                    return (
                      <button
                        key={eta}
                        type="button"
                        aria-pressed={active}
                        onClick={() =>
                          setDetails((prev) => ({ ...prev, pickupEta: eta }))
                        }
                        className={`tactile-press min-h-[44px] rounded-full border px-2 text-xs font-medium ${
                          active
                            ? 'border-lassie bg-sand text-lassie-text font-semibold'
                            : 'border-hairline bg-white text-stone-ink hover:border-control'
                        }`}
                      >
                        {eta}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            <div>
              <span className="mb-2 block text-sm font-semibold text-charcoal">
                Rencana pembayaran di kasir
              </span>
              <div className="grid grid-cols-2 gap-2">
                {PAYMENT_OPTIONS.map((option) => {
                  const active = details.paymentMethod === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      aria-pressed={active}
                      onClick={() =>
                        setDetails((prev) => ({ ...prev, paymentMethod: option }))
                      }
                      className={`tactile-press min-h-[44px] rounded-full border text-sm font-medium ${
                        active
                          ? 'border-lassie bg-sand text-lassie-text font-semibold'
                          : 'border-hairline bg-white text-stone-ink hover:border-control'
                      }`}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label
                htmlFor="order-general-note"
                className="mb-1.5 block text-sm font-semibold text-charcoal"
              >
                Catatan tambahan (opsional)
              </label>
              <input
                id="order-general-note"
                type="text"
                value={details.generalNote}
                onChange={(event) =>
                  setDetails((prev) => ({ ...prev, generalNote: event.target.value }))
                }
                placeholder="Contoh: Boleh kabari kalau sudah siap diambil"
                className="min-h-[44px] w-full rounded-[10px] border border-control bg-paper px-3.5 text-base text-charcoal placeholder:text-muted focus:border-charcoal focus:bg-white"
              />
            </div>

            <div className="border-t border-hairline pt-3">
              <button
                type="button"
                aria-expanded={showPreview}
                onClick={() => setShowPreview((prev) => !prev)}
                className="inline-flex min-h-[44px] items-center text-xs font-semibold text-lassie-text underline-offset-4 hover:underline"
              >
                {showPreview
                  ? 'Sembunyikan pratinjau tiket WhatsApp'
                  : 'Lihat pratinjau format pesan WhatsApp'}
              </button>

              {showPreview && (
                <pre className="mt-3 whitespace-pre-wrap break-words rounded-[12px] border border-hairline bg-paper p-3.5 font-sans text-xs leading-relaxed text-charcoal">
                  {formattedMessage}
                </pre>
              )}
            </div>
          </div>
        </div>
      )}
    </BottomSheet>
  );
}
