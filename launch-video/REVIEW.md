# Visual & Technical Review — KOPI LOKA Launch Film (49s)

**Project:** `E:\LARPATHON\kopi loka\launch-video`
**Format:** `1920x1080`, `30fps`, `49.0s` (`1470 frames`), 9 scenes (`index.html`)
**Latest Strict Check Report:** `.hyperframes\artifacts\checks\dea036df-97ff-4fdc-b01e-39fce6dab3ab.json`
**Latest Review Snapshots:** `.hyperframes\artifacts\snapshots\b7753f46-4322-4cf7-88d1-80fc796c7781\`

---

## Automated Gate (`hyperframes check --strict --samples 15 --at-transitions`)

| Gate | Status | Errors | Warnings | Notes |
| --- | --- | :---: | :---: | --- |
| Lint | Passed | 0 | 0 | 11 files scanned |
| Runtime | Passed | 0 | 0 | GSAP / timelines paused & seek-deterministic |
| Layout | Passed | 0 | 0 | 3 expected `canvas_covered` info on full-frame whip-pan transitions (`22s`, `27.8s`, `33s`) |
| Motion | Passed | 0 | 0 | `300` samples, continuous motion across holds (`maxStaticSec: 2.9`) |
| Contrast (WCAG AA) | Passed | 0 | 0 | `36 / 36` tested nodes passed |
| Craft | Passed | 0 | 0 | `384` samples (`>= 28px` reading floor & `0.5s + 0.3s*words` hold floors met) |
| Audio | Passed | 0 | 0 | Lane 1 (`22` clips) & Lane 2 (`2` chimes) non-overlapping and peak-synced |

> Note: Film uses curated tactile & transition SFX only (no background music track in `.media/audio/bgm`).

---

## Visual Review Summary (`b7753f46-4322-4cf7-88d1-80fc796c7781`)

1. **`scene-landing` (`0.0–4.2s`) -> `scene-hook` (`4.2–9.0s`)**: Web landing page hero (`loka-069-editorial-portrait.webp`) with floating navbar scrolls downward cleanly into below-the-fold peek, builds progressive `22px` optical blur, darkens into `#171614` night desk, and resolves crisply into `00:48 WIB • PURWOKERTO UTARA • MALAM` before flipping `LAST ORDER 21:30 — TUTUP` into `Buka 24 Jam`.
2. **`scene-sanctuary` (`9.0–14.5s`) & `scene-order` (`14.5–22.0s`)**: Smooth paper flood into Band 1 (`Kopi Susu Sebangku 22K`) -> zoom-morph into `ItemCustomizerSheet` (`Less Ice`, `Less Sugar`, `Tori Miso 18K`, `CartDrawer`, WhatsApp ticket slip).
3. **`scene-menu` (`22.0–27.8s`)**: Arrives cleanly from whip-pan (`#F2EFE9`) displaying `8 Kategori • 35 Menu`:
   - Beat 1 (`Matcha`, `Americano`): `Pink Cloud Matcha` (`27K`) & `Berry Breeze` (`25K`).
   - Beat 2 (`Sweet Bites`, `Snack`, `Pasta`, `Food`): `Salt Bread` (`13K`), `Pisang Aren` (`16K`), `Tori Miso` (`18K`), and `Pasta Carbonara` (`22K`) with zero gap frames between beats.
4. **`scene-pwa` (`27.8–33.0s`)**: Upright phone mockup showing `LOKA` home icon (`favicon.svg` full-bleed squircle) -> dark `SplashScreen` curtain (`KOPI LOKA • Pakembaran • 24 Jam`) -> compact mobile menu cards (`Sun Kiss 18K`, `Donut Choc 16K`), sticky dark `CartBar` (`2 item dipilih • Rp 40.000`), and `BottomSheet` CTA (`Pilih Jam & Spot →`).
5. **`scene-booking` (`33.0–39.5s`), `scene-payoff` (`39.5–44.5s`), & `scene-endcard` (`44.5–49.0s`)**: `LokaCupMascot` + `Booking Spot` + isometric map route -> night courtyard social proof -> signature stroke-drawn `BrandMark` lockup & stable `data-hold`.
