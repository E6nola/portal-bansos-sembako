# portal-bansos-sembako

![portal-bansos-sembako preview](assets/preview.png)

﻿# Portal Bansos Sembako

## Overview
**Portal Bansos Sembako** adalah portal transparansi distribusi bantuan sosial pangan untuk lima kecamatan di Kota Semarang. Warga penerima manfaat dan pengurus RT/RW dapat memeriksa status NIK pada DTKS, menyimulasikan nilai paket berdasarkan kategori keluarga, menelusuri katalog 12 komoditas bersubsidi, memantau jadwal pengiriman gudang posko, serta mencatat laporan verifikasi lapangan.

## Fitur Utama
- **Verifikasi NIK & Simulator Paket (Tri-Band)**: Pengecekan alokasi menggunakan 16 digit NIK, nama kepala keluarga, atau kecamatan dengan tombol uji cepat 5 wilayah Semarang, dilengkapi simulator komposisi paket (`Reguler`, `Penuh`, `Prioritas`) dan jumlah anggota KK.
- **Ringkasan Distribusi & Pita Proporsional**: Statistik realisasi penyaluran paket, pita komposisi status distribusi, grafik SVG perbandingan target vs. tersalurkan per kecamatan beserta tabel data aksesibel.
- **Katalog 12 Komoditas Sembako**: Daftar lengkap komoditas dari direktori `asset/` dengan filter kategori (`Pokok`, `Protein & Gizi`, `Dapur & Bumbu`, `Energi`), label kuota/nilai subsidi, dan tombol tambah langsung ke simulator paket.
- **Pelacak Batch Gudang Posko**: Pencarian dan penyaringan manifest logistik berdasarkan kecamatan maupun status (`Tersalurkan`, `Dalam Pengiriman`, `Terjadwal`, `Menunggu Verifikasi`).
- **Buku Besar Pengawasan Warga (`localStorage`)**: Formulir pencatatan verifikasi fisik di posko dengan validasi inline, penyimpanan lokal persisten, dan panduan pertanyaan umum penyaluran.

## Teknologi
- Semantic HTML5 (WCAG 2.2 AA landmarks, ARIA tabs, accessible SVG data table fallback)
- CSS3 responsif (Golden Ratio `61.8% : 38.2%` grid, skala 8pt, tanpa framework eksternal)
- Vanilla ES6+ JavaScript (`localStorage`, inline SVG charting)

## Live Demo
- [https://e6nola.github.io/portal-bansos-sembako/](https://e6nola.github.io/portal-bansos-sembako/)

## Menjalankan Secara Lokal
```bash
git clone https://github.com/E6nola/portal-bansos-sembako.git
cd portal-bansos-sembako
python -m http.server 8000
```
Buka `http://localhost:8000` di peramban.

## Penulis
Muhammad Sultan Hafidz Herawan  
S1 Sistem Informasi · Fakultas Teknologi Cerdas (FTC) · Universitas Dian Nuswantoro (UDINUS)
