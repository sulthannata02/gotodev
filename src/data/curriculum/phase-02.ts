import type { Phase } from "@/types/curriculum";

export const phase02: Phase = {
  id: "phase-02",
  slug: "logika-array-dan-fungsi",
  number: "02",
  title: "Perulangan, Array & Fungsi",
  shortTitle: "Array & Fungsi",
  tagline: "Kelola kumpulan data seperti tabel nyata dan pecah logika jadi fungsi yang teruji.",
  description:
    "Kuasai struktur data paling penting di PHP: perulangan foreach, associative array (fondasi data JSON & Eloquent), array multidimensi, fungsi ber-return, serta cara membaca pesan error PHP.",
  imagePath: "/images/phase-02-optics.png",
  outcome:
    "Mampu mengolah daftar produk/user berbentuk array multidimensi, menulis fungsi modular, dan menaklukkan error tanpa panik.",
  prerequisites: "Sudah menyelesaikan Fase 01 (Variabel, Operator, & Percabangan).",
  lessons: [
    {
      id: "02-01",
      slug: "perulangan-for-while-foreach",
      phaseSlug: "logika-array-dan-fungsi",
      order: 1,
      title: "Perulangan (for, while, foreach)",
      subtitle: "Mengotomatiskan pekerjaan berulang tanpa mengetik kode yang sama ratusan kali.",
      estimatedMinutes: 9,
      whyItMatters:
        "Di aplikasi nyata, kamu tidak tahu ada berapa baris produk atau komentar di database (bisa 3, bisa 5.000). Perulangan adalah cara PHP merender seluruh daftar data dengan hanya menulis template satu kali.",
      analogy: {
        title: "Ban Berjalan di Pabrik",
        body: "Daripada mengecap kotak satu per satu dengan tangan 100 kali, kamu menaruh kotak di ban berjalan (`foreach`): mesin otomatis mengambil kotak pertama, memberi label, lanjut ke kotak berikutnya hingga kotak di daftar habis.",
      },
      diagram: {
        type: "loop-iterator",
        title: "Cara Kerja for vs foreach di Memori",
        caption: "Amati bagaimana pointer bergerak melintasi setiap putaran.",
        steps: [
          {
            title: "Inisialisasi ($i = 1)",
            actor: "Putaran #1",
            detail: "Untuk loop berhitung seperti `for`, PHP membuat pencacah awal sekali saja di awal.",
            snippet: "for ($i = 1; $i <= 3; $i++)",
          },
          {
            title: "Cek Syarat Berhenti ($i <= 3)",
            actor: "Penjaga Batas",
            detail: "Selama kondisi bernilai true, isi blok kurung kurawal dijalankan. Begitu false, loop berhenti.",
            snippet: "echo $i; // mencetak 1, 2, 3",
          },
          {
            title: "foreach untuk Daftar Data",
            actor: "Standar PHP & Blade",
            detail: "Tidak perlu menghitung panjang array atau mengelola $i—foreach otomatis mengambil setiap elemen satu per satu.",
            snippet: "foreach ($menu as $item) { echo $item; }",
          },
        ],
      },
      coreSections: [
        {
          heading: "Pilih yang Tepat: for, while, atau foreach?",
          paragraphs: [
            "Gunakan `for` ketika jumlah pengulangannya berdasarkan hitungan angka jelas (misal cetak nomor halaman 1 sampai 10). Gunakan `while` ketika perulangan bergantung pada kondisi yang belum pasti kapan selesai.",
            "Gunakan `foreach` 90% dari waktumu di PHP & Laravel! Setiap kali kamu punya daftar item, hasil query database, atau input checkbox, `foreach` adalah cara paling bersih dan bebas error indeks.",
          ],
          callout: {
            kind: "laravel-bridge",
            title: "Jembatan ke Laravel",
            text: "Di file tampilan Blade Laravel nanti, kamu akan hampir selalu menulis `@foreach ($tasks as $task) ... @endforeach` untuk merender baris tabel atau daftar kartu.",
          },
        },
        {
          heading: "break dan continue",
          paragraphs: [
            "`continue;` langsung melompati sisa kode di putaran saat ini dan lanjut ke putaran berikutnya. `break;` menghentikan perulangan secara total seketika.",
          ],
        },
      ],
      annotatedExample: {
        title: "Menjumlahkan Total dengan foreach & for",
        summary: "Perhatikan bagaimana variabel $total di luar loop menampung akumulasi nilai di dalam loop.",
        code: `<?php
$belanja = [15000, 25000, 10000];
$total = 0;

foreach ($belanja as $harga) {
    $total += $harga;
}

echo "Total belanja: {$total}\\n";

for ($no = 1; $no <= 3; $no++) {
    echo "Antrean #{$no}\\n";
}`,
        annotations: [
          {
            line: 3,
            label: "Wadah Akumulator",
            explanation: "$total wajib disiapkan DI LUAR loop agar tidak ter-reset menjadi 0 di tiap putaran.",
          },
          {
            line: 5,
            label: "Iterasi foreach",
            explanation: "Pada putaran 1 $harga = 15000, putaran 2 $harga = 25000, putaran 3 $harga = 10000.",
          },
          {
            line: 6,
            label: "Tambah Bertahap",
            explanation: "$total += $harga menambah isi $total secara berturut-turut hingga jadi 50000.",
          },
        ],
      },
      sandboxPreset: {
        title: "Trace Pergerakan Loop Step-by-Step",
        description: "Jalankan lalu geser Trace Memori untuk melihat $total dan $no berubah di tiap putaran!",
        starterCode: `<?php
$keranjang = [12000, 8000, 30000];
$jumlahTotal = 0;

foreach ($keranjang as $item) {
    $jumlahTotal += $item;
}

echo "Total bayar: Rp {$jumlahTotal}\\n";

for ($i = 1; $i <= 4; $i++) {
    if ($i === 3) {
        continue; // lewati nomor 3
    }
    echo "Loket {$i}\\n";
}
?>`,
      },
      challenge: {
        title: "Tantangan: Filter & Hitung Jumlah Nilai Lulus",
        instruction:
          "Diberikan array $daftarNilai = [60, 85, 78, 50, 92]. Gunakan foreach dan if untuk menghitung berapa banyak nilai yang >= 75 ke dalam variabel $lulusCount, lalu cetak 'Lulus: 3'.",
        starterCode: `<?php
$daftarNilai = [60, 85, 78, 50, 92];
$lulusCount = 0;

// Tulis foreach dan if di sini

echo "Lulus: {$lulusCount}";
?>`,
        solutionCode: `<?php
$daftarNilai = [60, 85, 78, 50, 92];
$lulusCount = 0;

foreach ($daftarNilai as $nilai) {
    if ($nilai >= 75) {
        $lulusCount++;
    }
}

echo "Lulus: {$lulusCount}";
?>`,
        hints: [
          "Gunakan foreach ($daftarNilai as $nilai) { ... }",
          "Di dalam loop cek if ($nilai >= 75) { $lulusCount++; }",
        ],
        validationMode: "output-exact",
        expectedOutput: "Lulus: 3",
        requiredCodePatterns: [{ pattern: "foreach\\s*\\(", label: "Menggunakan foreach" }],
      },
      quiz: [
        {
          id: "q-02-01-1",
          prompt: "Mengapa variabel penghitung $total = 0; harus diletakkan SEBELUM blok foreach, bukan di dalam kurung kurawal foreach?",
          options: [
            "Jika ditaruh di dalam, nilainya selalu di-reset kembali ke 0 setiap putaran baru",
            "PHP melarang membuat variabel di dalam loop",
            "Agar kode berwarna lebih rapi",
          ],
          correctIndex: 0,
          explanation: "Menaruh $total = 0; di dalam loop membuat hasil putaran sebelumnya terhapus terus menerus.",
        },
        {
          id: "q-02-01-2",
          prompt: "Apa bedanya break; dan continue; di dalam perulangan?",
          options: [
            "break menghentikan seluruh loop, continue hanya melompati sisa putaran saat ini dan lanjut ke putaran berikutnya",
            "break melompati 1 putaran, continue mematikan seluruh server",
            "Keduanya sama persis",
          ],
          correctIndex: 0,
          explanation: "break = keluar total dari loop; continue = skip ke iterasi berikutnya.",
        },
        {
          id: "q-02-01-3",
          prompt: "Kapan perulangan foreach paling tepat dipakai?",
          options: [
            "Saat ingin memproses setiap elemen dari sebuah array/daftar data",
            "Saat ingin menunggu koneksi selama tidak terbatas",
            "Hanya saat data berupa angka 1-10",
          ],
          correctIndex: 0,
          explanation: "foreach dibuat khusus untuk menyusuri elemen array/collection dengan aman dan mudah dibaca.",
        },
      ],
      masteryChecklist: [
        "Saya paham alur putaran for dan foreach di memori.",
        "Saya tahu kenapa variabel akumulator ($total) ditaruh di luar loop.",
      ],
    },
    {
      id: "02-02",
      slug: "indexed-dan-associative-array",
      phaseSlug: "logika-array-dan-fungsi",
      order: 2,
      title: "Indexed Array & Associative Array",
      subtitle: "Membedakan daftar urutan nomor [0, 1] vs pasangan kunci-nilai ['nama' => 'Dina'].",
      estimatedMinutes: 10,
      whyItMatters:
        "Di PHP, data form `$_POST`, baris tabel database, format JSON API, hingga konfigurasi Laravel semuanya berbentuk **Associative Array**. Menguasai `'key' => 'value'` adalah titik balik terbesar dalam belajar PHP.",
      analogy: {
        title: "Loker Bernomor vs Loker Berlabel Nama",
        body: "Indexed Array seperti deretan loker bernomor `0, 1, 2`: kamu mengambil isi berdasarkan posisi urutannya (`$buah[0]`). Associative Array seperti loker yang punya papan nama khusus: `'nama'`, `'email'`, `'role'`—jauh lebih jelas daripada menebak-nebak apakah email ada di posisi ke-1 atau ke-2!",
      },
      diagram: {
        type: "array-table",
        title: "Anatomi Array Berindeks vs Asosiatif",
        caption: "Bandingkan cara mengakses nilai berdasarkan indeks angka vs key string.",
        steps: [
          {
            title: "Indexed Array (Mulai dari Indeks 0)",
            actor: "[0 => 'Merah', 1 => 'Biru']",
            detail: "Elemen pertama selalu ada di indeks [0], bukan [1]! Tambah elemen baru di ujung cukup pakai $warna[] = 'Hijau'.",
            snippet: '$warna = ["Merah", "Biru"];\necho $warna[0]; // Merah',
          },
          {
            title: "Associative Array (Pasangan Key => Value)",
            actor: "['nama' => 'Sari', 'kota' => 'Malang']",
            detail: "Menggunakan tanda panah gemuk (=>) untuk mengikat key dengan nilainya.",
            snippet: '$user = ["nama" => "Sari", "kota" => "Malang"];\necho $user["kota"];',
          },
          {
            title: "Loop Key dan Value Sekaligus",
            actor: "foreach ($arr as $key => $val)",
            detail: "Kamu bisa mengambil nama kunci sekaligus nilainya di dalam satu putaran.",
            snippet: 'foreach ($user as $k => $v) { echo "$k: $v"; }',
          },
        ],
      },
      coreSections: [
        {
          heading: "Bahaya Salah Key & Indeks Dimulai dari Nol",
          paragraphs: [
            "Jika sebuah array berisi 3 item, indeks validnya adalah `0`, `1`, dan `2`. Memanggil `$item[3]` akan memicu error `Undefined array key 3`.",
            "Begitu juga pada associative array, nama key huruf besar/kecil harus persis (`$user['Email']` berbeda dengan `$user['email']`).",
          ],
          callout: {
            kind: "laravel-bridge",
            title: "Jembatan ke Laravel",
            text: "Saat mengirim data dari Controller ke Blade di Laravel (`return view('profil', ['user' => $user, 'judul' => 'Dashboard'])`), atau memvalidasi request, kamu sedang mengirim Associative Array!",
          },
        },
      ],
      annotatedExample: {
        title: "Mengelola Data Profil dengan Associative Array",
        summary: "Membaca, mengubah nilai key, menambah key baru, dan menelusuri semuanya.",
        code: `<?php
$profil = [
    "nama" => "Tari",
    "pekerjaan" => "Desainer",
    "pengalaman" => 2
];

$profil["pengalaman"] = 3; // ubah nilai
$profil["kota"] = "Yogyakarta"; // tambah key baru

foreach ($profil as $kunci => $nilai) {
    echo "{$kunci} => {$nilai}\\n";
}`,
        annotations: [
          {
            line: 2,
            label: "Sintaks Array Modern []",
            explanation: "Sejak PHP 5.4, array cukup ditulis ringkas menggunakan kurung siku [...].",
          },
          {
            line: 8,
            label: "Update Nilai",
            explanation: "Mengisi ulang key 'pengalaman' dengan angka baru 3.",
          },
          {
            line: 9,
            label: "Key Baru Dinamis",
            explanation: "Jika key 'kota' belum ada, PHP otomatis menambahkannya ke dalam array.",
          },
          {
            line: 11,
            label: "Foreach Key & Value",
            explanation: "$kunci mengambil 'nama', 'pekerjaan', dll; $nilai mengambil isinya.",
          },
        ],
      },
      sandboxPreset: {
        title: "Eksperimen Indexed & Associative Array",
        description: "Coba tambahkan elemen baru ke $tugas atau ubah data $akun.",
        starterCode: `<?php
$hobi = ["Membaca", "Ngoding"];
$hobi[] = "Lari"; // masuk ke indeks 2

echo "Hobi pertama: {$hobi[0]}\\n";
echo "Total hobi: " . count($hobi) . "\\n\\n";

$akun = [
    "username" => "ardhi_dev",
    "level" => "Pemula",
    "poin" => 120
];

echo "Halo {$akun['username']}, levelmu {$akun['level']}";
?>`,
      },
      challenge: {
        title: "Tantangan: Bangun Kartu Produk Associative Array",
        instruction:
          "Buat associative array $produk dengan key 'nama' => 'Mouse Wireless', 'harga' => 175000, 'stok' => 8. Lalu ubah 'stok' menjadi 7 dan cetak: 'Mouse Wireless - Stok: 7'.",
        starterCode: `<?php
$produk = [
    // lengkapi key nama, harga, stok di sini
];
// ubah stok menjadi 7 dan cetak hasilnya
?>`,
        solutionCode: `<?php
$produk = [
    "nama" => "Mouse Wireless",
    "harga" => 175000,
    "stok" => 8
];
$produk["stok"] = 7;
echo "{$produk['nama']} - Stok: {$produk['stok']}";
?>`,
        hints: [
          "Gunakan tanda panah => untuk pasangan key dan value di dalam [...].",
          "Untuk mencetak isi array di dalam kutip ganda, bungkus dengan kurung kurawal: {$produk['nama']}.",
        ],
        validationMode: "output-exact",
        expectedOutput: "Mouse Wireless - Stok: 7",
        requiredCodePatterns: [{ pattern: "=>", label: "Menggunakan syntax associative array (=>)" }],
      },
      quiz: [
        {
          id: "q-02-02-1",
          prompt: "Pada $kota = ['Jakarta', 'Surabaya', 'Medan']; berapakah indeks untuk 'Medan'?",
          options: ["3", "2", "1"],
          correctIndex: 1,
          explanation: "Indeks array dihitung mulai dari 0: 0 => Jakarta, 1 => Surabaya, 2 => Medan.",
        },
        {
          id: "q-02-02-2",
          prompt: "Bagaimana cara menambah item 'Kamis' ke akhir array berindeks $hari?",
          options: ["$hari[] = 'Kamis';", "$hari + 'Kamis';", "$hari.push('Kamis');"],
          correctIndex: 0,
          explanation: "Di PHP, menaruh kurung siku kosong [] pada assignment otomatis menambah elemen di indeks terakhir.",
        },
        {
          id: "q-02-02-3",
          prompt: "Simbol apa yang digunakan untuk memisahkan key dan value pada associative array?",
          options: ["->", "=>", "::"],
          correctIndex: 1,
          explanation: "=> digunakan pada array ['key' => 'val']. Sedangkan -> dipakai untuk properti/method object.",
        },
      ],
      masteryChecklist: [
        "Saya tahu bahwa indeks array selalu dimulai dari 0.",
        "Saya bisa membuat, membaca, dan memperbarui associative array ['key' => 'value'].",
      ],
    },
    {
      id: "02-03",
      slug: "array-multidimensi-dan-manipulasi",
      phaseSlug: "logika-array-dan-fungsi",
      order: 3,
      title: "Array Multidimensi & Fungsi Array Penting",
      subtitle: "Merepresentasikan tabel database di PHP, serta memfilter dan memetakan data.",
      estimatedMinutes: 11,
      whyItMatters:
        "Setiap kali kamu mengambil banyak baris data dari MySQL atau Eloquent Laravel, hasilnya adalah **Array Multidimensi** (daftar yang tiap item-nya adalah associative array). Mengerti bentuk ini berarti kamu sudah mengerti cara membaca data dari database.",
      analogy: {
        title: "Spreadsheet Excel di Dalam Memori",
        body: "Bayangkan array luar sebagai daftar baris tabel (Baris 0, Baris 1, Baris 2), dan masing-masing baris adalah associative array berisi kolom (`'id'`, `'nama'`, `'harga'`).",
      },
      diagram: {
        type: "array-table",
        title: "Struktur Tabel Data di PHP",
        caption: "Daftar produk = Array berisi beberapa Associative Array.",
        steps: [
          {
            title: "Baris Pertama ($daftar[0])",
            actor: "Array Baris #0",
            detail: "Mengakses $daftar[0]['nama'] memilih baris 0 lalu mengambil kolom 'nama'.",
            snippet: "['nama' => 'Buku PHP', 'harga' => 65000]",
          },
          {
            title: "Menelusuri Semua Baris",
            actor: "foreach ($daftar as $row)",
            detail: "Di tiap putaran, $row mewakili satu baris utuh sehingga kamu cukup panggil $row['nama'].",
            snippet: "foreach ($daftar as $item) { echo $item['nama']; }",
          },
          {
            title: "Menyaring Data (array_filter)",
            actor: "Functional PHP",
            detail: "Memilih baris tertentu tanpa mengubah array asli—konsep dasar di balik Collection Laravel.",
            snippet: "array_filter($daftar, fn($x) => $x['harga'] < 70000)",
          },
        ],
      },
      coreSections: [
        {
          heading: "5 Fungsi Array yang Wajib Kamu Kenal",
          paragraphs: [
            "1. `count($arr)` — menghitung jumlah elemen.\n2. `in_array('admin', $roles)` — mengecek apakah suatu nilai ada di array.\n3. `array_filter($arr, fn($item) => ...)` — menyaring item yang memenuhi syarat.\n4. `array_map(fn($item) => ..., $arr)` — mengubah bentuk setiap item menjadi array baru.\n5. `implode(', ', $tags)` — menggabungkan isi array menjadi satu kalimat string.",
          ],
          callout: {
            kind: "laravel-bridge",
            title: "Jembatan ke Laravel Collection",
            text: "Laravel terkenal dengan fitur `collect($data)->filter(...)->map(...)`. Semua itu berakar langsung dari `array_filter` dan `array_map` di PHP native ini!",
          },
        },
      ],
      annotatedExample: {
        title: "Menyaring Produk Murah dari Tabel Multidimensi",
        summary: "Mengakses data tabel dengan foreach dan arrow function array_filter.",
        code: `<?php
$katalog = [
    ["nama" => "Mouse", "harga" => 90000],
    ["nama" => "Kabel USB", "harga" => 25000],
    ["nama" => "Alas Meja", "harga" => 45000],
];

$murah = array_filter($katalog, fn($p) => $p["harga"] <= 50000);

echo "Ditemukan " . count($murah) . " produk hemat:\\n";
foreach ($murah as $item) {
    echo "- {$item['nama']}: Rp {$item['harga']}\\n";
}`,
        annotations: [
          {
            line: 2,
            label: "Array 2 Dimensi",
            explanation: "$katalog memiliki 3 baris; masing-masing baris berupa associative array.",
          },
          {
            line: 8,
            label: "Filter dengan Arrow Function",
            explanation: "fn($p) => $p['harga'] <= 50000 mengecek tiap baris dan hanya meloloskan yang <= 50000.",
          },
          {
            line: 11,
            label: "Iterasi Hasil Filter",
            explanation: "Mencetak hanya item yang lolos penyaringan (Kabel USB & Alas Meja).",
          },
        ],
      },
      sandboxPreset: {
        title: "Olah Data Katalog & Transformasi array_map",
        description: "Ubah batas filter harga atau coba gabungkan nama tag dengan implode().",
        starterCode: `<?php
$tugas = [
    ["judul" => "Install Editor", "selesai" => true],
    ["judul" => "Belajar Array", "selesai" => true],
    ["judul" => "Kuasai Laravel", "selesai" => false],
];

$aktif = array_filter($tugas, fn($t) => $t["selesai"] === false);
echo "Tugas belum selesai: " . count($aktif) . "\\n";

$hanyaJudul = array_map(fn($t) => $t["judul"], $tugas);
echo "Semua topik: " . implode(" -> ", $hanyaJudul);
?>`,
      },
      challenge: {
        title: "Tantangan: Hitung Total Harga Item Aktif",
        instruction:
          "Dari array multidimensi $items, gunakan foreach dan if untuk menjumlahkan harga item yang 'aktif' === true ke dalam $totalAktif, lalu cetak 'Total Aktif: 140000'.",
        starterCode: `<?php
$items = [
    ["nama" => "Domain", "harga" => 110000, "aktif" => true],
    ["nama" => "Addon", "harga" => 50000, "aktif" => false],
    ["nama" => "SSL", "harga" => 30000, "aktif" => true],
];
$totalAktif = 0;

// Tulis foreach untuk menjumlahkan yang aktif === true

echo "Total Aktif: {$totalAktif}";
?>`,
        solutionCode: `<?php
$items = [
    ["nama" => "Domain", "harga" => 110000, "aktif" => true],
    ["nama" => "Addon", "harga" => 50000, "aktif" => false],
    ["nama" => "SSL", "harga" => 30000, "aktif" => true],
];
$totalAktif = 0;

foreach ($items as $item) {
    if ($item["aktif"] === true) {
        $totalAktif += $item["harga"];
    }
}

echo "Total Aktif: {$totalAktif}";
?>`,
        hints: [
          "Di dalam foreach ($items as $item), cek if ($item['aktif'] === true).",
          "Tambahkan $item['harga'] ke dalam $totalAktif dengan +=.",
        ],
        validationMode: "output-exact",
        expectedOutput: "Total Aktif: 140000",
        requiredCodePatterns: [{ pattern: "foreach\\s*\\(", label: "Memakai foreach menelusuri $items" }],
      },
      quiz: [
        {
          id: "q-02-03-1",
          prompt: "Pada $users = [['nama' => 'Adi'], ['nama' => 'Rina']]; bagaimana cara mengambil teks 'Rina'?",
          options: ["$users['nama'][1]", "$users[1]['nama']", "$users[2]['nama']"],
          correctIndex: 1,
          explanation: "Baris kedua ada di indeks [1], lalu di dalamnya kita ambil key ['nama'].",
        },
        {
          id: "q-02-03-2",
          prompt: "Fungsi apa yang mengubah array ['php', 'laravel'] menjadi string 'php, laravel'?",
          options: ["explode(', ', $arr)", "implode(', ', $arr)", "count($arr)"],
          correctIndex: 1,
          explanation: "implode() menggabungkan elemen array menjadi string; explode() memecah string menjadi array.",
        },
        {
          id: "q-02-03-3",
          prompt: "Apa perbedaan fungsi array_filter dan array_map?",
          options: [
            "array_filter menyaring elemen berdasarkan syarat true/false; array_map mengubah bentuk setiap elemen",
            "array_filter mengurutkan angka; array_map menghapus duplikat",
            "Keduanya menghasilkan output yang sama",
          ],
          correctIndex: 0,
          explanation: "Filter = kurangi item yang tidak lolos; Map = transformasi semua item jadi bentuk baru.",
        },
      ],
      masteryChecklist: [
        "Saya bisa membaca dan menulis array multidimensi seperti tabel database.",
        "Saya mengerti peran count(), implode(), array_filter(), dan array_map().",
      ],
    },
    {
      id: "02-04",
      slug: "fungsi-return-dan-scope",
      phaseSlug: "logika-array-dan-fungsi",
      order: 4,
      title: "Fungsi, Parameter, Return & Variable Scope",
      subtitle: "Membungkus logika agar bisa dipakai ulang dan memahami batas ruang memori fungsi.",
      estimatedMinutes: 10,
      whyItMatters:
        "Ada dua hal yang membuat pemula mentok di fungsi: (1) menulis `echo` di dalam fungsi bukannya `return`, dan (2) heran kenapa variabel di luar fungsi tiba-tiba 'Undefined' di dalam fungsi. Dua konsep ini wajib beres sebelum masuk OOP dan Laravel Controller!",
      analogy: {
        title: "Mesin Blender dengan Dinding Kedap Memori",
        body: "Sebuah fungsi seperti blender tertutup: kamu memasukkan bahan lewat lubang atas (**parameter**), mesin memprosesnya di ruang terisolasi (**local scope**—blender tidak bisa sembarangan mengambil bumbu dari meja dapur di luar!), lalu menuangkan jus jadi ke gelas (**return value**).",
      },
      diagram: {
        type: "function-blackbox",
        title: "Input (Parameter) -> Proses Terisolasi -> Output (return)",
        caption: "Mengapa variabel di dalam fungsi terpisah dari variabel di luar fungsi.",
        steps: [
          {
            title: "1. Kirim Argumen ke Parameter",
            actor: "Pemanggil Fungsi",
            detail: "Data di luar diteruskan masuk ke parameter fungsi: hitungDiskon(100000, 20).",
            snippet: "$bayar = hitungDiskon(100000, 20);",
          },
          {
            title: "2. Scope Lokal di Dalam Fungsi",
            actor: "Ruang Terisolasi PHP",
            detail: "Di PHP, variabel global DI LUAR fungsi TIDAK otomatis terlihat di dalam fungsi (berbeda dengan JavaScript!). Ini menjaga fungsi tetap aman dan terprediksi.",
            snippet: "function hitungDiskon(int $harga, int $persen): int",
          },
          {
            title: "3. Kembalikan Hasil dengan return",
            actor: "Output Terukur",
            detail: "return mengirim nilai kembali ke pemanggil agar bisa disimpan ke variabel atau dihitung lagi. Setelah return dijalankan, fungsi langsung berhenti.",
            snippet: "return $harga - ($harga * $persen / 100);",
          },
        ],
      },
      coreSections: [
        {
          heading: "echo vs return: Kesalahan Terbesar Pemula",
          paragraphs: [
            "Jika sebuah fungsi memakai `echo $hasil;`, nilai itu langsung ditembakkan ke layar dan fungsi mengembalikan `null`—akibatnya kamu tidak bisa menyimpan hasilnya ke variabel `$total = tambah(2, 3) * 10;`.",
            "Dengan memakai `return $hasil;`, fungsi menjadi murni pengolah data. Pemanggilnyalah yang bebas memutuskan apakah hasilnya mau di-echo, disimpan ke database, atau dikirim ke View Blade.",
          ],
          callout: {
            kind: "laravel-bridge",
            title: "Jembatan ke Laravel",
            text: "Setiap method Controller di Laravel mengakhiri tugasnya dengan `return view(...)` atau `return redirect(...)`—bukan `echo`! Jika kamu memakai `echo` di tengah controller Laravel, susunan response HTTP-nya akan berantakan.",
          },
        },
        {
          heading: "Default Parameter & Type Hinting",
          paragraphs: [
            "Kamu bisa memberi nilai bawaan (`function sapa(string $nama, string $peran = 'Siswa'): string`). Jika argumen kedua tidak dikirim, PHP memakai `'Siswa'`.",
          ],
        },
      ],
      annotatedExample: {
        title: "Fungsi Kalkulator Pajak dengan Return & Default Parameter",
        summary: "Fungsi bersih yang memproses input, mengembalikan nilai, dan dipanggil berulang kali.",
        code: `<?php
function formatRupiah(int $angka): string {
    return "Rp " . number_format($angka, 0, ',', '.');
}

function hitungTotal(int $harga, float $pajak = 0.11): int {
    $nominalPajak = (int) round($harga * $pajak);
    return $harga + $nominalPajak;
}

$tagihan = hitungTotal(100000);
echo "Total dengan PPN 11%: " . formatRupiah($tagihan);`,
        annotations: [
          {
            line: 2,
            label: "Type Hint Input & Return",
            explanation: "(int $angka): string artinya menerima angka bulat dan mengembalikan teks string.",
          },
          {
            line: 6,
            label: "Parameter Default",
            explanation: "$pajak = 0.11 otomatis dipakai kalau pemanggil hanya mengirim 1 argumen.",
          },
          {
            line: 8,
            label: "return Mengembalikan Hasil",
            explanation: "Hasil penjumlahan dikirim balik ke pemanggil untuk disimpan ke $tagihan.",
          },
          {
            line: 11,
            label: "Komposisi Fungsi",
            explanation: "Nilai return dari hitungTotal() langsung bisa diteruskan ke formatRupiah().",
          },
        ],
      },
      sandboxPreset: {
        title: "Uji Scope & Return Value",
        description: "Lihat apa yang terjadi saat fungsi memanggil variabel lokal vs parameter.",
        starterCode: `<?php
$diskonGlobal = 5000; // di luar fungsi

function hitungHarga(int $harga, int $potongan = 0): int {
    // $diskonGlobal tidak bisa diakses langsung di sini (terisolasi!)
    return $harga - $potongan;
}

$akhir = hitungHarga(50000, $diskonGlobal);
echo "Harga setelah potongan: Rp {$akhir}";
?>`,
      },
      challenge: {
        title: "Tantangan: Buat Fungsi hitungLuasPersegiPanjang",
        instruction:
          "Buat fungsi bernama hitungLuas($panjang, $lebar) yang MENGEMBALIKAN (return) hasil perkalian panjang * lebar. Panggil dengan angka 8 dan 5, simpan ke $luas, lalu cetak 'Luas: 40'.",
        starterCode: `<?php
// Buat function hitungLuas($panjang, $lebar) di sini

$luas = hitungLuas(8, 5);
echo "Luas: {$luas}";
?>`,
        solutionCode: `<?php
function hitungLuas(int $panjang, int $lebar): int {
    return $panjang * $lebar;
}

$luas = hitungLuas(8, 5);
echo "Luas: {$luas}";
?>`,
        hints: [
          "Tulis: function hitungLuas($panjang, $lebar) { return $panjang * $lebar; }",
          "Pastikan memakai return, bukan echo di dalam fungsi.",
        ],
        validationMode: "output-exact",
        expectedOutput: "Luas: 40",
        requiredCodePatterns: [
          { pattern: "function\\s+hitungLuas", label: "Mendefinisikan function hitungLuas" },
          { pattern: "return\\s+", label: "Menggunakan return di dalam fungsi" },
        ],
      },
      quiz: [
        {
          id: "q-02-04-1",
          prompt: "Di PHP, jika $pesan = 'Halo'; dibuat di luar fungsi, apakah fungsi sapa() bisa langsung menulis echo $pesan; di dalamnya tanpa parameter?",
          options: [
            "Bisa, seperti di JavaScript",
            "Tidak! Fungsi di PHP mengisolasi scope lokalnya, sehingga muncul Undefined variable $pesan",
            "Bisa asalkan memakai huruf kapital",
          ],
          correctIndex: 1,
          explanation:
            "Di PHP, variabel di luar fungsi tidak otomatis masuk ke dalam fungsi. Selalu kirim data lewat parameter!",
        },
        {
          id: "q-02-04-2",
          prompt: "Mengapa fungsi sebaiknya menggunakan return daripada echo?",
          options: [
            "Karena return membuat hasil fungsi bisa disimpan, dihitung ulang, atau diuji kembali",
            "Karena echo tidak bisa mencetak angka",
            "Karena return lebih cepat mengetiknya",
          ],
          correctIndex: 0,
          explanation: "return memisahkan logika perhitungan dari tampilan.",
        },
        {
          id: "q-02-04-3",
          prompt: "Apa guna parameter default seperti function kirim($kota = 'Jakarta')?",
          options: [
            "Nilai 'Jakarta' dipakai otomatis jika pemanggil tidak mengisi argumennya",
            "Variabel $kota tidak boleh diubah selamanya",
            "Memaksa fungsi dipanggil dua kali",
          ],
          correctIndex: 0,
          explanation: "Default parameter membuat argumen bersifat opsional saat dipanggil.",
        },
      ],
      masteryChecklist: [
        "Saya mengerti perbedaan mutlak antara echo dan return dalam sebuah fungsi.",
        "Saya tahu bahwa variabel luar tidak otomatis terlihat di dalam fungsi PHP tanpa parameter.",
      ],
    },
    {
      id: "02-05",
      slug: "null-coalescing-dan-membaca-error",
      phaseSlug: "logika-array-dan-fungsi",
      order: 5,
      title: "Null Coalescing (??) & Membaca Error PHP",
      subtitle: "Mengatasi key yang mungkin kosong dengan elegan dan memahami pesan error umum.",
      estimatedMinutes: 9,
      whyItMatters:
        "Programmer yang mahir bukanlah yang tidak pernah error—melainkan yang langsung tahu arti pesan error hanya dalam 5 detik. Operator `??` dan keterampilan membaca error ini akan menyelamatkanmu ratusan jam saat belajar Web & Laravel nanti.",
      analogy: {
        title: "Ban Cadangan (??) & Panel Indikator Mobil",
        body: "Operator `??` berkata: 'Pakai nilai di sebelah kiri kalau ada dan tidak null; kalau kosong/belum diset, langsung pakai cadangan di sebelah kanan tanpa panik error!' Sedangkan pesan error PHP seperti lampu indikator mesin yang justru menunjukkan baris kerusakan dengan akurat.",
      },
      diagram: {
        type: "branch-flow",
        title: "Membaca 4 Pesan Error Paling Umum di PHP",
        caption: "Kenali penyebab tiap jenis error agar bisa langsung memperbaikinya.",
        steps: [
          {
            title: "ParseError / Syntax Error",
            actor: "Salah Penulisan",
            detail: "Biasanya lupa titik koma (;), lupa tanda kutip penutup, atau lupa kurung kurawal (}). Cek 1 baris SEBELUM nomor baris yang ditunjuk!",
            snippet: "Parse error: syntax error, unexpected token...",
          },
          {
            title: "Warning: Undefined variable / array key",
            actor: "Nama Variabel Salah / Kosong",
            detail: "Salah ketik huruf ($nma padahal $nama) atau mengakses key array yang belum ada. Solusinya cek ejaan atau pakai ??.",
            snippet: "$page = $_GET['page'] ?? 1;",
          },
          {
            title: "Error: Call to undefined function",
            actor: "Fungsi Belum Ada",
            detail: "Typo nama fungsi (misal str_lenght padahal strlen) atau lupa memuat file fungsinya.",
            snippet: "Call to undefined function hitungPajak()",
          },
          {
            title: "TypeError / DivisionByZeroError",
            actor: "Tipe Data / Bagi Nol",
            detail: "Mengirim teks ke fungsi yang menuntut angka, atau membagi angka dengan 0.",
            snippet: "$hasil = $penyebut > 0 ? $pembilang / $penyebut : 0;",
          },
        ],
      },
      coreSections: [
        {
          heading: "Kekuatan Operator Null Coalescing (??)",
          paragraphs: [
            "Dulu di PHP kita harus menulis panjang: `$nama = isset($user['panggilan']) ? $user['panggilan'] : 'Tamu';`. Sekarang cukup satu baris singkat dan bebas warning: `$nama = $user['panggilan'] ?? 'Tamu';`.",
          ],
          callout: {
            kind: "laravel-bridge",
            title: "Jembatan ke Laravel",
            text: "Di template Blade Laravel, kamu akan sering melihat `{{ $user->bio ?? 'Belum ada bio' }}` dan saat membaca konfigurasi maupun input form yang opsional.",
          },
        },
      ],
      annotatedExample: {
        title: "Menangani Data Opsional Tanpa Error Undefined Key",
        summary: "Menggunakan operator ?? agar program tetap aman walau ada key yang hilang.",
        code: `<?php
$pengaturan = [
    "tema" => "gelap",
    // key "bahasa" sengaja tidak diisi
];

$tema = $pengaturan["tema"] ?? "terang";
$bahasa = $pengaturan["bahasa"] ?? "Indonesia";
$batas = $pengaturan["limit"] ?? 10;

echo "Tema: {$tema} | Bahasa: {$bahasa} | Limit: {$batas}";`,
        annotations: [
          {
            line: 7,
            label: "Ada Nilai",
            explanation: "$pengaturan['tema'] ada isinya ('gelap'), sehingga 'terang' tidak dipakai.",
          },
          {
            line: 8,
            label: "Fallback Aman",
            explanation: "Key 'bahasa' tidak ada di array, tapi ?? mencegah Warning dan mengisi 'Indonesia'.",
          },
        ],
      },
      sandboxPreset: {
        title: "Latihan Debugging & Null Coalescing",
        description: "Coba akses key yang tidak ada dengan dan tanpa ??, lalu lihat bedanya.",
        starterCode: `<?php
$profil = [
    "nama" => "Bagas",
    "kota" => null
];

$kotaTampil = $profil["kota"] ?? "Belum diisi";
$bioTampil = $profil["bio"] ?? "Penulis baru";

echo "Nama: {$profil['nama']}\\n";
echo "Kota: {$kotaTampil}\\n";
echo "Bio: {$bioTampil}";
?>`,
      },
      challenge: {
        title: "Tantangan: Perbaiki Script yang Memicu Error",
        instruction:
          "Kode di bawah punya dua masalah: lupa titik koma di baris 2 dan mengakses key 'diskon' yang tidak ada di $pesanan. Perbaiki keduanya menggunakan ?? (default diskon = 0) sehingga outputnya: 'Diskon: 0'.",
        starterCode: `<?php
$pesanan = ["produk" => "Tas"]
$diskon = $pesanan["diskon"];
echo "Diskon: {$diskon}";
?>`,
        solutionCode: `<?php
$pesanan = ["produk" => "Tas"];
$diskon = $pesanan["diskon"] ?? 0;
echo "Diskon: {$diskon}";
?>`,
        hints: [
          "Tambahkan tanda ; setelah $pesanan = [\"produk\" => \"Tas\"]",
          "Tambahkan ?? 0 saat mengambil $pesanan[\"diskon\"].",
        ],
        validationMode: "output-exact",
        expectedOutput: "Diskon: 0",
        requiredCodePatterns: [{ pattern: "\\?\\?", label: "Menggunakan operator ??" }],
      },
      quiz: [
        {
          id: "q-02-05-1",
          prompt: "Jika PHP memunculkan 'Parse error: unexpected token echo on line 5', di mana biasanya letak kesalahan yang paling sering terjadi?",
          options: [
            "Di baris 4 (sebelumnya), kemungkinan lupa tanda titik koma ; atau penutup kurung",
            "Hanya di baris 100",
            "Browser pengguna tidak kompatibel",
          ],
          correctIndex: 0,
          explanation:
            "PHP baru sadar ada kesalahan ketika masuk ke baris berikutnya (baris 5), jadi selalu periksa baris 4 tepat di atasnya.",
        },
        {
          id: "q-02-05-2",
          prompt: "Apa hasil dari: $x = null; echo $x ?? 'Cadangan'; ?",
          options: ["Kosong / tidak mencetak apa-apa", "Cadangan", "null"],
          correctIndex: 1,
          explanation: "Jika nilai kiri adalah null atau belum diset, ?? mengembalikan nilai cadangan di kanan.",
        },
        {
          id: "q-02-05-3",
          prompt: "Mana ekspresi yang aman jika key 'page' pada $_GET belum tentu dikirim pengguna?",
          options: [
            "$page = $_GET['page'];",
            "$page = $_GET['page'] ?? 1;",
            "$page = $_GET['page'] === 1;",
          ],
          correctIndex: 1,
          explanation: "$_GET['page'] ?? 1 otomatis memberi nilai 1 jika parameter ?page= tidak ada di URL.",
        },
      ],
      masteryChecklist: [
        "Saya menggunakan ?? untuk nilai default pada array/input opsional.",
        "Saya tahu cara membaca baris penyebab ParseError dan Undefined key tanpa panik.",
      ],
    },
  ],
};
