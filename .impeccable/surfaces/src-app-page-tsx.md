---
version: 1
slug: "src-app-page-tsx"
primary_target: "src/app/page.tsx"
related_targets: ["src/app/belajar/[phaseSlug]/[lessonSlug]/page.tsx","src/app/playground/page.tsx","src/app/progres/page.tsx"]
---

# Surface Brief — GotoDev (Landing & Kurikulum Interaktif)

- **Scope & Mode:** Landing & showcase (`src/app/page.tsx`) menggunakan mode **Persuade**; halaman belajar modul (`src/app/belajar/...`), laboratorium PHP (`src/app/playground`), dan peta penguasaan (`src/app/progres`) menggunakan mode **Read** + **Operate** dalam dunia visual yang sama.
- **Audience & Job:** Pelajar pemula dari nol di Indonesia yang ingin benar-benar menguasai dan memahami cara kerja PHP dasar hingga arsitektur Laravel tanpa login dan tanpa setup server lokal.
- **Constraints:** Full hardcoded di Next.js (deploy Vercel), progres tersimpan di `localStorage`, seluruh ilustrasi dan visual mengikuti referensi terikat `referensi ui.mp4`, build path `code` (code-first).

## Direction contract

THESIS: Halaman utama menolak tampilan katalog kursus generik berlatar putih/abu-abu berisi grid kartu kecil yang seragam; sebaliknya, GotoDev memposisikan perjalanan dari PHP nol menuju Laravel sebagai ekspedisi penguasaan bertahap di kanvas midnight indigo dengan ilustrasi gunung senja, jalur 3-kartu berurutan yang hidup, dan etalase simulasi asimetris yang langsung membuktikan mekanisme belajarnya.

OWN-WORLD: Dunia visual terikat penuh pada `referensi ui.mp4`: kanvas utama midnight indigo (`#060938` / `#080C3D`), panel terangkat royal indigo (`#161B60` / `#1D2378`), aksen CTA dan garis bawah kartu aktif coral-orange-red (`#EC482C`), cahaya ilustrasi amber sunset (`#FF9F3F` ke `#F87C38`), tipografi judul `Red Hat Display` tegas putih (`#FFFFFF`), teks sekunder bernuansa periwinkle (`#B6BEE6`), dan kode di `JetBrains Mono`.

STORY: Pengunjung langsung memahami bahwa belajar PHP hingga Laravel di GotoDev fokus pada pemahaman menyeluruh (mental model, bedah kode, simulasi PHP langsung di browser, kuis gerbang paham), melihat 5 fase berurutan dari nol sampai proyek CRUD Laravel, mencoba pratinjau interaktif PHP-ke-Laravel di showcase, lalu langsung masuk ke materi tanpa login dengan progres tersimpan di browser mereka.

FIRST VIEWPORT: Header horizontal bersih (logo `GotoDev*` kiri, 4 tautan navigasi tengah, tombol status progres lokal berbingkai tipis kanan), disusul hero atmosferik penuh dengan ilustrasi puncak amber-indigo berlapis di kanan/latar, judul display besar putih di kiri (`PHP KE LARAVEL*`), subjudul ringkas 2–3 baris bernuansa periwinkle, dan tombol persegi panjang putih berpanah (`Mulai dari Nol ->` atau `Lanjutkan Belajar ->` dari `localStorage`), dengan tepi atas seksi "Pilih Jalur Penguasaan" mengintip di dasar viewport.

FORM: Pinned visual world from `referensi ui.mp4` (Midnight Indigo Expedition & Asymmetric Preview Showcase), posisi #1 untuk brief terikat referensi UI. `seed: none (unavailable)`.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
