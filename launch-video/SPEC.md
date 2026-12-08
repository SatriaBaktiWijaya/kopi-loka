# SPEC — KOPI LOKA Launch Film (*Jam Satu Malam di Pakembaran*)

GOAL:    Penonton merasakan leganya pengalaman web & mobile KOPI LOKA — dibuka dari tampilan landing page desktop yang menggulir & memudar ke suasana 00:48 WIB buka 24 jam, alur pesan kustomisasi, ragam 8 kategori • 35 menu tambahan, tampilan mobile-web (ikon LOKA, SplashScreen, CartBar, BottomSheet), hingga booking spot ke WhatsApp.
OUTPUT:  HyperFrames, 1920 x 1080, 30 fps
TIME:    49.0 s x 30 fps = 1470 frames (tanpa musik BGM saat ini; SFX taktil & transisi tersinkron ke frame aksi)
LOOK:    ground #FAF9F6 (brand paper utama), #F2EFE9 (warm sand panel), #171614 (charcoal espresso frame & late-night desk), #24120A (roast card), #E4DFD7 (hairline 2px border);
         ink #171614 di kertas terang, #FAF9F6 / #FFFFFF di permukaan gelap/foto, #57534E teks sekunder;
         accent #C9490B / #B23F08 (burnt orange CTA & slot aktif), #74B881 / #166534 (titik & status hidup 24 jam);
         display face 'Newsreader' (400 normal & 400 italic, local .woff2), 64–96px, tracking -0.025em;
         body/UI/tabular face 'Plus Jakarta Sans' (400/500/600/700, local .woff2), minimum 28px untuk semua label terbaca, tracking -0.01em (tabular-nums untuk jam & harga);
         medium: perpaduan landing web, UI asli KOPI LOKA, perangkat mobile/PWA showcase (`favicon.svg`, SplashScreen, CartBar, BottomSheet), foto asli Pakembaran (.webp), dan garis vektor SVG traced;
         light & depth: shadow 0 24px 56px -12px rgba(23,22,20,0.22), radial scrim gelap lembut 55–80% di atas foto malam, film grain overlay SVG 2.5% (98 finite steps).
OBJECTS: 1) Landing page Hero KOPI LOKA (loka-069) + floating pill navbar + below-fold Sanctuary peek (loka-118);
         2) Kartu tanda tutup "LAST ORDER 21:30 — TUTUP" & jam digital "00:48 WIB" di meja malam hangat, flip menjadi "Buka 24 Jam • Pakembaran, PCW";
         3) Frame Band 1 KOPI LOKA (#171614 rounded 28px): foto fasad malam (loka-045) + kartu Kopi Susu Sebangku 22K;
         4) Sheet ItemCustomizer (Less Ice / Less Sugar / Tambah Rp 22.000) & CartDrawer (Kopi Susu Sebangku + Tori Miso = Rp 40.000) + kartu WhatsApp;
         5) Showcase Menu Tambahan (8 Kategori • 35 Menu): Pink Cloud Matcha (27K), Berry Breeze (25K), Salt Bread (13K), Pisang Aren (16K), Tori Miso (18K), Pasta Carbonara (22K);
         6) Mobile Web / PWA Showcase dalam frame smartphone tegak: ikon aplikasi LOKA (`favicon.svg`), SplashScreen.tsx gelap, kartu Sun Kiss (18K) & Donut, sticky CartBar (Rp 40.000), & BottomSheet booking;
         7) Panel Booking Spot 24 Jam + LokaCupMascot + Peta Isometrik 3D Pakembaran (H6WV+PHJ);
         8) Foto courtyard malam asli (hero-night-courtyard.webp) & BrandMark SVG KOPI LOKA + CTA akhir.
MOTION:  enter: expo.out / power4.out (14–22f, blur 6px->0 untuk judul agar posisi teks tetap mati saat dibaca);
         move: power2.inOut (16–24f untuk morph kontainer, scroll landing, & zoom kamera);
         exit: power3.in (10–14f, lebih cepat ~45% dari entrance);
         cursor: power3.out glide (15f), press power2.in (3f, scale 0.9), release back.out(1.4) (7f);
         mascot: back.out(1.4) / elastic.out(1, 0.5) pada posisi & rotasi saja;
         overlap: elemen berikutnya mulai sesudah elemen keluar mencapai opacity 0 pada slot bergantian.
SHOTS:
  - Shot 1 [0..126f | 0.0–4.2s | scene-landing]: Hero landing page KOPI LOKA tampil penuh dengan navbar pill. Pukul 1.75s halaman scroll ke bawah menampakkan section menu/sanctuary (sfx whoosh), lalu pukul 2.45s memblur progresif (blur 22px) dan menggelap ke meja malam #171614.
  - Shot 2 [126..270f | 4.2–9.0s | scene-hook]: Muncul jernih dari efek blur landing ke jam "00:48 WIB". Typing SFX + tanya "Masih cari tempat nongkrong jam segini?". Pukul 6.45s tanda tutup berbalik jadi pill "Buka 24 Jam • Pakembaran, PCW", lalu pill meluas menjadi kanvas #FAF9F6.
  - Shot 3 [270..435f | 9.0–14.5s | scene-sanctuary]: Kanvas #FAF9F6 menampilkan Band 1 (#171614) + "Kopi Susu Sebangku 22K". Kursor klik "Pesan Kopi Susu Sebangku" pukul 13.3s, zoom ke #F2EFE9.
  - Shot 4 [435..660f | 14.5–22.0s | scene-order]: Sheet kustomisasi zoom 1.8x (Less Ice, Less Sugar, Tambah + Tori Miso 18K -> CartDrawer -> Kirim Pesanan ke WhatsApp pukul 19.72s). Pukul 21.66s whip-pan ke kiri.
  - Shot 5 [660..834f | 22.0–27.8s | scene-menu]: Masuk dari kanan ke "Bukan cuma kopi malam." (8 Kategori • 35 Menu). Beat 1: Pink Cloud Matcha (27K) & Berry Breeze (25K). Pukul 24.8s kategori berpindah ke Sweet Bites, Snack, Pasta & Food: Salt Bread (13K), Pisang Aren (16K), Tori Miso (18K) + Pasta Carbonara (22K). Pukul 27.46s whip-pan ke kiri.
  - Shot 6 [834..990f | 27.8–33.0s | scene-pwa]: Tampilan Mobile Web dalam frame ponsel tegak + narasi "Pesan cepat dari genggaman.". Kursor ketuk ikon aplikasi LOKA pukul 28.76s -> SplashScreen KOPI LOKA terbuka, lalu terangkat menampakkan mobile CartBar (2 item • Rp 40.000) & BottomSheet. Klik "Pilih Jam & Spot →" pukul 32.08s lalu whip-pan ke kiri.
  - Shot 7 [990..1185f | 33.0–39.5s | scene-booking]: Masuk dari kanan ke Booking Spot 24 Jam + LokaCupMascot + Peta Isometrik Pakembaran. Pilih 01:00 & Outdoor Ketapang, gambar rute peta, lalu push-in menembus pin KOPI LOKA.
  - Shot 8 [1185..1335f | 39.5–44.5s | scene-payoff]: Courtyard malam hero-night-courtyard.webp + klaim utama "Buka 24 jam. Di bawah ketapang." + ulasan "4.5 ★ (64 ulasan)". Colour flood #FAF9F6 ke akhir.
  - Shot 9 [1335..1470f | 44.5–49.0s | scene-endcard]: BrandMark SVG KOPI LOKA tergambar per guratan + CTA pill + alamat lengkap & data-hold stabil hingga 49.0s.
BANNED:  - black void kosong, glow/orb dekoratif, HUD corner brackets, 3D UI tilt, dan teks terbaca < 28px.
QA:      t=0.0s (landing hero), t=3.2s (landing scroll + blur), t=6.8s (hook 24h flip), t=11.5s (sanctuary), t=16.5s (customizer), t=23.5s (menu drinks), t=26.2s (menu bakery/food), t=29.2s (PWA splash), t=31.2s (PWA CartBar/BottomSheet), t=36.0s (booking map), t=42.0s (payoff), t=47.5s (endcard hold), plus transisi di 4.2, 9.0, 14.5, 22.0, 27.8, 33.0, 39.5, 44.5s.
