# Kopi Senja — Template Website Kedai Kopi

Template website kedai kopi yang lengkap dan hidup, bukan landing page doang.
Dibangun dengan HTML, CSS, dan JavaScript murni — tanpa framework, tanpa build step.
Tinggal buka `index.html` atau deploy ke hosting statis mana pun.

**Demo live:** https://elskyx.github.io/kedai-kopi/

## Fitur

- **Beranda** — hero, status buka/tutup real-time dari jam operasional, promo dengan countdown, menu andalan sticky stacking, testimoni, paket harga bertangga.
- **Menu lengkap** — 18 item contoh dengan filter kategori, pencarian live, dan modal detail (pilihan suhu, level gula, jumlah).
- **Keranjang** — drawer geser, ubah jumlah, total otomatis, tersimpan di `localStorage`, checkout menyusun pesan WhatsApp terformat.
- **Reservasi meja** — form nama/tanggal/jam/jumlah orang/area, terkirim sebagai pesan WhatsApp; jam buka mingguan dengan penanda hari ini.
- **Galeri lookbook** — grid stagger suasana kedai.
- **Tentang + FAQ** — cerita kedai, statistik, akordeon FAQ halus (satu terbuka), jalur chat WhatsApp.
- **Mobile-first** — bottom navigation ala aplikasi, CTA lengket, responsif 320–1440px, menghormati `prefers-reduced-motion`.
- **Desain** — tipografi editorial (Newsreader + Archivo), palet netral krem/hitam dengan satu aksen oranye bakar, footer wordmark raksasa.

## Cara pakai / customize

1. **Nama kedai** — cari-ganti teks `Kopi Senja` di `index.html` (logo, judul, footer wordmark, `<title>`).
2. **Nomor WhatsApp** — ganti konstanta `WA` di baris pertama `app.js` (`6280000000000`) dengan nomor kedai format internasional tanpa `+`, dan ganti juga tautan `wa.me/6280000000000` di `index.html`.
3. **Menu** — edit array `MENU` di `app.js`: nama, kategori (`kopi` / `nonkopi` / `makanan` / `paket`), harga, foto, deskripsi.
4. **Alamat & jam buka** — alamat ada di hero, halaman reservasi, dan footer `index.html`; jam buka diatur array `HOURS` di `app.js` (Senin–Minggu), status buka/tutup mengikuti otomatis.
5. **Foto** — ganti file di folder `assets/` dengan foto kedai sendiri, sesuaikan nama file di `index.html` dan `app.js`.
6. **Warna** — ubah variabel CSS di `:root` pada `style.css` (`--paper`, `--ink`, `--accent`, `--dark`).

Deploy: upload seluruh isi repo ke GitHub Pages, Netlify, Vercel, atau hosting statis lain. Tidak ada proses build.

## Struktur file

```
index.html   — semua halaman (beranda, menu, galeri, reservasi, tentang) + footer
style.css    — seluruh styling dan animasi
app.js       — data menu, keranjang, reservasi, status buka, countdown, FAQ
assets/      — foto menu/galeri dan font
README.md    — file ini
```

## Catatan

- Semua nama, menu, harga, testimoni, dan data di demo ini adalah **data contoh** untuk keperluan template.
- Foto di folder `assets/` adalah aset contoh berlisensi pihak ketiga — ganti dengan foto sendiri sebelum dipakai komersial.
- Font Newsreader dan Archivo berlisensi SIL Open Font License.

## Kredit

Dibuat oleh **Zennn Dev** — jasa pembuatan website untuk UMKM.
Instagram [@zennndev.id](https://instagram.com/zennndev.id) · Telegram [@elskyyyx](https://t.me/elskyyyx)
