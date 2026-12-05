import { BUSINESS_INFO } from '../data/kopiLoka';
import type { CartItem, OrderDetails, SpotPingDetails } from '../types/kopiLoka';
import { formatRupiah } from './formatCurrency';

export function buildWhatsAppUrl(
  message: string,
  phoneNumber: string = BUSINESS_INFO.whatsapp.activeNumber
): string {
  const normalized = message.replace(/\r\n/g, '\n').trim();
  const cleanPhone = phoneNumber.replace(/[^\d]/g, '');
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(normalized)}`;
}

export function formatDirectOrderMessage(
  items: CartItem[],
  details: OrderDetails
): string {
  const customerName = details.customerName.trim() || 'Tamu KOPI LOKA';
  const total = items.reduce((sum, entry) => sum + entry.item.price * entry.quantity, 0);

  const greeting =
    details.fulfillment === 'dine-in'
      ? 'Halo Barista KOPI LOKA, saya mau pesan via menu web:'
      : 'Halo Barista KOPI LOKA, saya mau pre-order ambil di jendela kasir:';

  const spotSuffix = details.tableOrSpotLabel.trim()
    ? ` - ${details.tableOrSpotLabel.trim()}`
    : '';

  const fulfillmentLine =
    details.fulfillment === 'dine-in'
      ? `Dine-in (${details.seatingArea}${spotSuffix})`
      : `Ambil di Jendela (Estimasi tiba: ${details.pickupEta})`;

  const menuLines = items.map((entry, idx) => {
    const lineTotal = formatRupiah(entry.item.price * entry.quantity);
    const lines = [`${idx + 1}. ${entry.item.name} x${entry.quantity} = ${lineTotal}`];

    if (entry.item.isDrink) {
      const ice = entry.iceLevel ?? 'Normal Ice';
      const sugar = entry.item.isPremixedSweet
        ? 'Pre-Mixed Resep Standar'
        : (entry.sugarLevel ?? 'Normal Sugar');
      lines.push(`   (${ice} | ${sugar})`);
    }

    if (entry.note && entry.note.trim()) {
      lines.push(`   Catatan: ${entry.note.trim()}`);
    }

    return lines.join('\n');
  });

  const blocks = [
    greeting,
    '',
    '*DETAIL PESANAN*',
    `- Nama: ${customerName}`,
    `- Tipe: ${fulfillmentLine}`,
    `- Pembayaran: ${details.paymentMethod}`,
    '',
    '*DAFTAR MENU*',
    ...menuLines,
    '',
    `*ESTIMASI TOTAL: ${formatRupiah(total)}*`,
  ];

  const generalNote = details.generalNote.trim();
  if (generalNote) {
    blocks.push('', `Catatan tambahan: ${generalNote}`);
  }

  blocks.push(
    '',
    details.fulfillment === 'dine-in'
      ? 'Mohon konfirmasi stoknya ya kak, terima kasih.'
      : 'Mohon konfirmasi stoknya ya kak, nanti saya ambil di jendela kasir. Terima kasih.'
  );

  return blocks.join('\n');
}

export function formatSpotPingMessage(details: SpotPingDetails): string {
  const customerName = details.customerName.trim() || 'Tamu KOPI LOKA';
  const formattedTime = details.arrivalTime.replace(':', '.');

  const infoLines = [
    `- Nama: ${customerName}`,
    `- Waktu: ${details.dayLabel}, sekitar jam ${formattedTime} WIB`,
    `- Jumlah: ${details.guestCount} orang`,
    `- Pilihan Area: ${details.preferredArea}`,
  ];

  const purpose = details.purposeNote.trim();
  if (purpose) {
    infoLines.push(`- Catatan: ${purpose}`);
  }

  const areaQuestion =
    details.preferredArea === 'Indoor Hangat'
      ? 'Apakah ruang indoor masih tersedia di jam tersebut kak? Terima kasih.'
      : details.preferredArea === 'Outdoor Bawah Ketapang'
        ? 'Apakah area outdoor bawah ketapang masih aman/tersedia di jam tersebut kak? Terima kasih.'
        : 'Apakah tempat duduk masih tersedia di jam tersebut kak? Terima kasih.';

  return [
    'Halo KOPI LOKA, mau tanya ketersediaan tempat ya kak:',
    '',
    '*INFO KEDATANGAN*',
    ...infoLines,
    '',
    areaQuestion,
  ].join('\n');
}
