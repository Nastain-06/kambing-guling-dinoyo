# Kambing Guling Dinoyo — DeswebProject_11241081

Aplikasi web katering profesional **Kambing Guling Dinoyo** yang dibangun dari desain Figma **DeswebProject_11241081** menggunakan **Vue 3 (Composition API)**, **Tailwind CSS v4**, dan **Vue Router 4**.

## Teknologi & Ketentuan yang Dipenuhi

| Aspek | Implementasi |
|---|---|
| **Framework** | Vue 3 (`^3.5.13`) — 100% Composition API (`<script setup>`) |
| **Styling** | Tailwind CSS v4 (`@tailwindcss/vite`) dengan palet warna & tipografi desain Figma (`Playfair Display`, `Inter`, `Boldonse`, `Roboto Mono`) |
| **Routing** | Vue Router 4 (`^4.5.0`) dengan **9 halaman (routes)** + *navigation guard* untuk halaman admin |
| **Komponen** | **18 komponen terpisah** di `src/components/` (Header, Footer, Hero, Kartu, Filter Dropdown, Form, Modal, dan Panel Admin) |
| **Navigasi** | Navbar desktop & drawer mobile berfungsi penuh dengan penanda halaman aktif |
| **Responsif** | Adaptif di ukuran **Mobile (`390px`)**, **Tablet (`834px`)**, dan **Desktop (`1440px`)** |
| **Interaktivitas** | Form Konsultasi + Modal sukses, Filter & Sort Paket Menu, Modal Menu Pelengkap, Filter & Lightbox Galeri, FAQ Accordion, Login Admin, serta CRUD Panel Admin tersinkron via `localStorage` |
| **Asset Visual** | 43 aset visual lokal (logo Dinoyo, foto kambing guling, foto dokumentasi acara, avatar, ikon WhatsApp, dan 31 ikon SVG lokal) |
| **Layout** | 100% menggunakan `flex` dan `grid` Tailwind CSS (tanpa `<table>` untuk layout utama) |

---

## Daftar Halaman (9 Routes)

1. `/` — **Beranda** (`BerandaView.vue`)
2. `/tentang` — **Tentang Kami** (`TentangView.vue`)
3. `/paket-menu` — **Paket Menu** (`PaketMenuView.vue`)
4. `/paket-menu/:slug` — **Detail Paket** (`DetailPaketView.vue`)
5. `/galeri-event` — **Galeri Event** (`GaleriEventView.vue`)
6. `/testimoni` — **Testimoni** (`TestimoniView.vue`)
7. `/kontak` — **Kontak** (`KontakView.vue`)
8. `/admin/login` — **Login Admin** (`LoginAdminView.vue`)
9. `/admin` — **Pengelolaan Admin** (`AdminDashboardView.vue`, terproteksi *route guard*)

---

## Daftar Komponen Terpisah (18 Komponen)

**Layout & Publik (`src/components/`):**
1. `AppHeader.vue` — Navbar sticky responsif + mobile hamburger drawer
2. `AppFooter.vue` — Footer cokelat gelap dengan navigasi & info kontak dinamis
3. `HeroSection.vue` — Section hero 2 kolom dengan overlay WhatsApp
4. `PackageCard.vue` — Kartu paket menu dengan fitur & tautan ke detail paket
5. `FilterDropdown.vue` — Dropdown filter & urutkan kustom bergaya Figma di halaman Paket Menu
6. `GalleryCard.vue` — Kartu foto dokumentasi galeri acara
7. `TestimonialCard.vue` — Kartu ulasan (mendukung mode Beranda & halaman Testimoni)
8. `ConsultationFormSection.vue` — Section gelap Form Konsultasi (Beranda & Paket Menu)
9. `ConsultationSuccessModal.vue` — Modal pop-up *"Pesan terkirim"* saat form dikirim
10. `GoldCtaBanner.vue` — Banner CTA emas konsultasi WhatsApp
11. `GalleryDetailModal.vue` — Modal pratinjau detail galeri acara
12. `SideDishModal.vue` — Modal daftar pilihan Menu Pelengkap (Side dish, Minuman, Dessert)

**Panel Pengelolaan Admin (`src/components/`):**
13. `AdminSidebar.vue` — Sidebar navigasi admin dengan dukungan drawer mobile
14. `AdminPackageSection.vue` — Kelola Paket Promo & Harga (CRUD + panel edit inline)
15. `AdminGallerySection.vue` — Kelola Galeri Dokumentasi (unggah/edit/hapus + preset foto)
16. `AdminTestimonialSection.vue` — Kelola Testimoni (CRUD + rating bintang + status tampil)
17. `AdminContactSection.vue` — Kelola Kontak & Nomor WA + pratinjau langsung
18. `AdminConsultationSection.vue` — Kotak masuk Pesan Konsultasi pelanggan

---

## Cara Menjalankan Proyek

```bash
# 1. Masuk ke folder proyek
cd DeswebProject_11241081

# 2. Instal dependensi
npm install

# 3. Jalankan server pengembangan (Vite)
npm run dev

# 4. Build produksi
npm run build
```

> **Catatan Windows PowerShell:** Jika `npm` diblokir oleh *Execution Policy*, gunakan `npm.cmd install` dan `npm.cmd run dev`.

### Akun Demo Panel Admin
Buka halaman **Login Admin** (`/admin/login`) lalu masukkan username dan kata sandi demo apa saja yang tidak kosong (contoh: `admin` / `admin123`) untuk masuk ke **Panel Pengelolaan Admin** (`/admin`).
