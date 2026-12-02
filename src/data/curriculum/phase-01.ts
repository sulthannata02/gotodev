import type { Phase } from "@/types/curriculum";

export const phase01: Phase = {
  id: "phase-01",
  slug: "php-nol-dan-dasar",
  number: "01",
  title: "Nol Pemrograman & Fondasi PHP",
  shortTitle: "Fondasi PHP",
  tagline: "Pahami cara kerja server, variabel, tipe data, logika keputusan, dan output PHP dari nol.",
  description:
    "Mulai dari memahami apa yang sebenarnya terjadi di balik layar saat browser membuka halaman PHP, lalu kuasai variabel, tipe data, operator ketat, hingga percabangan logika.",
  imagePath: "/images/phase-01-camp.png",
  outcome:
    "Paham alur Browser-Server-PHP, mampu menulis logika percabangan dan mengolah variabel tanpa bingung kutip atau tipe data.",
  prerequisites: "Tidak perlu pengalaman ngoding sama sekali.",
  lessons: [
    {
      id: "01-01",
      slug: "cara-kerja-web-dan-php",
      phaseSlug: "php-nol-dan-dasar",
      order: 1,
      title: "Bagaimana Web Bekerja & Peran PHP",
      subtitle: "Mengapa browser tidak pernah melihat kode PHP kamu, melainkan hanya HTML hasilnya.",
      estimatedMinutes: 8,
      whyItMatters:
        "Banyak pemula bingung kenapa file .php tidak bisa langsung dibuka lewat klik dua kali seperti .html, atau bingung kenapa kode PHP hilang saat klik View Source di browser. Memahami batas antara Server dan Browser adalah kunci utama agar semua materi berikutnya—termasuk Laravel—masuk akal.",
      analogy: {
        title: "Restoran: Dapur (Server) vs Meja Makan (Browser)",
        body: "Bayangkan HTML statis seperti roti kemasan yang langsung disajikan apa adanya. Sedangkan PHP adalah koki di dapur server: saat pengunjung memesan halaman (/profil), koki PHP membaca resep, mengambil bahan dari kulkas (database), memasak HTML hangat sesuai nama pengunjung, lalu mengirim piring HTML jadi ke meja browser. Pengunjung tidak pernah melihat dapurnya—hanya melihat hidangan HTML-nya.",
      },
      diagram: {
        type: "http-cycle",
        title: "Siklus Request & Response PHP",
        caption: "Klik tiap tahap untuk melacak perjalanan satu halaman web dari browser hingga kembali lagi.",
        steps: [
          {
            title: "1. Browser Mengirim Request",
            actor: "Browser (Client)",
            detail: "Pengguna mengetik URL seperti https://tokoku.id/halo.php. Browser mengirim permintaan HTTP GET ke server.",
            snippet: "GET /halo.php HTTP/1.1",
          },
          {
            title: "2. Server Menjalankan Mesin PHP",
            actor: "Web Server + PHP Engine",
            detail: "Karena ekstensi file adalah .php, server tidak langsung mengirim file mentah, melainkan mengeksekusi semua kode di dalam <?php ... ?> terlebih dahulu.",
            snippet: "<?php $nama = 'Rina'; echo 'Halo, ' . $nama; ?>",
          },
          {
            title: "3. PHP Menghasilkan Teks HTML Murni",
            actor: "Output Buffer",
            detail: "Perintah echo mencetak string hasil komputasi ke dalam dokumen HTML final. Semua variabel $nama dan logika PHP lenyap setelah selesai diproses.",
            snippet: "<h1>Halo, Rina</h1>",
          },
          {
            title: "4. Browser Merender Halaman",
            actor: "Browser (Client)",
            detail: "Browser hanya menerima HTML bersih, lalu menampilkannya di layar. Itulah sebabnya rahasia query database di PHP tetap aman di server.",
            snippet: "View Page Source -> hanya terlihat <h1>Halo, Rina</h1>",
          },
        ],
      },
      coreSections: [
        {
          heading: "Perbedaan Mendasar File .html vs .php",
          paragraphs: [
            "File HTML murni bersifat statis: isi halaman untuk semua pengunjung selalu sama persis seperti yang ditulis di file. File PHP bersifat dinamis: satu file `dashboard.php` bisa menampilkan nama, saldo, atau daftar tugas yang berbeda untuk setiap orang.",
            "Di komputer sendiri nanti (atau server hosting), file PHP harus dijalankan melalui PHP Engine (misalnya `php -S localhost:8000`, Laragon, atau XAMPP). Di GotoDev, kami sudah menyiapkan simulator PHP interaktif langsung di browser agar kamu bisa fokus paham konsep dulu tanpa pusing instalasi.",
          ],
          callout: {
            kind: "laravel-bridge",
            title: "Jembatan ke Laravel",
            text: "Laravel pada dasarnya adalah ratusan file PHP terorganisir yang berjalan di tahap ke-2 (Server). Saat kamu membuka route di Laravel, alur dasarnya tetap sama persis: Request masuk -> PHP memproses -> HTML/JSON dikirim ke browser.",
          },
        },
        {
          heading: "Anatomi Tag Pembuka PHP",
          paragraphs: [
            "Mesin PHP hanya mengeksekusi kode yang berada di dalam tag `<?php ... ?>`. Apapun yang berada di luar tag tersebut dianggap HTML biasa dan langsung diteruskan apa adanya.",
            "Setiap satu perintah di dalam PHP wajib ditutup dengan tanda titik koma `;`. Lupa satu titik koma saja akan memunculkan `Parse error`.",
          ],
          callout: {
            kind: "pitfall",
            title: "Jebakan Pemula",
            text: "Jangan mencoba membuka file .php dengan klik dua kali (`file:///C:/.../index.php`) di Chrome. Chrome tidak punya mesin PHP sehingga kode PHP kamu malah tampil sebagai teks mentah atau terdownload.",
          },
        },
      ],
      annotatedExample: {
        title: "HTML dan PHP Bekerja Bersama",
        summary: "Lihat bagaimana teks HTML di luar tag PHP digabungkan dengan hasil eksekusi kode PHP di server.",
        code: `<!DOCTYPE html>
<html>
<body>
  <h1>Laporan Server</h1>
  <?php
    $pengguna = "Nadia";
    echo "<p>Selamat datang di server, " . $pengguna . "!</p>";
  ?>
  <p>Status sistem: Aktif.</p>
</body>
</html>`,
        annotations: [
          {
            line: 1,
            label: "HTML Biasa",
            explanation: "Baris 1-4 berada di luar <?php, jadi server langsung meneruskannya sebagai teks HTML.",
          },
          {
            line: 5,
            label: "Gerbang PHP",
            explanation: "Tag <?php memberi tahu server: 'Mulai baris ini, jalankan sebagai kode PHP!'",
          },
          {
            line: 6,
            label: "Variabel Memori",
            explanation: "PHP menyimpan teks 'Nadia' ke dalam wadah bernama $pengguna di memori server.",
          },
          {
            line: 7,
            label: "Output ke HTML",
            explanation: "Perintah echo mencetak tag <p> beserta isi $pengguna ke tempat tag PHP ini berada.",
          },
          {
            line: 8,
            label: "Tutup Gerbang PHP",
            explanation: "Tag ?> mengembalikan kendali ke HTML biasa di baris berikutnya.",
          },
        ],
      },
      sandboxPreset: {
        title: "Eksperimen Pertama: HTML + PHP",
        description: "Ubah isi variabel $kota atau tambahkan baris echo baru untuk melihat HTML hasil masakan server.",
        starterCode: `<?php
$kota = "Bandung";
$suhu = 22;

echo "<h2>Cuaca Hari Ini</h2>\\n";
echo "<p>Kota: " . $kota . "</p>\\n";
echo "<p>Suhu sekarang: " . $suhu . " derajat</p>";
?>`,
      },
      challenge: {
        title: "Tantangan: Cetak Kartu Profil Server",
        instruction:
          "Ubah kode starter agar mencetak judul <h1>Profil Siswa</h1> dan paragraf berisi namamu menggunakan variabel $nama serta perintah echo.",
        starterCode: `<?php
$nama = "Siswa";
// Tambahkan echo <h1>Profil Siswa</h1> dan paragraf namamu di bawah ini
?>`,
        solutionCode: `<?php
$nama = "Budi";
echo "<h1>Profil Siswa</h1>\\n";
echo "<p>Nama: " . $nama . "</p>";
?>`,
        hints: [
          "Gunakan perintah echo \"<h1>Profil Siswa</h1>\"; untuk mencetak judul.",
          "Gabungkan teks dan variabel $nama dengan tanda titik (.), atau masukkan di dalam kutip ganda.",
        ],
        validationMode: "rules",
        requiredOutputs: ["<h1>Profil Siswa</h1>"],
        requiredCodePatterns: [
          { pattern: "\\$nama\\s*=", label: "Menggunakan variabel $nama" },
          { pattern: "echo\\s+", label: "Menggunakan perintah echo" },
        ],
      },
      quiz: [
        {
          id: "q-01-01-1",
          prompt: "Saat pengunjung menekan 'View Page Source' di browser pada halaman profil.php, apa yang terlihat?",
          options: [
            "Seluruh kode <?php ... ?> termasuk password koneksi database",
            "Hanya hasil HTML yang dicetak oleh PHP, kode PHP-nya sudah hilang",
            "Browser akan memunculkan error karena tidak mengerti PHP",
          ],
          correctIndex: 1,
          explanation:
            "Tepat! PHP dieksekusi di server sebelum halaman dikirim. Browser hanya menerima teks HTML hasil akhirnya.",
        },
        {
          id: "q-01-01-2",
          prompt: "Mengapa perintah PHP di dalam file wajib diakhiri tanda titik koma (;)?",
          options: [
            "Agar teks tampil lebih tebal di browser",
            "Sebagai pemisah batas antar satu instruksi dengan instruksi berikutnya bagi parser PHP",
            "Hanya opsional untuk baris terakhir saja",
          ],
          correctIndex: 1,
          explanation:
            "PHP membaca kode berdasarkan penanda akhir pernyataan (;). Tanpa titik koma, parser mengira baris bawahnya masih lanjutan perintah yang sama.",
        },
        {
          id: "q-01-01-3",
          prompt: "Di manakah kode PHP dieksekusi?",
          options: [
            "Di dalam browser Chrome/Safari pengguna (Client-side)",
            "Di komputer server sebelum respons dikirim ke browser (Server-side)",
            "Di file CSS",
          ],
          correctIndex: 1,
          explanation:
            "PHP adalah bahasa Server-side. Semua perhitungan dan query database terjadi di server.",
        },
      ],
      masteryChecklist: [
        "Saya paham perbedaan antara apa yang berjalan di Server vs Browser.",
        "Saya tahu fungsi tag pembuka <?php dan penutup ?>.",
        "Saya mengerti kenapa kode PHP tidak terlihat di Inspect Element / View Source browser.",
      ],
    },
    {
      id: "01-02",
      slug: "tag-echo-komentar-dan-shorthand",
      phaseSlug: "php-nol-dan-dasar",
      order: 2,
      title: "Tag PHP, Echo, Komentar & Shorthand",
      subtitle: "Menulis kode yang rapi, menyisipkan output cepat <?= ?>, dan memberi catatan kode.",
      estimatedMinutes: 8,
      whyItMatters:
        "Di file PHP murni maupun template HTML, kamu akan sering menulis komentar untuk menandai alur logika dan mencetak nilai variabel di tengah tag HTML. Mengenal `<?= $var ?>` juga akan membuat sintaks Blade Laravel `{{ $var }}` terasa langsung familiar.",
      analogy: {
        title: "Stiker Catatan & Corong Suara",
        body: "Komentar (// atau /* */) adalah stiker post-it bagi manusia yang membaca kode—mesin PHP akan melewatinya tanpa mengeksekusi. Sedangkan <?= $judul ?> adalah corong cepat yang langsung menyemburkan isi variabel ke HTML tanpa perlu mengetik <?php echo ... ?> panjang-panjang.",
      },
      diagram: {
        type: "http-cycle",
        title: "3 Cara Mencetak & Menandai Kode PHP",
        caption: "Bandingkan fungsi komentar, echo standar, dan shorthand echo.",
        steps: [
          {
            title: "Komentar 1 Baris (// atau #)",
            actor: "Diabaikan PHP",
            detail: "Cocok untuk catatan singkat atau mematikan sementara satu baris kode saat debugging.",
            snippet: "// Hitung pajak 11%\n$pajak = 0.11;",
          },
          {
            title: "Komentar Banyak Baris (/* ... */)",
            actor: "Diabaikan PHP",
            detail: "Cocok untuk penjelasan fungsi atau dokumentasi di atas blok kode.",
            snippet: "/* Modul hitung diskon\n   Berlaku untuk member */",
          },
          {
            title: "Shorthand Echo (<?= ... ?>)",
            actor: "Dicetak ke HTML",
            detail: "Singkatan resmi dari <?php echo ... ?>. Sangat sering dipakai saat menyisipkan data PHP ke dalam HTML.",
            snippet: "<p>Halo, <?= $nama ?></p>",
          },
        ],
      },
      coreSections: [
        {
          heading: "Kapan Harus Menutup Tag ?> dan Kapan Tidak?",
          paragraphs: [
            "Aturan profesional PHP (PSR-12) yang juga dipakai di Laravel: jika sebuah file isinya **100% kode PHP murni** tanpa HTML di bawahnya, **jangan tulis tag penutup `?>`** di akhir file.",
            "Alasannya? Jika tidak sengaja ada spasi atau baris kosong setelah `?>`, spasi itu bisa ikut terkirim sebagai output tak terlihat dan merusak header redirect atau JSON API. Sebaliknya, jika PHP dicampur dengan HTML, tag penutup `?>` wajib ada untuk kembali ke mode HTML.",
          ],
          callout: {
            kind: "laravel-bridge",
            title: "Jembatan ke Laravel",
            text: "Di file Controller dan Model Laravel, kamu tidak akan pernah melihat tag penutup `?>` di baris paling bawah. Dan di template Blade Laravel, shorthand `<?= $nama ?>` berevolusi menjadi `{{ $nama }}` yang otomatis lebih aman.",
          },
        },
        {
          heading: "echo vs print",
          paragraphs: [
            "Keduanya mencetak teks ke output. Namun `echo` lebih cepat, bisa menerima beberapa argumen dipisah koma (`echo \"Halo \", $nama;`), dan menjadi standar komunitas PHP.",
          ],
        },
      ],
      annotatedExample: {
        title: "Mencampur HTML dengan Shorthand Echo",
        summary: "Pola penulisan template PHP yang bersih sebelum masuk ke Blade Laravel.",
        code: `<?php
// Data produk dari server
$produk = "Kopi Gayo";
$stok = 14;
?>
<div class="kartu">
  <h2><?= $produk ?></h2>
  <p>Tersedia: <?= $stok ?> bungkus</p>
</div>`,
        annotations: [
          {
            line: 2,
            label: "Komentar Penjelas",
            explanation: "Baris diawali // tidak dijalankan PHP, hanya membantu programmer memahami konteks.",
          },
          {
            line: 3,
            label: "Siapkan Data di Atas",
            explanation: "Praktik baik: siapkan semua variabel di bagian atas, lalu cetak di HTML bagian bawah.",
          },
          {
            line: 7,
            label: "Shorthand Output",
            explanation: "<?= $produk ?> setara persis dengan <?php echo $produk; ?> dan jauh lebih ringkas dibaca.",
          },
        ],
      },
      sandboxPreset: {
        title: "Latihan Shorthand & Komentar",
        description: "Coba gabungkan blok PHP atas dengan tampilan HTML di bawahnya.",
        starterCode: `<?php
// Ubah nilai variabel di bawah ini
$judul = "Belajar PHP";
$bab = 2;
?>
<article>
  <h1><?= $judul ?></h1>
  <p>Sedang mempelajari bab ke-<?= $bab ?></p>
</article>`,
      },
      challenge: {
        title: "Tantangan: Lengkapi Kartu Buku",
        instruction:
          "Buat variabel $judul = 'Panduan Laravel' dan $halaman = 120, lalu tampilkan keduanya di dalam tag <h3> dan <p> menggunakan shorthand <?= ... ?>.",
        starterCode: `<?php
$judul = "Panduan Laravel";
// Buat variabel $halaman bernilai 120 di sini
?>
<h3><!-- tampilkan $judul pakai shorthand --></h3>
<p>Total: <!-- tampilkan $halaman --> halaman</p>`,
        solutionCode: `<?php
$judul = "Panduan Laravel";
$halaman = 120;
?>
<h3><?= $judul ?></h3>
<p>Total: <?= $halaman ?> halaman</p>`,
        hints: [
          "Tulis $halaman = 120; di blok PHP atas.",
          "Ganti komentar HTML dengan <?= $judul ?> dan <?= $halaman ?>.",
        ],
        validationMode: "rules",
        requiredOutputs: ["<h3>Panduan Laravel</h3>", "Total: 120 halaman"],
        requiredCodePatterns: [
          { pattern: "<\\?=", label: "Menggunakan shorthand echo <?=" },
          { pattern: "\\$halaman\\s*=\\s*120", label: "Mendeklarasikan $halaman = 120" },
        ],
      },
      quiz: [
        {
          id: "q-01-02-1",
          prompt: "Apa fungsi tag <?= $kota ?> di dalam kode HTML?",
          options: [
            "Menghapus variabel $kota",
            "Singkatan dari <?php echo $kota; ?> untuk langsung mencetak nilainya",
            "Membuat komentar tersembunyi",
          ],
          correctIndex: 1,
          explanation: "<?= ... ?> adalah echo shorthand bawaan PHP.",
        },
        {
          id: "q-01-02-2",
          prompt: "Mengapa file PHP murni (seperti Controller Laravel) tidak ditutup dengan ?> di baris akhir?",
          options: [
            "Karena PHP melarang tag ?> di semua file",
            "Untuk mencegah spasi atau baris baru tak sengaja setelah ?> bocor ke output HTTP",
            "Agar file berukuran lebih kecil 1 byte",
          ],
          correctIndex: 1,
          explanation: "Spasi setelah ?> sering memicu error 'headers already sent' saat melakukan redirect atau set cookie.",
        },
        {
          id: "q-01-02-3",
          prompt: "Manakah komentar yang valid untuk banyak baris di PHP?",
          options: [
            "<!-- komentar -->",
            "/* komentar baris 1 \n baris 2 */",
            "-- komentar --",
          ],
          correctIndex: 1,
          explanation: "/* ... */ adalah komentar multi-baris di PHP. <!-- --> adalah komentar HTML yang masih dikirim ke browser.",
        },
      ],
      masteryChecklist: [
        "Saya tahu kapan menutup tag ?> dan kapan membiarkannya terbuka pada file PHP murni.",
        "Saya nyaman memakai shorthand <?= $var ?> di dalam template HTML.",
      ],
    },
    {
      id: "01-03",
      slug: "variabel-tipe-data-dan-kutip",
      phaseSlug: "php-nol-dan-dasar",
      order: 3,
      title: "Variabel, Tipe Data & Beda Kutip ' vs \"",
      subtitle: "Memahami kotak memori, 5 tipe data inti PHP, var_dump(), serta interpolasi string.",
      estimatedMinutes: 10,
      whyItMatters:
        "Di PHP setiap variabel selalu diawali simbol `$` dan bisa menampung teks, angka, nilai benar/salah, atau kosong. Salah membedakan kutip tunggal (`'`) vs kutip ganda (`\"`) atau string `'10'` vs angka `10` adalah penyebab bug logika tersering pada pemula.",
      analogy: {
        title: "Kotak Berlabel di Gudang Memori",
        body: "Variabel `$harga = 25000;` seperti kotak kardus di memori RAM server yang ditempeli stiker label `$harga`, lalu diisi angka `25000`. Jika nanti kamu tulis `$harga = 30000;`, isi kotak lama ditimpa dengan angka baru.",
      },
      diagram: {
        type: "memory-boxes",
        title: "Isi Kotak Memori & Tipe Data PHP",
        caption: "Lihat bagaimana PHP membedakan jenis data di dalam setiap variabel.",
        steps: [
          {
            title: "String (Teks)",
            actor: 'string(4) "Raka"',
            detail: "Apapun yang dibungkus tanda kutip adalah string. Bahkan \"123\" adalah teks, bukan angka matematika.",
            snippet: '$nama = "Raka";',
          },
          {
            title: "Integer & Float (Angka)",
            actor: "int(20) / float(3.75)",
            detail: "Angka bulat (int) dan desimal (float) ditulis TANPA tanda kutip agar bisa dihitung.",
            snippet: "$umur = 20;\n$ipk = 3.75;",
          },
          {
            title: "Boolean (Benar / Salah)",
            actor: "bool(true)",
            detail: "Hanya punya dua nilai: true atau false. Dipakai untuk saklar status seperti sudah login atau lunas.",
            snippet: "$lunas = true;",
          },
          {
            title: "Null (Kosong Disengaja)",
            actor: "NULL",
            detail: "Menandakan kotak variabelnya ada, tetapi belum memiliki nilai sama sekali.",
            snippet: "$diskon = null;",
          },
        ],
      },
      coreSections: [
        {
          heading: "Aturan Penamaan Variabel & Tipe Data",
          paragraphs: [
            "Nama variabel wajib diawali `$`, diikuti huruf atau underscore (`_`), tidak boleh diawali angka (`$1nama` error!), tidak boleh ada spasi, dan bersifat case-sensitive (`$Nama` berbeda dengan `$nama`).",
            "Gunakan `var_dump($variabel)` saat bingung isi dan tipe data asli sebuah variabel. Saat `echo true;` hanya mencetak `1` dan `echo false;` tidak mencetak apa-apa, `var_dump()` membongkar jenis dan nilainya secara jujur!",
          ],
        },
        {
          heading: "Kutip Tunggal (' ') vs Kutip Ganda (\" \")",
          paragraphs: [
            "Di dalam kutip tunggal `'Halo $nama'`, PHP mencetak tulisan `$nama` secara harfiah (literal). Di dalam kutip ganda `\"Halo $nama\"`, PHP otomatis mengganti `$nama` dengan isinya (interpolasi). Untuk gabungan variabel kompleks atau biar jelas batas nama variabelnya, bungkus dengan kurung kurawal: `\"Harga: Rp {$harga}\"`.",
          ],
          callout: {
            kind: "tip",
            title: "Kapan Pakai Titik (.) vs Kurung Kurawal?",
            text: "Tanda titik (.) adalah operator penyambung string di PHP (concatenation), BUKAN tanda tambah (+). Jangan menulis \"Halo \" + $nama seperti di JavaScript—di PHP itu akan memicu TypeError atau hasil angka aneh!",
          },
        },
      ],
      annotatedExample: {
        title: "Inspeksi Tipe Data & Interpolasi",
        summary: "Perhatikan perbedaan hasil kutip tunggal, kutip ganda, dan output var_dump().",
        code: `<?php
$produk = "Keyboard";
$harga = 350000;
$tersedia = true;

echo 'Kutip tunggal: $produk' . "\\n";
echo "Kutip ganda: {$produk} harganya {$harga}\\n";
var_dump($tersedia);`,
        annotations: [
          {
            line: 2,
            label: "String",
            explanation: "$produk bertipe string karena dibungkus tanda kutip.",
          },
          {
            line: 3,
            label: "Integer",
            explanation: "$harga bertipe int (tanpa titik koma pemisah ribuan, tidak boleh 350.000!).",
          },
          {
            line: 6,
            label: "Teks Literal",
            explanation: "Kutip tunggal tidak memproses $produk, hasilnya tetap teks '$produk'.",
          },
          {
            line: 7,
            label: "Interpolasi {}",
            explanation: "Kutip ganda membaca {$produk} dan {$harga} lalu menyisipkan isinya.",
          },
          {
            line: 8,
            label: "Debug Tipe Asli",
            explanation: "var_dump($tersedia) menampilkan bool(true), sangat berguna saat mencari bug.",
          },
        ],
      },
      sandboxPreset: {
        title: "Eksperimen Memori & var_dump()",
        description: "Jalankan kode ini dan pantau perubahan kotak memori di panel Trace sebelah kanan!",
        starterCode: `<?php
$nama = "Dina";
$poin = 85;
$rata = 8.5;
$aktif = true;
$catatan = null;

echo "Halo {$nama}, poin kamu {$poin}\\n";
echo 'Bandingkan dengan kutip tunggal: $nama' . "\\n\\n";
var_dump($nama, $poin, $rata, $aktif, $catatan);
?>`,
      },
      challenge: {
        title: "Tantangan: Perbaiki String & Tipe Data",
        instruction:
          "Kode di bawah menggunakan kutip tunggal sehingga variabel $barang dan $jumlah tidak tampil nilainya, serta $stok ditulis sebagai string. Perbaiki agar outputnya tepat menjadi: 'Stok Buku: 5 buah' dan var_dump($jumlah) menunjukkan int(5).",
        starterCode: `<?php
$barang = "Buku";
$jumlah = "5";
echo 'Stok $barang: $jumlah buah' . "\\n";
var_dump($jumlah);
?>`,
        solutionCode: `<?php
$barang = "Buku";
$jumlah = 5;
echo "Stok {$barang}: {$jumlah} buah\\n";
var_dump($jumlah);
?>`,
        hints: [
          "Ubah $jumlah = \"5\"; menjadi angka murni $jumlah = 5;",
          "Ganti kutip tunggal pada echo menjadi kutip ganda agar {$barang} dan {$jumlah} terbaca nilainya.",
        ],
        validationMode: "rules",
        requiredOutputs: ["Stok Buku: 5 buah", "int(5)"],
        requiredCodePatterns: [{ pattern: "\\$jumlah\\s*=\\s*5\\s*;", label: "$jumlah bertipe integer 5" }],
      },
      quiz: [
        {
          id: "q-01-03-1",
          prompt: "Apa output dari kode: $kota = 'Solo'; echo 'Kota: $kota'; ?",
          options: ["Kota: Solo", "Kota: $kota", "Error sintaks"],
          correctIndex: 1,
          explanation:
            "Di dalam kutip tunggal (' '), PHP tidak melakukan interpolasi variabel sehingga $kota dicetak apa adanya.",
        },
        {
          id: "q-01-03-2",
          prompt: "Fungsi manakah yang paling jujur menampilkan tipe data DAN isi sebuah variabel saat debugging?",
          options: ["echo $x;", "var_dump($x);", "print $x;"],
          correctIndex: 1,
          explanation:
            "echo false tidak mencetak apa-apa, sedangkan var_dump(false) mencetak bool(false). Ini penyelamat saat debugging.",
        },
        {
          id: "q-01-03-3",
          prompt: "Bagaimana cara menyambung dua teks di PHP?",
          options: ["$a + $b", "$a . $b", "$a & $b"],
          correctIndex: 1,
          explanation: "Operator titik (.) menyambung string di PHP. Tanda + selalu memaksa operasi matematika.",
        },
      ],
      masteryChecklist: [
        "Saya bisa membedakan string, integer, float, boolean, dan null.",
        "Saya paham kapan memakai kutip tunggal vs kutip ganda {$var}.",
        "Saya tahu memakai var_dump() untuk mengecek isi dan tipe variabel.",
      ],
    },
    {
      id: "01-04",
      slug: "operator-dan-perbandingan-ketat",
      phaseSlug: "php-nol-dan-dasar",
      order: 4,
      title: "Operator Matematika, Logika & === vs ==",
      subtitle: "Menghitung angka, menggabungkan syarat, dan menghindari jebakan klasik == di PHP.",
      estimatedMinutes: 10,
      whyItMatters:
        "Hampir semua bug keamanan atau salah hitung diskon berawal dari ketidaktahuan antara `=` (mengisi nilai), `==` (membandingkan nilai dengan konversi otomatis), dan `===` (membandingkan nilai sekaligus tipe data).",
      analogy: {
        title: "Timbangan Ketat vs Timbangan Longgar",
        body: "Operator `==` itu seperti penjaga pintu yang terlalu ramah: angka `5` dan teks `'5'` dianggap sama, bahkan `0 == ''` bisa berbuat aneh di PHP lama. Operator `===` adalah penjaga disiplin: selain nilainya harus sama, jenis kotaknya (integer vs string) juga wajib identik!",
      },
      diagram: {
        type: "branch-flow",
        title: "Tiga Operator Sama Dengan yang Berbeda Total",
        caption: "Pahami peran =, ==, dan === sebelum menulis kondisi if.",
        steps: [
          {
            title: "Satu Sama Dengan (=) — Assignment",
            actor: "Mengisi Memori",
            detail: "Memasukkan nilai di sebelah kanan ke dalam variabel di sebelah kiri. Bukan membandingkan!",
            snippet: "$nilai = 80;",
          },
          {
            title: "Dua Sama Dengan (==) — Loose Equal",
            actor: "Cek Nilai Saja",
            detail: "PHP mencoba mengubah tipe data secara otomatis sebelum membandingkan. 5 == '5' menghasilkan true.",
            snippet: 'var_dump(5 == "5"); // bool(true)',
          },
          {
            title: "Tiga Sama Dengan (===) — Strict Equal",
            actor: "Cek Nilai & Tipe",
            detail: "Wajib bernilai sama DAN bertipe data sama. Standar wajib di proyek PHP modern dan Laravel.",
            snippet: 'var_dump(5 === "5"); // bool(false)',
          },
        ],
      },
      coreSections: [
        {
          heading: "Operator Aritmatika & Gabungan",
          paragraphs: [
            "PHP mendukung `+`, `-`, `*`, `/` (bagi), `%` (modulo/sisa bagi—sangat berguna untuk cek angka genap/ganjil `$angka % 2 === 0`), dan `**` (pangkat).",
            "Untuk menambah isi variabel yang sama, gunakan penyingkatan `$saldo += 50000;` (artinya `$saldo = $saldo + 50000;`) atau `$teks .= \" dunia\";` untuk menyambung teks.",
          ],
        },
        {
          heading: "Operator Logika: && (DAN), || (ATAU), ! (BUKAN)",
          paragraphs: [
            "`$umur >= 17 && $punyaKtp === true` bernilai `true` hanya jika KEDUA syarat benar. Sedangkan `||` bernilai `true` jika SALAH SATU syarat saja benar. Simbol `!` membalik kondisi (`!$blokir` berarti tidak diblokir).",
          ],
          callout: {
            kind: "pitfall",
            title: "Jebakan Klasik di Kondisi IF",
            text: "Kesalahan paling sering: menulis `if ($role = 'admin')` (satu `=`) alih-alih `if ($role === 'admin')`. Menulis satu `=` akan selalu menimpa `$role` menjadi 'admin' dan hasilnya selalu dianggap true!",
          },
        },
      ],
      annotatedExample: {
        title: "Menghitung Total Belanja & Syarat Gratis Ongkir",
        summary: "Kombinasi operator aritmatika, assignment gabungan, dan logika boolean.",
        code: `<?php
$harga = 75000;
$qty = 2;
$subtotal = $harga * $qty;
$member = true;

$dapatGratisOngkir = ($subtotal >= 100000) && ($member === true);
$sisaBagi = 10 % 3; // sisa pembagian 10 dibagi 3 adalah 1

echo "Subtotal: Rp " . number_format($subtotal, 0, ',', '.') . "\\n";
var_dump($dapatGratisOngkir);
echo "Sisa bagi 10 % 3 = {$sisaBagi}";`,
        annotations: [
          {
            line: 4,
            label: "Perkalian",
            explanation: "75000 * 2 menghasilkan 150000 dan disimpan ke $subtotal.",
          },
          {
            line: 7,
            label: "Logika Ketat &&",
            explanation: "Mengecek apakah subtotal >= 100000 DAN $member benar-benar boolean true.",
          },
          {
            line: 8,
            label: "Operator Modulo %",
            explanation: "10 dibagi 3 dapat 3 sisa 1. Modulo (%) mengembalikan angka sisa 1 tersebut.",
          },
        ],
      },
      sandboxPreset: {
        title: "Uji Perbandingan == vs === dan Logika",
        description: "Ubah nilai $inputUser atau $member untuk melihat efek operator ketat ===.",
        starterCode: `<?php
$pinBenar = 1234;
$inputUser = "1234";

echo "Pakai == (longgar): ";
var_dump($pinBenar == $inputUser);

echo "Pakai === (ketat): ";
var_dump($pinBenar === $inputUser);

$total = 50000;
$total += 25000; // sekarang 75000
echo "Total akhir: " . $total;
?>`,
      },
      challenge: {
        title: "Tantangan: Cek Syarat Kelulusan & Perbandingan Ketat",
        instruction:
          "Buat variabel $nilai = 82 dan $absen = 90. Buat variabel $lulus yang bernilai true hanya jika $nilai >= 75 DAN $absen >= 80, lalu cetak hasilnya pakai var_dump($lulus) serta tampilkan hasil 17 % 5.",
        starterCode: `<?php
$nilai = 82;
$absen = 90;
// Hitung $lulus menggunakan && dan cetak var_dump($lulus)
// Cetak juga sisa bagi 17 % 5
?>`,
        solutionCode: `<?php
$nilai = 82;
$absen = 90;
$lulus = $nilai >= 75 && $absen >= 80;
var_dump($lulus);
echo "Sisa: " . (17 % 5);
?>`,
        hints: [
          "Gunakan operator && untuk menggabungkan syarat $nilai >= 75 && $absen >= 80.",
          "17 % 5 menghasilkan 2.",
        ],
        validationMode: "rules",
        requiredOutputs: ["bool(true)", "2"],
        requiredCodePatterns: [{ pattern: "&&", label: "Menggunakan operator logika &&" }],
      },
      quiz: [
        {
          id: "q-01-04-1",
          prompt: "Apa hasil dari: var_dump(10 === '10'); ?",
          options: ["bool(true)", "bool(false)", "int(10)"],
          correctIndex: 1,
          explanation:
            "=== mengecek nilai sekaligus tipe data. 10 adalah integer sedangkan '10' adalah string, maka hasilnya false.",
        },
        {
          id: "q-01-04-2",
          prompt: "Apa akibatnya jika menulis if ($status = 'lunas') hanya dengan satu tanda = ?",
          options: [
            "PHP membandingkan $status dengan 'lunas' secara ketat",
            "PHP menimpa $status dengan 'lunas' lalu kondisi selalu dianggap benar",
            "Variabel $status terhapus",
          ],
          correctIndex: 1,
          explanation: "Satu tanda = adalah assignment (pengisian nilai), bukan perbandingan.",
        },
        {
          id: "q-01-04-3",
          prompt: "Untuk memeriksa apakah $angka adalah bilangan genap, ekspresi mana yang benar?",
          options: ["$angka / 2 === 0", "$angka % 2 === 0", "$angka * 2 === 0"],
          correctIndex: 1,
          explanation: "Operator modulo % mengambil sisa bagi. Angka genap dibagi 2 sisanya selalu 0.",
        },
      ],
      masteryChecklist: [
        "Saya bisa membedakan fungsi =, ==, dan === tanpa tertukar.",
        "Saya paham logika && (keduanya benar) vs || (salah satu benar).",
      ],
    },
    {
      id: "01-05",
      slug: "percabangan-if-else-dan-match",
      phaseSlug: "php-nol-dan-dasar",
      order: 5,
      title: "Percabangan Keputusan (if, else, switch, match)",
      subtitle: "Membuat kode mampu mengambil jalur keputusan berbeda berdasarkan kondisi data.",
      estimatedMinutes: 10,
      whyItMatters:
        "Tanpa percabangan, aplikasi tidak bisa membedakan mana admin vs tamu, mana stok habis vs tersedia, atau mana password benar vs salah. Di Laravel, percabangan ini muncul di validasi controller, middleware, hingga `@if` di Blade.",
      analogy: {
        title: "Persimpangan Jalan dengan Penjaga Rambu",
        body: "Bayangkan aliran eksekusi PHP seperti mobil yang melaju dari atas ke bawah. Saat bertemu `if / elseif / else`, PHP mengecek rambu dari atas satu per satu. Begitu menemukan SATU rambu yang bernilai `true`, mobil belok masuk ke cabang itu dan langsung melewati sisa cabang `elseif/else` lainnya.",
      },
      diagram: {
        type: "branch-flow",
        title: "Alur Evaluasi if -> elseif -> else",
        caption: "Hanya satu cabang pertama yang bernilai true yang dijalankan.",
        steps: [
          {
            title: "Cek Syarat Pertama (if)",
            actor: "Prioritas Tertinggi",
            detail: "Selalu tempatkan syarat paling ketat/tinggi di urutan teratas (misal skor >= 90 dulu, baru >= 75).",
            snippet: "if ($skor >= 90) { $grade = 'A'; }",
          },
          {
            title: "Cek Alternatif (elseif)",
            actor: "Dijalankan jika if false",
            detail: "Hanya diperiksa apabila syarat di atasnya tidak terpenuhi.",
            snippet: "elseif ($skor >= 75) { $grade = 'B'; }",
          },
          {
            title: "Jalur Cadangan (else)",
            actor: "Fallback Terakhir",
            detail: "Dijalankan bila semua kondisi di atas tidak ada yang cocok.",
            snippet: "else { $grade = 'C'; }",
          },
        ],
      },
      coreSections: [
        {
          heading: "Urutan Syarat Sangat Menentukan!",
          paragraphs: [
            "Jika kamu menulis `if ($skor >= 60)` di paling atas sebelum `elseif ($skor >= 90)`, maka skor `95` akan langsung terjebak masuk ke cabang `>= 60` dan tidak pernah menyentuh cabang `90`! Selalu urutkan kondisi rentang angka dari batas paling ketat/besar ke paling kecil.",
          ],
        },
        {
          heading: "match() di PHP 8: Lebih Rapi dari switch",
          paragraphs: [
            "Saat kamu memetakan satu nilai ke nilai lain (misalnya kode status `'paid'`, `'pending'`, `'failed'` menjadi label bahasa Indonesia), PHP 8 menyediakan `match ($status) { ... }` yang langsung mengembalikan nilai, memakai perbandingan ketat `===`, dan tidak butuh kata kunci `break;`.",
          ],
          callout: {
            kind: "laravel-bridge",
            title: "Jembatan ke Laravel",
            text: "Di Laravel 10/11/12, ekspresi `match()` sangat disukai untuk memetakan status pesanan, warna badge di model accessor, atau menentukan tipe diskon secara ringkas dan aman.",
          },
        },
      ],
      annotatedExample: {
        title: "Penentuan Grade Nilai & Status Pembayaran dengan match()",
        summary: "Menggabungkan if/elseif berurutan dan match() modern PHP 8.",
        code: `<?php
$skor = 88;

if ($skor >= 90) {
    $predikat = "Sangat Baik";
} elseif ($skor >= 75) {
    $predikat = "Lulus";
} else {
    $predikat = "Perlu Remedial";
}

$statusKode = "paid";
$labelBayar = match ($statusKode) {
    "paid" => "Sudah Lunas",
    "pending" => "Menunggu Pembayaran",
    default => "Dibatalkan",
};

echo "Predikat: {$predikat} | Status: {$labelBayar}";`,
        annotations: [
          {
            line: 4,
            label: "Cek Batas Teratas",
            explanation: "Skor 88 gagal pada $skor >= 90, jadi PHP lanjut ke baris elseif.",
          },
          {
            line: 6,
            label: "Cabang Terpilih",
            explanation: "88 >= 75 bernilai true, maka $predikat diisi 'Lulus' dan blok else dilewati.",
          },
          {
            line: 13,
            label: "PHP 8 match()",
            explanation: "Membandingkan $statusKode dengan === secara otomatis dan mengembalikan string hasil ke $labelBayar.",
          },
        ],
      },
      sandboxPreset: {
        title: "Simulasi Mesin Tiket & Diskon",
        description: "Ubah $usia dan $kodeHari untuk mengamati jalur cabang yang tereksekusi di Trace.",
        starterCode: `<?php
$usia = 15;
$kodeHari = "weekend";

if ($usia < 5) {
    $tarif = 0;
} elseif ($usia <= 17) {
    $tarif = 25000;
} else {
    $tarif = 50000;
}

$tambahan = match ($kodeHari) {
    "weekend" => 10000,
    "weekday" => 0,
    default => 0,
};

$total = $tarif + $tambahan;
echo "Total tiket: Rp " . number_format($total, 0, ',', '.');
?>`,
      },
      challenge: {
        title: "Tantangan: Klasifikasi Ongkir Berdasarkan Berat",
        instruction:
          "Lengkapi percabangan untuk $beratKg = 6: jika $beratKg <= 1 ongkir 10000, elseif $beratKg <= 5 ongkir 25000, selain itu ongkir 45000. Cetak 'Ongkir: 45000'.",
        starterCode: `<?php
$beratKg = 6;
$ongkir = 0;

// Tulis logika if / elseif / else di sini

echo "Ongkir: {$ongkir}";
?>`,
        solutionCode: `<?php
$beratKg = 6;
$ongkir = 0;

if ($beratKg <= 1) {
    $ongkir = 10000;
} elseif ($beratKg <= 5) {
    $ongkir = 25000;
} else {
    $ongkir = 45000;
}

echo "Ongkir: {$ongkir}";
?>`,
        hints: [
          "Mulai dari kondisi terkecil: if ($beratKg <= 1) { $ongkir = 10000; }",
          "Lanjutkan dengan elseif ($beratKg <= 5) dan ditutup else { $ongkir = 45000; }",
        ],
        validationMode: "output-exact",
        expectedOutput: "Ongkir: 45000",
        requiredCodePatterns: [
          { pattern: "if\\s*\\(", label: "Menggunakan percabangan if" },
          { pattern: "elseif\\s*\\(", label: "Menggunakan percabangan elseif" },
        ],
      },
      quiz: [
        {
          id: "q-01-05-1",
          prompt: "Jika $nilai = 95, apa hasil kode: if ($nilai >= 60) { echo 'C'; } elseif ($nilai >= 90) { echo 'A'; } ?",
          options: ["A", "C", "CA"],
          correctIndex: 1,
          explanation:
            "PHP mengeksekusi cabang pertama yang bernilai true. Karena 95 >= 60 sudah benar, blok pertama langsung jalan dan elseif dilewati!",
        },
        {
          id: "q-01-05-2",
          prompt: "Apa keunggulan utama match() dibanding switch()?",
          options: [
            "match() memakai perbandingan ketat === dan tidak butuh break;",
            "match() hanya bisa dipakai untuk angka bulat",
            "match() otomatis mengulang kode berkali-kali",
          ],
          correctIndex: 0,
          explanation:
            "match() membandingkan dengan ===, langsung mengembalikan nilai, dan aman dari bug lupa menaruh break;.",
        },
        {
          id: "q-01-05-3",
          prompt: "Kapan blok else dijalankan?",
          options: [
            "Selalu dijalankan di setiap akhir program",
            "Hanya jika seluruh kondisi if dan elseif di atasnya bernilai false",
            "Saat variabel belum dibuat",
          ],
          correctIndex: 1,
          explanation: "Blok else adalah jalur cadangan terakhir bila tidak ada kondisi sebelumnya yang cocok.",
        },
      ],
      masteryChecklist: [
        "Saya tahu menyusun urutan if/elseif agar rentang angka tidak salah terjebak.",
        "Saya bisa menggunakan match() untuk memetakan kode status secara bersih.",
      ],
    },
  ],
};
