import type {
  DaypartInfo,
  GallerySlide,
  HeroSlide,
  MenuCategory,
  MenuItem,
  MenuPhoto,
  PracticalFact,
} from '../types/kopiLoka';

export const BUSINESS_INFO = {
  brandName: 'KOPI LOKA',
  shortLocation: 'Pakembaran, Bancarkembar (PCW)',
  fullAddress:
    'H6WV+PHJ, Pakembaran, Bancarkembar, Kec. Purwokerto Utara, Kab. Banyumas, Jawa Tengah 53125',
  plusCode: 'H6WV+PHJ',
  coordinates: {
    lat: -7.4038753,
    lng: 109.243404,
    display: '-7.4039, 109.2434',
  },
  googleMapsUrl:
    'https://www.google.com/maps/place/KOPI+LOKA/@-7.4038753,109.243404,17z/data=!4m15!1m8!3m7!1s0x2e655f0028063939:0x1ac1b14977ceea14!2sKOPI+LOKA!8m2!3d-7.4038753!4d109.243404!10e9!16s%2Fg%2F11ntq014zy!3m5!1s0x2e655f0028063939:0x1ac1b14977ceea14!8m2!3d-7.4038753!4d109.243404!10e9!16s%2Fg%2F11ntq014zy',
  rating: {
    score: 4.5,
    reviewCount: 64,
    sourceLabel: 'Google Maps',
  },
  hoursLabel: 'Buka 24 Jam Setiap Hari',
  hoursShort: 'SENIN - MINGGU: 24 JAM',
  /**
   * Single-line switchable WhatsApp configuration.
   * Defaults to KOPI LOKA's verified Google Maps number (+62 851-8188-1733).
   */
  whatsapp: {
    activeNumber: '6285181881733',
    displayNumber: '+62 851-8188-1733',
  },
  // TODO: Ganti ke URL profil resmi IG/TikTok KOPI LOKA setelah konfirmasi saat field visit
  socials: {
    instagram: 'https://www.instagram.com/explore/tags/kopilokapurwokerto/',
    tiktok: 'https://www.tiktok.com/search?q=kopi%20loka%20purwokerto',
  },
} as const;

/**
 * User-curated high-resolution KOPI LOKA photographs for the Hero ambient crossfade slideshow.
 */
export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'loka-069',
    src: '/images/kopi-loka/hero/loka-069-editorial-portrait.jpg',
    alt: 'Paviliun putih KOPI LOKA di bawah pepohonan ketapang rindang dengan cahaya pagi cerah',
    width: 900,
    height: 1600,
    objectPosition: '50% 56%',
  },
  {
    id: 'loka-118',
    src: '/images/kopi-loka/hero/loka-118-editorial-portrait.jpg',
    alt: 'Fasad KOPI LOKA sore hari yang tenang dengan lampu dinding hangat di atas jendela seduh',
    width: 900,
    height: 1600,
    objectPosition: '50% 56%',
  },
  {
    id: 'loka-119',
    src: '/images/kopi-loka/hero/loka-119-editorial-portrait.jpg',
    alt: 'Tampak depan dinding kamprot putih, pintu kayu, dan bangku kayu KOPI LOKA',
    width: 900,
    height: 1600,
    objectPosition: '50% 50%',
  },
  {
    id: 'loka-089',
    src: '/images/kopi-loka/hero/loka-089-editorial-portrait.jpg',
    alt: 'Segelas es kopi susu berlogo LOKA di depan pintu kayu dan kaktus KOPI LOKA',
    width: 900,
    height: 1600,
    objectPosition: '50% 52%',
  },
  {
    id: 'loka-045',
    src: '/images/kopi-loka/hero/loka-045-editorial-portrait.jpg',
    alt: 'Fasad malam KOPI LOKA dengan sorot lampu hangat dan etalase pastry menyala',
    width: 900,
    height: 1600,
    objectPosition: '50% 52%',
  },
  {
    id: 'loka-048',
    src: '/images/kopi-loka/hero/loka-048-editorial-portrait.jpg',
    alt: 'Suasana teduh KOPI LOKA setelah hujan dengan etalase roti hangat dan kursi lipat',
    width: 1200,
    height: 1600,
    objectPosition: '50% 52%',
  },
  {
    id: 'loka-024',
    src: '/images/kopi-loka/hero/loka-024-editorial-portrait.jpg',
    alt: 'Sajian Pisang Aren hangat bertabur gula aren karamel di nampan KOPI LOKA',
    width: 900,
    height: 1600,
    objectPosition: '50% 52%',
  },
];

export const AREA_PHOTOS = {
  outdoor: {
    src: '/images/kopi-loka/ketapang-canopy-seating.jpg',
    alt: 'Area duduk outdoor kursi lipat hitam KOPI LOKA di bawah tajuk pohon ketapang',
    width: 1200,
    height: 1600,
  },
  indoor: {
    src: '/images/kopi-loka/indoor-tori-miso-matcha.jpg',
    alt: 'Meja keramik geometris di ruang indoor hangat KOPI LOKA dengan Tori Miso dan minuman dingin',
    width: 1600,
    height: 1200,
  },
} as const;

export const DAYPARTS: DaypartInfo[] = [
  {
    id: 'pagi',
    label: 'Pagi Habis Gym & Gowes',
    hoursLabel: '05:00 - 10:59 WIB',
    heroCaption:
      'Udara Pakembaran masih sejuk. Habis gym di seberang atau gowes pagi, es kopi sudah siap di jendela.',
    vibeNote:
      'Suasana masih lengang dan teduh di bawah ketapang. Cocok buat istirahat habis olahraga atau foto pagi dengan cahaya alami.',
  },
  {
    id: 'siang',
    label: 'Siang Teduh di Bawah Ketapang',
    hoursLabel: '11:00 - 16:59 WIB',
    heroCaption:
      'Panas Purwokerto diredam tajuk pohon ketapang dan angin siang yang terus lewat.',
    vibeNote:
      'Cahaya matahari tersaring daun ketapang. Pilihan pas buat rehat siang, minum Americano segar, atau ngemil Salt Bread.',
  },
  {
    id: 'malam',
    label: 'Sore & Malam Nongkrong',
    hoursLabel: '17:00 - 22:59 WIB',
    heroCaption:
      'Lampu hangat mulai menyala di dinding kamprot. Kursi lipat dan es kopi siap menemani obrolan malam.',
    vibeNote:
      'Jam paling hidup di KOPI LOKA. Kalau datang beramai-ramai, cek ketersediaan area duduk lewat ping WhatsApp dulu.',
  },
  {
    id: 'dinihari',
    label: 'Tengah Malam & Dini Hari',
    hoursLabel: '23:00 - 04:59 WIB',
    heroCaption:
      'Purwokerto Utara sudah mulai sunyi, tetapi jendela seduh KOPI LOKA tetap terbuka 24 jam.',
    vibeNote:
      'Ritme melambat dan lebih tenang untuk merampungkan tugas, kerja larut, atau sekadar menepi sambil menyantap makanan hangat.',
  },
];

export const SANCTUARY_GALLERY: GallerySlide[] = [
  {
    id: 'night-courtyard',
    src: '/images/kopi-loka/hero-night-courtyard.jpg',
    alt: 'Suasana malam halaman luas KOPI LOKA dengan paviliun putih menyala di bawah pepohonan ketapang tinggi',
    width: 1600,
    height: 900,
    tag: 'Malam di Bawah Ketapang',
    caption:
      'Halaman batu kerikil di bawah pepohonan ketapang tinggi dengan sorot lampu hangat sepanjang malam.',
  },
  {
    id: 'day-pavilion',
    src: '/images/kopi-loka/day-pavilion-ketapang.jpg',
    alt: 'Paviliun putih KOPI LOKA di siang hari dengan lis atap kayu terracotta, cermin kayu, dan kursi lipat outdoor',
    width: 1200,
    height: 1600,
    tag: 'Siang yang Rindang',
    caption:
      'Dinding kamprot putih, lis kayu hangat, dan pohon ketapang rindang dengan tanaman tanduk rusa.',
  },
  {
    id: 'slowbar-window',
    src: '/images/kopi-loka/slowbar-window-qris.jpg',
    alt: 'Jendela pemesanan kayu lipat KOPI LOKA dengan kanopi LOKA, barista berrompi karamel, dan stand QRIS',
    width: 1200,
    height: 1600,
    tag: 'Jendela Slow-Bar & QRIS',
    caption:
      'Sistem self-service cepat langsung di jendela kayu, mendukung pembayaran QRIS dan tunai tanpa antre panjang.',
  },
  {
    id: 'night-cups',
    src: '/images/kopi-loka/night-table-hangout.jpg',
    alt: 'Dua gelas es kopi berlogo LOKA termasuk Tiramisu Cookies di atas meja lipat hitam pada malam hari',
    width: 900,
    height: 1600,
    tag: 'Meja Lipat Malam',
    caption:
      'Kursi dan meja lipat matte-black bergaya slow-bar outdoor yang jadi ciri khas nongkrong di KOPI LOKA.',
  },
];

export const PRACTICAL_FACTS: PracticalFact[] = [
  {
    id: 'seating',
    title: 'Area Outdoor & Ruang Indoor Hangat',
    detail:
      'Mayoritas kursi berada di halaman kerikil rindang bawah pohon ketapang (disarankan cek cuaca saat hujan). Tersedia juga ruang indoor ber-AC dengan kapasitas terbatas.',
  },
  {
    id: 'ordering',
    title: 'Self-Service Jendela Kayu + QRIS',
    detail:
      'Pesan dan ambil langsung di jendela kasir. Pembayaran tersedia via QRIS maupun tunai. Seluruh minuman disajikan dingin (Iced Only).',
  },
  {
    id: 'parking',
    title: 'Parkir Area PCW (Seberang Gym)',
    detail:
      'Menggunakan area parkir Purwokerto City Walk (PCW) tanpa tukang parkir di depan kios. Simpan karcis parkir baik-baik agar terhindar dari denda karcis hilang.',
  },
  {
    id: 'facilities',
    title: 'Toilet & Info Masjid Terdekat',
    detail:
      'Tersedia 1 toilet bersama di area kios. Belum tersedia mushola di lokasi; masjid terdekat berjarak sekitar 300 meter dari area PCW.',
  },
  {
    id: 'wifi-outlets',
    title: 'Wi-Fi & Ketersediaan Stopkontak',
    detail:
      'Detail kecepatan Wi-Fi dan titik colokan sedang dalam tahap konfirmasi saat kunjungan lapangan (field visit) agar informasi tetap akurat.',
    isFieldVisitPending: true,
  },
];

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: 'coffee-milk',
    label: 'Coffee Milk',
    shortNote: 'Signature es kopi susu creamy hingga dessert-inspired cup',
  },
  {
    id: 'americano',
    label: 'Americano',
    shortNote: 'Hitam klasik dan racikan buah segar tanpa susu',
  },
  {
    id: 'matcha',
    label: 'Matcha',
    shortNote: 'Base matcha pre-mixed manis lembut, disajikan dingin',
  },
  {
    id: 'refreshers',
    label: 'Refreshers',
    shortNote: 'Non-kopi segar, soda buah, cokelat, dan air mineral',
  },
  {
    id: 'sweet-bites',
    label: 'Sweet Bites',
    shortNote: 'Salt bread empuk, donat etalase, croissant, dan cheesecake',
  },
  {
    id: 'snack',
    label: 'Snack',
    shortNote: 'Camilan hangat gurih dan manis buat berbagi di meja lipat',
  },
  {
    id: 'pasta',
    label: 'Pasta',
    shortNote: 'Porsi mengenyangkan buat makan sore atau malam',
  },
  {
    id: 'food',
    label: 'Food',
    shortNote: 'Menu berat pengganjal lapar hingga dini hari',
  },
];

/**
 * Cohesive studio editorial & authentic KOPI LOKA preview catalog.
 * Swap any individual entry to real field-visit photography in one line.
 */
const STUDIO_PHOTOS: Record<string, MenuPhoto> = {
  kopiSusu: {
    src: '/images/menu-studio/kopi-susu-sebangku.jpg',
    alt: 'Es kopi susu gula aren dingin di gelas bening',
    width: 1200,
    height: 900,
    isStudioPreview: true,
  },
  scothCloud: {
    src: '/images/menu-studio/scoth-cloud.jpg',
    alt: 'Es kopi susu butterscotch dengan lapisan cold foam lembut',
    width: 1200,
    height: 900,
    isStudioPreview: true,
  },
  tiramisuCookies: {
    src: '/images/menu-studio/tiramisu-cookies.jpg',
    alt: 'Es kopi tiramisu berlapis krim kakao dengan biskuit ladyfinger',
    width: 1200,
    height: 900,
    isStudioPreview: true,
  },
  americanoOg: {
    src: '/images/menu-studio/americano-og.jpg',
    alt: 'Es Americano hitam dingin dengan krema espresso di atas es batu',
    width: 1200,
    height: 900,
    isStudioPreview: true,
  },
  americanoFruity: {
    src: '/images/menu-studio/americano-fruity.jpg',
    alt: 'Es Americano racikan buah berry segar berlapis espresso',
    width: 1200,
    height: 900,
    isStudioPreview: true,
  },
  matchaClassic: {
    src: '/images/menu-studio/matcha-classic.jpg',
    alt: 'Es susu matcha hijau berlapis susu dingin dan es batu',
    width: 1200,
    height: 900,
    isStudioPreview: true,
  },
  pinkCloudMatcha: {
    src: '/images/menu-studio/pink-cloud-matcha.jpg',
    alt: 'Es matcha dingin ditutup krim foam stroberi merah muda di gelas LOKA',
    width: 1200,
    height: 900,
    isStudioPreview: true,
  },
  refresherFruity: {
    src: '/images/menu-studio/refresher-fruity.jpg',
    alt: 'Minuman refresher buah dingin bersoda di gelas LOKA',
    width: 1200,
    height: 900,
    isStudioPreview: true,
  },
  saltBreadReal: {
    src: '/images/kopi-loka/pastry-showcase-saltbread.jpg',
    alt: 'Etalase kaca kayu berisi Salt Bread keemasan dan donat harian KOPI LOKA',
    width: 939,
    height: 1600,
    isStudioPreview: false,
  },
  donutsStudio: {
    src: '/images/menu-studio/donuts-cheesecake.jpg',
    alt: 'Donat brioche krim cokelat dan stroberi di piring keramik matte',
    width: 1200,
    height: 900,
    isStudioPreview: true,
  },
  sweetLocalSnack: {
    src: '/images/menu-studio/sweet-local-snack.jpg',
    alt: 'Pisang goreng gula aren hangat di piring keramik matte',
    width: 1200,
    height: 900,
    isStudioPreview: true,
  },
  savoryPlatter: {
    src: '/images/menu-studio/savory-platter.jpg',
    alt: 'Mix platter kentang goreng, nugget, dan sosis hangat',
    width: 1200,
    height: 900,
    isStudioPreview: true,
  },
  foodReal: {
    src: '/images/kopi-loka/indoor-tori-miso-matcha.jpg',
    alt: 'Hidangan hangat Tori Miso bersama minuman dingin di meja KOPI LOKA',
    width: 1600,
    height: 1200,
    isStudioPreview: false,
  },
  nightCupsReal: {
    src: '/images/kopi-loka/night-table-hangout.jpg',
    alt: 'Minuman cokelat dingin dan es kopi di meja lipat KOPI LOKA',
    width: 900,
    height: 1600,
    isStudioPreview: false,
  },
  pisangArenReal: {
    src: '/images/kopi-loka/hero/loka-024-editorial-portrait.jpg',
    alt: 'Sajian Pisang Aren hangat bertabur gula aren karamel di nampan KOPI LOKA',
    width: 900,
    height: 1600,
    isStudioPreview: false,
  },
  mixPlatterReal: {
    src: '/images/kopi-loka/coffee-mixplatter-pisang.jpg',
    alt: 'Mix Platter hangat bersama es kopi di meja KOPI LOKA',
    width: 1200,
    height: 1600,
    isStudioPreview: false,
  },
  donutsReal: {
    src: '/images/kopi-loka/donuts-camping-table.jpg',
    alt: 'Donat manis KOPI LOKA dan minuman dingin di meja outdoor',
    width: 900,
    height: 1600,
    isStudioPreview: false,
  },
};

/**
 * All 35 verified items and exact IDR prices from KOPI LOKA's October 2026 physical menu.
 */
export const MENU_ITEMS: MenuItem[] = [
  // 1. Coffee Milk
  {
    id: 'kopi-susu-sebangku',
    name: 'Kopi Susu Sebangku',
    category: 'coffee-milk',
    price: 22000,
    description:
      'Es kopi susu andalan KOPI LOKA dengan keseimbangan rasa kopi tebal dan manis lembut yang nyaman diminum pelan.',
    sensoryTags: ['Creamy & Bold', 'Manis Gurih'],
    isSignature: true,
    isDrink: true,
    servedIcedOnly: true,
    photo: STUDIO_PHOTOS.kopiSusu,
  },
  {
    id: 'scoth',
    name: 'Scoth',
    category: 'coffee-milk',
    price: 23000,
    description:
      'Es kopi susu dengan sentuhan butterscotch hangat yang manis gurih di akhir tegukan.',
    sensoryTags: ['Creamy & Bold', 'Manis Gurih'],
    isDrink: true,
    servedIcedOnly: true,
    photo: STUDIO_PHOTOS.scothCloud,
  },
  {
    id: 'hazel',
    name: 'Hazel',
    category: 'coffee-milk',
    price: 23000,
    description:
      'Perpaduan espresso, susu dingin, dan aroma kacang hazelnut panggang yang halus.',
    sensoryTags: ['Creamy & Bold'],
    isDrink: true,
    servedIcedOnly: true,
    photo: STUDIO_PHOTOS.kopiSusu,
  },
  {
    id: 'caramela',
    name: 'Caramela',
    category: 'coffee-milk',
    price: 23000,
    description:
      'Es kopi susu karamel dengan tekstur creamy yang pas menemani sore santai.',
    sensoryTags: ['Creamy & Bold', 'Ringan & Manis'],
    isDrink: true,
    servedIcedOnly: true,
    photo: STUDIO_PHOTOS.kopiSusu,
  },
  {
    id: 'scoth-and-cloud',
    name: 'Scoth & Cloud',
    category: 'coffee-milk',
    price: 26000,
    description:
      'Racikan butterscotch coffee milk ditutup lapisan krim dingin lembut di bagian atas.',
    sensoryTags: ['Creamy & Bold', 'Manis Gurih'],
    isSignature: true,
    isDrink: true,
    servedIcedOnly: true,
    photo: STUDIO_PHOTOS.scothCloud,
  },
  {
    id: 'tiramisu-cookies',
    name: 'Tiramisu Cookies',
    category: 'coffee-milk',
    price: 28000,
    description:
      'Es kopi tiramisu berlapis krim lembut dan taburan kakao, disajikan lengkap dengan biskuit ladyfinger di atas cup.',
    sensoryTags: ['Creamy & Bold', 'Ringan & Manis'],
    isSignature: true,
    isDrink: true,
    servedIcedOnly: true,
    photo: STUDIO_PHOTOS.tiramisuCookies,
  },

  // 2. Americano
  {
    id: 'americano-og',
    name: 'Americano OG',
    category: 'americano',
    price: 15000,
    description:
      'Espresso dingin murni yang bersih dan lugas. Pilihan paling jujur untuk melek saat lembur atau habis gowes.',
    sensoryTags: ['Klasik Tanpa Gula'],
    isDrink: true,
    servedIcedOnly: true,
    photo: STUDIO_PHOTOS.americanoOg,
  },
  {
    id: 'peach-splash',
    name: 'Peach Splash',
    category: 'americano',
    price: 25000,
    description:
      'Americano dingin dipadukan sensasi buah persik manis segar yang ringan di tenggorokan.',
    sensoryTags: ['Segar & Fruity'],
    isDrink: true,
    servedIcedOnly: true,
    photo: STUDIO_PHOTOS.americanoFruity,
  },
  {
    id: 'berry-breeze',
    name: 'Berry Breeze',
    category: 'americano',
    price: 25000,
    description:
      'Favorit pengunjung siang hari: kopi hitam dingin bertemu rasa berry cerah yang menyegarkan.',
    sensoryTags: ['Segar & Fruity'],
    isSignature: true,
    isDrink: true,
    servedIcedOnly: true,
    photo: STUDIO_PHOTOS.americanoFruity,
  },

  // 3. Matcha
  {
    id: 'matcha-original',
    name: 'Matcha',
    category: 'matcha',
    price: 19000,
    description:
      'Es susu matcha dingin yang creamy dan manis lembut. Menggunakan base matcha pre-mixed standar.',
    sensoryTags: ['Earthiness Matcha'],
    isDrink: true,
    servedIcedOnly: true,
    isPremixedSweet: true,
    photo: STUDIO_PHOTOS.matchaClassic,
  },
  {
    id: 'cornmilk-matcha',
    name: 'Cornmilk Matcha',
    category: 'matcha',
    price: 25000,
    description:
      'Paduan susu jagung manis gurih di bawah dengan lapisan matcha dingin di atasnya.',
    sensoryTags: ['Earthiness Matcha', 'Manis Gurih'],
    isDrink: true,
    servedIcedOnly: true,
    isPremixedSweet: true,
    photo: STUDIO_PHOTOS.matchaClassic,
  },
  {
    id: 'pink-cloud-matcha',
    name: 'Pink Cloud Matcha',
    category: 'matcha',
    price: 27000,
    description:
      'Matcha susu dingin ditutup foam stroberi merah muda yang lembut di setiap tegukan.',
    sensoryTags: ['Earthiness Matcha', 'Ringan & Manis'],
    isSignature: true,
    isDrink: true,
    servedIcedOnly: true,
    isPremixedSweet: true,
    photo: STUDIO_PHOTOS.pinkCloudMatcha,
  },

  // 4. Refreshers
  {
    id: 'mineral',
    name: 'Mineral',
    category: 'refreshers',
    price: 7000,
    description: 'Air mineral kemasan dingin untuk pelepas dahaga cepat.',
    sensoryTags: ['Klasik Tanpa Gula'],
    isDrink: true,
    servedIcedOnly: true,
    photo: STUDIO_PHOTOS.americanoOg,
  },
  {
    id: 'lychee-tea',
    name: 'Lychee Tea',
    category: 'refreshers',
    price: 14000,
    description: 'Es teh leci segar dengan rasa manis ringan untuk cuaca siang Purwokerto.',
    sensoryTags: ['Segar & Fruity'],
    isDrink: true,
    servedIcedOnly: true,
    photo: STUDIO_PHOTOS.refresherFruity,
  },
  {
    id: 'mango-fizzz',
    name: 'Mango Fizzz',
    category: 'refreshers',
    price: 16000,
    description: 'Minuman soda dingin beraroma mangga cerah dengan sensasi karbonasi segar.',
    sensoryTags: ['Segar & Fruity'],
    isDrink: true,
    servedIcedOnly: true,
    photo: STUDIO_PHOTOS.refresherFruity,
  },
  {
    id: 'sun-kiss-punch',
    name: 'Sun Kiss Punch',
    category: 'refreshers',
    price: 18000,
    description: 'Mocktail citrus dingin yang asam manis menyegarkan tanpa kafein.',
    sensoryTags: ['Segar & Fruity'],
    isDrink: true,
    servedIcedOnly: true,
    photo: STUDIO_PHOTOS.refresherFruity,
  },
  {
    id: 'cornmilk',
    name: 'Cornmilk',
    category: 'refreshers',
    price: 17000,
    description: 'Susu jagung dingin bertekstur lembut dengan rasa manis gurih khas non-kopi.',
    sensoryTags: ['Manis Gurih'],
    isDrink: true,
    servedIcedOnly: true,
    photo: STUDIO_PHOTOS.scothCloud,
  },
  {
    id: 'chocolate-hazelnut',
    name: 'Chocolate Hazelnut',
    category: 'refreshers',
    price: 19000,
    description: 'Es cokelat pekat berpadu sirup hazelnut manis hangat bagi yang sedang jeda dari kopi.',
    sensoryTags: ['Creamy & Bold', 'Ringan & Manis'],
    isDrink: true,
    servedIcedOnly: true,
    photo: STUDIO_PHOTOS.nightCupsReal,
  },

  // 5. Sweet Bites
  {
    id: 'salt-bread',
    name: 'Salt Bread',
    category: 'sweet-bites',
    price: 13000,
    description:
      'Roti mentega lembut dengan sentuhan gurih garam di permukaan. Pas dinikmati bareng Americano atau Kopi Susu.',
    sensoryTags: ['Manis Gurih'],
    isSignature: true,
    isDrink: false,
    photo: STUDIO_PHOTOS.saltBreadReal,
  },
  {
    id: 'donut-blackforest',
    name: 'Donut Blackforest',
    category: 'sweet-bites',
    price: 16000,
    description: 'Donat empuk bertabur cokelat serut dan krim manis dari etalase harian KOPI LOKA.',
    sensoryTags: ['Ringan & Manis'],
    isDrink: false,
    photo: STUDIO_PHOTOS.donutsStudio,
  },
  {
    id: 'donut-strawberry',
    name: 'Donut Strawberry',
    category: 'sweet-bites',
    price: 16000,
    description: 'Donat lembut berlapis krim segar dan potongan stroberi manis.',
    sensoryTags: ['Ringan & Manis'],
    isDrink: false,
    photo: STUDIO_PHOTOS.donutsReal,
  },
  {
    id: 'croissant',
    name: 'Croissant',
    category: 'sweet-bites',
    price: 20000,
    description: 'Pastry mentega berlapis renyah, teman klasik untuk kopi susu pagi maupun malam.',
    sensoryTags: ['Manis Gurih'],
    isDrink: false,
    photo: STUDIO_PHOTOS.saltBreadReal,
  },
  {
    id: 'cheesecake',
    name: 'Cheesecake',
    category: 'sweet-bites',
    price: 35000,
    description: 'Potongan cheesecake lembut dan kaya rasa yang jadi favorit pencinta dessert di KOPI LOKA.',
    sensoryTags: ['Ringan & Manis', 'Creamy & Bold'],
    isDrink: false,
    photo: STUDIO_PHOTOS.donutsStudio,
  },

  // 6. Snack
  {
    id: 'pisang-aren',
    name: 'Pisang Aren',
    category: 'snack',
    price: 16000,
    description: 'Pisang goreng hangat dengan taburan gula aren karamel yang manis legit.',
    sensoryTags: ['Manis Gurih', 'Gurih Teman Nugas'],
    isDrink: false,
    photo: STUDIO_PHOTOS.pisangArenReal,
  },
  {
    id: 'ketan-susu',
    name: 'Ketan Susu',
    category: 'snack',
    price: 16000,
    description: 'Ketan hangat pulen disiram susu kental manis, comfort snack klasik malam Purwokerto.',
    sensoryTags: ['Manis Gurih', 'Kenyang Malam'],
    isDrink: false,
    photo: STUDIO_PHOTOS.sweetLocalSnack,
  },
  {
    id: 'french-fries',
    name: 'French Fries',
    category: 'snack',
    price: 16000,
    description: 'Kentang goreng crinkle renyah hangat untuk camilan santai sambil ngobrol.',
    sensoryTags: ['Gurih Teman Nugas'],
    isDrink: false,
    photo: STUDIO_PHOTOS.savoryPlatter,
  },
  {
    id: 'dimsum',
    name: 'Dimsum',
    category: 'snack',
    price: 18000,
    description: 'Dimsum kukus hangat gurih dengan saus cocolan untuk pengganjal lapar ringan.',
    sensoryTags: ['Gurih Teman Nugas'],
    isDrink: false,
    photo: STUDIO_PHOTOS.savoryPlatter,
  },
  {
    id: 'wonton-goreng',
    name: 'Wonton Goreng',
    category: 'snack',
    price: 18000,
    description: 'Pangsit goreng renyah gurih yang cocok dibagi beramai-ramai di meja lipat.',
    sensoryTags: ['Gurih Teman Nugas'],
    isDrink: false,
    photo: STUDIO_PHOTOS.savoryPlatter,
  },
  {
    id: 'mix-platter',
    name: 'Mix Platter',
    category: 'snack',
    price: 23000,
    description: 'Satu porsi berbagi berisi kentang goreng, sosis, dan nugget renyah.',
    sensoryTags: ['Gurih Teman Nugas', 'Kenyang Malam'],
    isDrink: false,
    photo: STUDIO_PHOTOS.mixPlatterReal,
  },

  // 7. Pasta
  {
    id: 'pasta-carbonara',
    name: 'Pasta Carbonara',
    category: 'pasta',
    price: 22000,
    description: 'Pasta saus krim keju gurih hangat yang nyaman disantap malam hari.',
    sensoryTags: ['Creamy & Bold', 'Kenyang Malam'],
    isDrink: false,
    photo: STUDIO_PHOTOS.foodReal,
  },
  {
    id: 'pasta-bolognese',
    name: 'Pasta Bolognese',
    category: 'pasta',
    price: 22000,
    description: 'Pasta saus tomat daging gurih dengan rasa seimbang dan porsi pas.',
    sensoryTags: ['Kenyang Malam'],
    isDrink: false,
    photo: STUDIO_PHOTOS.foodReal,
  },

  // 8. Food
  {
    id: 'tori-miso',
    name: 'Tori Miso',
    category: 'food',
    price: 18000,
    description:
      'Mie gurih berbumbu miso dengan telur rebus, jamur kuping, dan daun bawang segar.',
    sensoryTags: ['Kenyang Malam', 'Gurih Teman Nugas'],
    isSignature: true,
    isDrink: false,
    photo: STUDIO_PHOTOS.foodReal,
  },
  {
    id: 'bubur-ayam',
    name: 'Bubur Ayam',
    category: 'food',
    price: 23000,
    description:
      'Semangkuk bubur ayam hangat yang dicari saat dini hari atau sarapan pagi habis olahraga.',
    sensoryTags: ['Kenyang Malam'],
    isDrink: false,
    photo: STUDIO_PHOTOS.foodReal,
  },
  {
    id: 'nasi-kulit',
    name: 'Nasi Kulit',
    category: 'food',
    price: 23000,
    description: 'Nasi hangat dengan kulit ayam goreng renyah gurih pengganjal lapar malam.',
    sensoryTags: ['Kenyang Malam', 'Gurih Teman Nugas'],
    isDrink: false,
    photo: STUDIO_PHOTOS.foodReal,
  },
  {
    id: 'ayam-lada-hitam',
    name: 'Ayam Lada Hitam',
    category: 'food',
    price: 23000,
    description: 'Nasi ayam saus lada hitam hangat dengan rasa pedas lada yang menggugah selera.',
    sensoryTags: ['Kenyang Malam'],
    isDrink: false,
    photo: STUDIO_PHOTOS.foodReal,
  },
];
