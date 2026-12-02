# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Next.js (App Router, TypeScript, Tailwind CSS), konten kurikulum full hardcoded tanpa database atau login, persistensi progres di `localStorage`, target deploy Vercel.

## Users

Pelajar pemula dari nol pemrograman sama sekali di Indonesia yang ingin benar-benar memahami dan menguasai PHP dasar hingga arsitektur Laravel secara menyeluruh (bukan sekadar menghafal sintaks atau dituntut langsung menjadi expert senior).

## Product Purpose

Membangun platform pembelajaran interaktif GotoDev yang mengantar pemula dari nol hingga benar-benar paham dan mampu menguasai PHP dasar sampai Laravel. Keberhasilan diukur dari pemahaman konsep fundamental (cara kerja server, alur request-response, variabel hingga OOP, dan pola MVC Laravel) tanpa hambatan setup lingkungan atau akun login.

## Positioning

Kurikulum mastery bertahap dari nol hingga Laravel dengan kombinasi mental model visual, bedah kode baris-per-baris, simulasi PHP interaktif langsung di browser, kuis gerbang pemahaman wajib lulus, dan blueprint proyek Laravel nyata — seluruh materi terpasang langsung dan progres tersimpan lokal di `localStorage`.

## Operating Context

Pembelajaran mandiri melalui browser desktop maupun mobile tanpa autentikasi/login, konten cepat diakses dari mana saja setelah di-deploy di Vercel, dengan pelacakan progres otomatis per modul, kuis, dan latihan yang tersimpan di browser pengguna (`localStorage`).

## Capabilities and Constraints

- Full hardcoded curriculum & interactive labs (tanpa backend database, API login, atau server PHP eksternal).
- Penyimpanan progres modul selesai, skor kuis pemahaman, status latihan kode, dan catatan/bookmark di `localStorage` (plus fitur ekspor/impor progres JSON atau reset progres bila pengguna berpindah perangkat).
- Bahasa pengantar dan materi: Bahasa Indonesia yang jelas, terstruktur, ramah pemula, dan bebas jargon membingungkan tanpa penjelasan analogi terlebih dahulu.
- Simulasi eksekusi PHP & trace interaktif berjalan aman 100% di sisi klien agar tetap bisa di-deploy statis/serverless di Vercel.
- Cakupan pembelajaran lengkap berjenjang dari PHP Nol & Dasar, Logika & Array/Fungsi, Form & Keamanan Web/PDO, OOP PHP & Composer, hingga Fundamental & Praktik Laravel (Routing, Controller, Blade, Eloquent ORM, Migration, Validation, Middleware, Mini-Project CRUD).

## Brand Commitments

- Nama platform: **GotoDev**.
- Referensi visual mengikat dari [referensi ui.mp4](referensi%20ui.mp4): palet midnight indigo pekat (`#060938` / `#0A0E45`) dipadukan aksen coral-orange (`#E84A27` / `#F25022`) dan cahaya amber sunset (`#FF9E3D`), hero editorial berilustrasi atmosferik dengan tipografi display putih tegas, kartu jalur/modul bernomor besar (`01`, `02`, `03`) dengan ilustrasi atas dan aksen garis bawah aktif, serta showcase asimetris berupa jendela pratinjau visual yang bertumpuk di atas panel detail bernuansa indigo gelap.

## Evidence on Hand

- Video referensi UI: `referensi ui.mp4` di root workspace.
- Belum ada konten kurikulum atau kode aplikasi sebelumnya; seluruh materi pembelajaran PHP hingga Laravel, simulasi, dan soal kuis disusun lengkap secara hardcoded dan terverifikasi akurat sesuai PHP 8.x dan Laravel modern.

## Product Principles

1. **Paham Sebelum Hafal**: Setiap topik wajib membuka dengan "mengapa konsep ini ada" dan visualisasi alur/mental model sebelum menyodorkan sintaks kode.
2. **Belajar Aktif, Bukan Baca Pasif**: Setiap bab disertai bedah baris kode, simulasi PHP yang bisa diubah-ubah & dijalankan di browser, serta kuis/tantangan pemahaman sebelum modul ditandai dikuasai.
3. **Jembatan Halus PHP ke Laravel**: Tidak ada lompatan misterius ke "magic Laravel"—konsep Laravel (Route, Controller, Blade, Eloquent) selalu ditunjukkan padanan PHP native-nya terlebih dahulu.
4. **Tanpa Hambatan Akses**: Nol login, nol paywall, nol setup server awal; buka tautan Vercel dan langsung mulai dari nol atau lanjutkan progres terakhir di `localStorage`.

## Accessibility & Inclusion

- Kontras teks putih/terang di atas permukaan midnight indigo memenuhi rasio baca minimal WCAG AA, termasuk sintaks kode dalam blok editor/preview.
- Navigasi keyboard penuh (tab, tombol arah pada carousel/stepper, focus ring bertema aksen coral/amber) dan tata letak responsif nyaman dibaca di layar laptop maupun ponsel.
