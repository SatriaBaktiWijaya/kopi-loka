import { describe, expect, it } from 'vitest';
import { MENU_ITEMS } from '../data/kopiLoka';
import type { CartItem, OrderDetails, SpotPingDetails } from '../types/kopiLoka';
import {
  buildWhatsAppUrl,
  formatDirectOrderMessage,
  formatSpotPingMessage,
} from '../utils/whatsapp';

const findItem = (id: string) => {
  const found = MENU_ITEMS.find((m) => m.id === id);
  if (!found) throw new Error(`Missing test item ${id}`);
  return found;
};

describe('WhatsApp payload engineering', () => {
  it('formats dine-in order with drinks, food, notes, and accurate IDR total', () => {
    const items: CartItem[] = [
      {
        cartKey: 'k1',
        item: findItem('kopi-susu-sebangku'),
        quantity: 2,
        iceLevel: 'Less Ice',
        sugarLevel: 'Less Sugar',
      },
      {
        cartKey: 'k2',
        item: findItem('salt-bread'),
        quantity: 1,
        note: 'Tolong dipanaskan sebentar',
      },
    ];

    const details: OrderDetails = {
      customerName: 'Raka',
      fulfillment: 'dine-in',
      seatingArea: 'Outdoor Bawah Ketapang',
      tableOrSpotLabel: 'Kursi dekat cermin',
      pickupEta: '15 menit lagi',
      paymentMethod: 'QRIS di Kasir',
      generalNote: 'Kabari kalau sudah siap ya kak',
    };

    const text = formatDirectOrderMessage(items, details);
    expect(text).toContain('- Nama: Raka');
    expect(text).toContain(
      '- Tipe: Dine-in (Outdoor Bawah Ketapang - Kursi dekat cermin)'
    );
    expect(text).toContain('1. Kopi Susu Sebangku x2 = Rp 44.000');
    expect(text).toContain('(Less Ice | Less Sugar)');
    expect(text).toContain('2. Salt Bread x1 = Rp 13.000');
    expect(text).toContain('Catatan: Tolong dipanaskan sebentar');
    expect(text).toContain('*ESTIMASI TOTAL: Rp 57.000*');
    expect(text).not.toContain('\u2014');
  });

  it('enforces honest Pre-Mixed Resep Standar on Matcha drinks even if another sugar level was passed', () => {
    const items: CartItem[] = [
      {
        cartKey: 'm1',
        item: findItem('pink-cloud-matcha'),
        quantity: 1,
        iceLevel: 'Normal Ice',
        sugarLevel: 'No Sugar',
      },
    ];

    const details: OrderDetails = {
      customerName: 'Dina',
      fulfillment: 'pickup',
      seatingArea: 'Bebas (Mana Saja)',
      tableOrSpotLabel: '',
      pickupEta: '15 menit lagi',
      paymentMethod: 'QRIS di Kasir',
      generalNote: '',
    };

    const text = formatDirectOrderMessage(items, details);
    expect(text).toContain('Ambil di Jendela (Estimasi tiba: 15 menit lagi)');
    expect(text).toContain('(Normal Ice | Pre-Mixed Resep Standar)');
    expect(text).not.toContain('Catatan tambahan:');
  });

  it('formats spot ping reservation message and encodes wa.me URL cleanly', () => {
    const ping: SpotPingDetails = {
      customerName: 'Raka',
      dayLabel: 'Hari ini',
      arrivalTime: '23:00',
      guestCount: 4,
      preferredArea: 'Outdoor Bawah Ketapang',
      purposeNote: 'Mau nugas bareng teman',
    };

    const text = formatSpotPingMessage(ping);
    expect(text).toContain('- Waktu: Hari ini, sekitar jam 23.00 WIB');
    expect(text).toContain('- Jumlah: 4 orang');
    expect(text).toContain('- Pilihan Area: Outdoor Bawah Ketapang');
    expect(text).toContain('- Catatan: Mau nugas bareng teman');

    const url = buildWhatsAppUrl(text, '6285181881733');
    expect(url.startsWith('https://wa.me/6285181881733?text=')).toBe(true);
    expect(url).not.toContain('%0D');
  });
});
