export type MenuCategoryId =
  | 'coffee-milk'
  | 'americano'
  | 'matcha'
  | 'refreshers'
  | 'sweet-bites'
  | 'snack'
  | 'pasta'
  | 'food';

export type SensoryProfile =
  | 'Creamy & Bold'
  | 'Manis Gurih'
  | 'Segar & Fruity'
  | 'Earthiness Matcha'
  | 'Ringan & Manis'
  | 'Gurih Teman Nugas'
  | 'Kenyang Malam'
  | 'Klasik Tanpa Gula';

export type IceLevel = 'Normal Ice' | 'Less Ice' | 'Extra Ice';
export type SugarLevel =
  | 'Normal Sugar'
  | 'Less Sugar'
  | 'No Sugar'
  | 'Pre-Mixed Resep Standar';

export interface MenuCategory {
  id: MenuCategoryId;
  label: string;
  shortNote: string;
}

export interface MenuPhoto {
  src: string;
  alt: string;
  width: number;
  height: number;
  isStudioPreview?: boolean;
}

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategoryId;
  price: number;
  description: string;
  sensoryTags: SensoryProfile[];
  isSignature?: boolean;
  isDrink: boolean;
  servedIcedOnly?: boolean;
  isPremixedSweet?: boolean;
  photo: MenuPhoto;
}

export interface CartItem {
  cartKey: string;
  item: MenuItem;
  quantity: number;
  iceLevel?: IceLevel;
  sugarLevel?: SugarLevel;
  note?: string;
}

export type FulfillmentType = 'dine-in' | 'pickup';
export type SeatingArea =
  | 'Outdoor Bawah Ketapang'
  | 'Indoor Hangat'
  | 'Bebas (Mana Saja)';
export type PaymentPreference = 'QRIS di Kasir' | 'Tunai';
export type PickupEta = 'Langsung ambil' | '15 menit lagi' | '30 menit lagi';

export interface OrderDetails {
  customerName: string;
  fulfillment: FulfillmentType;
  seatingArea: SeatingArea;
  tableOrSpotLabel: string;
  pickupEta: PickupEta;
  paymentMethod: PaymentPreference;
  generalNote: string;
}

export interface SpotPingDetails {
  customerName: string;
  dayLabel: 'Hari ini' | 'Besok';
  arrivalTime: string;
  guestCount: number;
  preferredArea: SeatingArea;
  purposeNote: string;
}

export type DaypartId = 'pagi' | 'siang' | 'malam' | 'dinihari';

export interface DaypartInfo {
  id: DaypartId;
  label: string;
  hoursLabel: string;
  heroCaption: string;
  vibeNote: string;
}

export interface HeroSlide {
  id: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  objectPosition: string;
}

export interface GallerySlide {
  id: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  caption: string;
  tag: string;
}

export interface PracticalFact {
  id: string;
  title: string;
  detail: string;
  isFieldVisitPending?: boolean;
}
