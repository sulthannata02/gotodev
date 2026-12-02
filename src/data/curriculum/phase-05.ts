import type { Phase } from "@/types/curriculum";

export const phase05: Phase = {
  id: "phase-05",
  slug: "laravel-mastery",
  number: "05",
  title: "Laravel Mastery: Arsitektur hingga CRUD",
  shortTitle: "Laravel Mastery",
  tagline: "Kuasai struktur proyek Laravel, Routing, Controller, Blade, Migration, Eloquent ORM, & Capstone CRUD.",
  description:
    "Semua konsep PHP dari Fase 01-04 bersatu di sini! Pelajari bagaimana Laravel mengotomatisasi Routing, Blade Anti-XSS, Eloquent ORM, Form Validation, dan bangun proyek TaskFlow CRUD lengkap.",
  imagePath: "/images/phase-05-summit.png",
  outcome:
    "Paham penuh cara kerja aplikasi Laravel dari HTTP Request masuk hingga tampil di Blade & tersimpan aman di database.",
  prerequisites: "Sudah menguasai dasar OOP & Mini-MVC di Fase 04.",
  lessons: [
    {
      id: "05-01",
      slug: "struktur-folder-artisan-dan-lifecycle",
      phaseSlug: "laravel-mastery",
      order: 1,
      title: "Struktur Folder Laravel, Artisan & Request Lifecycle",
      subtitle: "Memahami peta seluruh folder proyek Laravel dan perjalanan satu HTTP request dari awal sampai selesai.",
      estimatedMinutes: 10,
      isLaravelMode: true,
      whyItMatters:
        "Ketakutan pertama pemula saat membuat proyek Laravel baru adalah melihat puluhan folder! Padahal untuk mulai membangun aplikasi nyata, 90% waktumu hanya berputar di 4 tempat: `routes/`, `app/`, `resources/views/`, dan `database/`.",
      analogy: {
        title: "Peta Gedung Perkantoran Modern",
        body: "`public/index.php` adalah pintu lobi utama (semua request wajib masuk lewat sini). `.env` adalah buku sandi rahasia (password DB). `routes/web.php` adalah meja resepsionis yang membaca tujuan tamu. `app/` adalah ruang kerja Controller & Model. `resources/views/` adalah ruang pamer tampilan Blade. Dan **Artisan** adalah asisten robot CLI yang membuatkan file kerangka dalam 1 detik!",
      },
      diagram: {
        type: "laravel-lifecycle",
        title: "Perjalanan 1 HTTP Request di Dalam Laravel",
        caption: "Klik tiap langkah untuk melihat file Laravel mana yang bekerja.",
        steps: [
          {
            title: "1. Pintu Masuk Tunggal: public/index.php",
            actor: "Composer Autoload + Bootstrap",
            detail: "Semua URL diarahkan ke file ini. Di sinilah `vendor/autoload.php` (yang kamu pelajari di Fase 04!) dimuat.",
            snippet: "require __DIR__.'/../vendor/autoload.php';",
          },
          {
            title: "2. Middleware & Router (routes/web.php)",
            actor: "Pengecekan Sesi, CSRF & Pencocokan URL",
            detail: "Laravel mengaktifkan sesi otomatis, mengecek keamanan CSRF, lalu mencari rute yang cocok.",
            snippet: "Route::get('/tasks', [TaskController::class, 'index']);",
          },
          {
            title: "3. Controller & Model (app/)",
            actor: "Logika & Eloquent PDO",
            detail: "Controller memanggil Eloquent Model untuk mengambil data aman lewat PDO Prepared Statement.",
            snippet: "$tasks = Task::latest()->get();",
          },
          {
            title: "4. Blade View & Response (resources/views/)",
            actor: "HTML Anti-XSS ke Browser",
            detail: "Blade mengompilasi template .blade.php menjadi HTML bersih, lalu dikirim balik ke browser.",
            snippet: "return view('tasks.index', compact('tasks'));",
          },
        ],
      },
      coreSections: [
        {
          heading: "4 Folder yang Wajib Kamu Hafal Fungsinya",
          paragraphs: [
            "1. `routes/web.php` -> Peta semua alamat URL aplikasi.\n2. `app/Http/Controllers/` & `app/Models/` -> Otak aplikasi dan jembatan tabel database.\n3. `resources/views/` -> File tampilan HTML berbasis `.blade.php`.\n4. `database/migrations/` -> Blueprint versi tabel database + `.env` untuk konfigurasi DB (JANGAN pernah upload `.env` ke GitHub publik!).",
          ],
          callout: {
            kind: "tip",
            title: "Mengenal Artisan CLI",
            text: "Ketik `php artisan serve` untuk menyalakan server lokal, `php artisan make:model Task -mcr` untuk langsung membuat Model + Migration + Resource Controller sekaligus, dan `php artisan route:list` untuk melihat semua rute aktif.",
          },
        },
      ],
      annotatedExample: {
        title: "Simulasi Peta Konfigurasi .env & Artisan di Laravel",
        summary: "Melihat bagaimana pengaturan .env dan struktur folder terhubung.",
        code: `<?php
// Gambaran struktur kunci proyek Laravel:
$petaFolder = [
    "routes/web.php" => "Daftar URL & Controller tujuan",
    "app/Models" => "Class representasi tabel database (Eloquent)",
    "app/Http/Controllers" => "Koordinator request -> model -> view",
    "resources/views" => "Template tampilan Blade (.blade.php)",
    "database/migrations" => "Kode PHP pembuat/pengubah kolom tabel",
    ".env" => "Kunci rahasia & kredensial DB lokal"
];

foreach ($petaFolder as $lokasi => $fungsi) {
    echo "{$lokasi} => {$fungsi}\\n";
}`,
        annotations: [
          {
            line: 4,
            label: "routes/web.php",
            explanation: "Selalu cek file ini pertama kali saat ingin tahu URL apa saja yang tersedia di aplikasi Laravel.",
          },
          {
            line: 9,
            label: "File .env Rahasia",
            explanation: "Berisi APP_KEY dan DB_PASSWORD; otomatis diabaikan oleh .gitignore agar rahasia tidak bocor.",
          },
        ],
      },
      sandboxPreset: {
        title: "Eksplorasi Peta Request Lifecycle",
        description: "Lihat output urutan eksekusi 4 komponen inti Laravel.",
        starterCode: `<?php
$langkah = [
    "1. public/index.php memuat Composer autoloader",
    "2. routes/web.php mencocokkan GET /tasks",
    "3. TaskController memanggil Task::all() via PDO",
    "4. Blade merender resources/views/tasks/index.blade.php"
];

foreach ($langkah as $tahap) {
    echo $tahap . "\\n";
}
?>`,
      },
      challenge: {
        title: "Tantangan: Cocokkan File & Tugas di Laravel",
        instruction:
          "Lengkapi associative array `$laravelMap` dengan key `'routes/web.php' => 'Router'`, `'app/Models' => 'Eloquent'`, dan `'resources/views' => 'Blade'`, lalu cetak nilai untuk `'resources/views'` ('View Engine: Blade').",
        starterCode: `<?php
$laravelMap = [
    "routes/web.php" => "Router",
    // Tambahkan key app/Models dan resources/views
];

echo "View Engine: " . ($laravelMap["resources/views"] ?? "");
?>`,
        solutionCode: `<?php
$laravelMap = [
    "routes/web.php" => "Router",
    "app/Models" => "Eloquent",
    "resources/views" => "Blade",
];

echo "View Engine: " . ($laravelMap["resources/views"] ?? "");
?>`,
        hints: [
          "Tambahkan 'resources/views' => 'Blade' ke dalam array $laravelMap.",
        ],
        validationMode: "output-exact",
        expectedOutput: "View Engine: Blade",
        requiredCodePatterns: [{ pattern: "resources/views", label: "Memetakan folder resources/views" }],
      },
      quiz: [
        {
          id: "q-05-01-1",
          prompt: "Di folder manakah seluruh template tampilan HTML (.blade.php) disimpan dalam proyek Laravel?",
          options: ["app/Views/", "resources/views/", "public/html/"],
          correctIndex: 1,
          explanation: "Semua template Blade secara standar berada di resources/views/.",
        },
        {
          id: "q-05-01-2",
          prompt: "Mengapa file .env tidak boleh di-push ke repository GitHub publik?",
          options: [
            "Karena berisi kredensial sensitif seperti DB_PASSWORD dan APP_KEY",
            "Karena ukuran filenya 500 MB",
            "Karena hanya berisi CSS",
          ],
          correctIndex: 0,
          explanation: ".env menyimpan konfigurasi lingkungan dan rahasia server (database password, API key).",
        },
        {
          id: "q-05-01-3",
          prompt: "Perintah Artisan apa yang paling cepat membuat Model, Migration, sekaligus Resource Controller?",
          options: [
            "php artisan start",
            "php artisan make:model Task -mcr",
            "php artisan delete:all",
          ],
          correctIndex: 1,
          explanation: "Flag -m (migration), -c (controller), -r (resource) menghemat banyak pengetikan manual.",
        },
      ],
      masteryChecklist: [
        "Saya hafal fungsi 4 folder utama Laravel (routes, app, resources/views, database).",
        "Saya paham urutan Request Lifecycle dari public/index.php hingga Blade Response.",
      ],
    },
    {
      id: "05-02",
      slug: "routing-dan-controller-laravel",
      phaseSlug: "laravel-mastery",
      order: 2,
      title: "Routing & Resource Controller di Laravel",
      subtitle: "Menghubungkan URL GET/POST/PUT/DELETE dan parameter dinamis {id} ke method Controller.",
      estimatedMinutes: 10,
      isLaravelMode: true,
      whyItMatters:
        "Jika di PHP native kamu harus membuat banyak file terpisah (`tambah.php`, `edit.php`, `hapus.php`) atau menulis `switch($_SERVER['REQUEST_URI'])` manual, di Laravel cukup satu file `routes/web.php` yang bersih dan deklaratif.",
      analogy: {
        title: "Papan Switchboard Rute + 7 Aksi Standar Resource Controller",
        body: "Bayangkan `routes/web.php` sebagai operator switchboard: `Route::get('/tasks', [TaskController::class, 'index'])` menyambungkan kabel alamat `/tasks` langsung ke meja kerja method `index()` di `TaskController`!",
      },
      diagram: {
        type: "laravel-lifecycle",
        title: "7 Method Standar Resource Controller Laravel",
        caption: "Konvensi rapi yang dipakai hampir semua aplikasi Laravel di dunia.",
        steps: [
          {
            title: "GET /tasks -> index()",
            actor: "Tampilkan Daftar",
            detail: "Mengambil semua baris data dan menampilkannya ke view daftar.",
            snippet: "Route::get('/tasks', [TaskController::class, 'index']);",
          },
          {
            title: "GET /tasks/create & POST /tasks -> create() / store()",
            actor: "Form Tambah & Simpan Baru",
            detail: "create() menampilkan form kosong; store() memvalidasi input dan menyimpan ke DB.",
            snippet: "Route::post('/tasks', [TaskController::class, 'store']);",
          },
          {
            title: "PATCH/PUT /tasks/{task} -> update() & DELETE -> destroy()",
            actor: "Ubah & Hapus Data Tertentu",
            detail: "Parameter {task} di URL otomatis mencari baris Task dengan ID tersebut (Route Model Binding!).",
            snippet: "Route::delete('/tasks/{task}', [TaskController::class, 'destroy']);",
          },
        ],
      },
      coreSections: [
        {
          heading: "Route Model Binding: Keajaiban Laravel yang Masuk Akal",
          paragraphs: [
            "Saat URL-nya `/tasks/{task}` dan parameter di Controller kamu tulis `public function show(Task $task)`, Laravel otomatis menjalankan `Task::findOrFail($id)` di balik layar! Jika ID tidak ditemukan, Laravel otomatis mengembalikan halaman `404 Not Found` tanpa kamu menulis `if (!$task) abort(404);`.",
          ],
          callout: {
            kind: "laravel-bridge",
            title: "Dari PHP Native ke Laravel",
            text: "Ingat saat di Fase 03 kamu harus mengambil `$_GET['id']`, cek `isset()`, lalu bikin query `WHERE id = :id` dan cek manual kalau datanya kosong? Route Model Binding meringkas semua itu menjadi cukup `show(Task $task)`!",
          },
        },
      ],
      annotatedExample: {
        title: "Isi routes/web.php dan TaskController.php Nyata",
        summary: "Perhatikan bagaimana nama method, HTTP verb, dan Route::resource bekerja.",
        code: `<?php
// === routes/web.php ===
// Route::get('/tasks', [TaskController::class, 'index'])->name('tasks.index');
// Route::post('/tasks', [TaskController::class, 'store'])->name('tasks.store');
// Atau ringkas semua 7 rute CRUD sekaligus:
// Route::resource('tasks', TaskController::class);

// Simulasi cara Router Laravel mencocokkan route:
function dispatchLaravelRoute(string $method, string $path): string {
    $routes = [
        "GET /tasks" => "TaskController@index -> view('tasks.index')",
        "POST /tasks" => "TaskController@store -> validasi & simpan DB",
        "GET /tasks/create" => "TaskController@create -> form tambah tugas",
    ];
    return $routes["{$method} {$path}"] ?? "404 Not Found";
}

echo dispatchLaravelRoute("GET", "/tasks") . "\\n";
echo dispatchLaravelRoute("POST", "/tasks");`,
        annotations: [
          {
            line: 3,
            label: "Named Route (->name)",
            explanation: "Memberi nama alias 'tasks.index' agar di Blade cukup panggil route('tasks.index') meskipun URL berubah nanti.",
          },
          {
            line: 6,
            label: "Route::resource",
            explanation: "Satu baris sakti yang otomatis mendaftarkan seluruh 7 rute CRUD standar (index, create, store, show, edit, update, destroy).",
          },
        ],
      },
      sandboxPreset: {
        title: "Simulasi Pencocokan Route Laravel",
        description: "Tambahkan rute baru seperti 'DELETE /tasks/1' di simulasi router ini!",
        starterCode: `<?php
$routeTable = [
    "GET /" => "HomeController@index",
    "GET /tasks" => "TaskController@index",
    "POST /tasks" => "TaskController@store",
    "DELETE /tasks/{id}" => "TaskController@destroy",
];

$reqMethod = "GET";
$reqPath = "/tasks";

echo "Matched: " . ($routeTable["{$reqMethod} {$reqPath}"] ?? "404");
?>`,
      },
      challenge: {
        title: "Tantangan: Daftarkan Route PUT /tasks/{id} ke TaskController@update",
        instruction:
          "Tambahkan entri `'PUT /tasks/{id}' => 'TaskController@update'` ke dalam `$routes`, lalu jalankan pencocokan untuk `'PUT /tasks/{id}'` agar mencetak: 'Menjalankan: TaskController@update'.",
        starterCode: `<?php
$routes = [
    "GET /tasks" => "TaskController@index",
    "POST /tasks" => "TaskController@store",
    // Tambahkan "PUT /tasks/{id}" => "TaskController@update"
];

$hasil = $routes["PUT /tasks/{id}"] ?? "404";
echo "Menjalankan: {$hasil}";
?>`,
        solutionCode: `<?php
$routes = [
    "GET /tasks" => "TaskController@index",
    "POST /tasks" => "TaskController@store",
    "PUT /tasks/{id}" => "TaskController@update",
];

$hasil = $routes["PUT /tasks/{id}"] ?? "404";
echo "Menjalankan: {$hasil}";
?>`,
        hints: [
          "Tambahkan baris \"PUT /tasks/{id}\" => \"TaskController@update\", di dalam array $routes.",
        ],
        validationMode: "output-exact",
        expectedOutput: "Menjalankan: TaskController@update",
        requiredCodePatterns: [{ pattern: "TaskController@update", label: "Mendaftarkan TaskController@update" }],
      },
      quiz: [
        {
          id: "q-05-02-1",
          prompt: "Menurut konvensi Resource Controller Laravel, method apa yang bertugas memproses penyimpanan data form POST baru ke database?",
          options: ["index()", "create()", "store()"],
          correctIndex: 2,
          explanation: "create() menampilkan form HTML-nya; store() menerima request POST dan menyimpan data baru.",
        },
        {
          id: "q-05-02-2",
          prompt: "Apa keuntungan memberi ->name('tasks.index') pada sebuah route?",
          options: [
            "Di Blade dan redirect kita bisa merujuk nama rutenya (`route('tasks.index')`) sehingga aman bila URL diubah",
            "Membuat halaman otomatis punya warna merah",
            "Menghapus kebutuhan Controller",
          ],
          correctIndex: 0,
          explanation: "Named route membuat tautan di seluruh aplikasi tidak patah saat path URL diubah di routes/web.php.",
        },
        {
          id: "q-05-02-3",
          prompt: "Apa yang dilakukan Route Model Binding ketika kita menulis `public function show(Task $task)` pada rute `/tasks/{task}`?",
          options: [
            "Laravel otomatis mencari data Task berdasar ID di URL dan mengembalikan 404 jika tidak ada",
            "Laravel membuat tabel baru bernama Task",
            "Laravel mengirim email ke admin",
          ],
          correctIndex: 0,
          explanation: "Route Model Binding menghilangkan boilerplate Task::findOrFail($id) yang berulang-ulang.",
        },
      ],
      masteryChecklist: [
        "Saya tahu fungsi 7 method Resource Controller (index, create, store, show, edit, update, destroy).",
        "Saya paham cara kerja Named Route dan Route Model Binding.",
      ],
      laravelBridge: {
        topic: "Routing & Parameter Dinamis",
        phpNativeNote: "Di PHP native kamu mem-parsing $_SERVER['REQUEST_URI'] dan query $_GET['id'] sendiri.",
        phpNativeCode: `if ($_SERVER['REQUEST_URI'] === '/task' && isset($_GET['id'])) {
    $task = $model->findOrFail($_GET['id']);
}`,
        laravelNote: "Di Laravel, Route Model Binding langsung menyuntikkan objek $task matang ke Controller.",
        laravelCode: `Route::get('/tasks/{task}', [TaskController::class, 'show']);`,
        whyLaravelBetter: "URL lebih bersih (/tasks/5 bukan ?id=5), otomatis validasi 404, dan method Controller jadi ultra-bersih.",
      },
    },
    {
      id: "05-03",
      slug: "blade-templating-engine",
      phaseSlug: "laravel-mastery",
      order: 3,
      title: "Blade Templating Engine ({{ }}, @if, @foreach)",
      subtitle: "Menulis tampilan HTML bersih tanpa tag <?php ?> berulang dan otomatis anti-XSS.",
      estimatedMinutes: 9,
      isLaravelMode: true,
      whyItMatters:
        "Menulis `<?php foreach ($items as $item): ?> ... <?php endforeach; ?>` dan `<?= htmlspecialchars($item) ?>` berkali-kali di HTML membuat kode berantakan dan rawan lupa mengamankan XSS. **Blade** membuat file tampilan sangat elegan, terstruktur, dan bisa mewarisi layout (`@extends` / `<x-layout>`).",
      analogy: {
        title: "Cetakan Layout Utama + Slot Konten",
        body: "Kamu cukup menulis header navbar dan footer **satu kali** di file induk `layouts/app.blade.php`. Halaman lain cukup mewarisinya (`@extends('layouts.app')`) dan mengisi bagian `@section('content')` saja—persis konsep OOP Inheritance yang dibawa ke HTML!",
      },
      diagram: {
        type: "laravel-lifecycle",
        title: "Terjemahan Sintaks Blade ke PHP Murni",
        caption: "Blade sebenarnya dikompilasi menjadi PHP biasa dan di-cache agar super cepat.",
        steps: [
          {
            title: "{{ $judul }} -> Anti-XSS Otomatis",
            actor: "Diterjemahkan ke htmlspecialchars()",
            detail: "Setiap kali memakai kurung kurawal ganda, Blade otomatis membungkusnya dengan e() / htmlspecialchars().",
            snippet: "<h1>{{ $task->title }}</h1>",
          },
          {
            title: "@if / @forelse / @foreach",
            actor: "Direktif Bersih Tanpa <?php ?>",
            detail: "@forelse sangat spesial: otomatis menangani kondisi jika array kosong lewat @empty!",
            snippet: "@forelse($tasks as $t) ... @empty <p>Kosong</p> @endforelse",
          },
          {
            title: "@csrf di Setiap Form POST/PUT/DELETE",
            actor: "Perisai Anti Pembajakan Form",
            detail: "Menghasilkan input token tersembunyi wajib agar form ditolak jika dikirim oleh situs luar berbahaya.",
            snippet: '<form method="POST">@csrf ...</form>',
          },
        ],
      },
      coreSections: [
        {
          heading: "Jangan Lupa @csrf dan @method('PUT'/'DELETE')",
          paragraphs: [
            "Browser HTML standar pada tag `<form>` hanya mendukung `GET` dan `POST`. Saat kamu ingin mengirim `PUT`, `PATCH`, atau `DELETE` ke Resource Controller Laravel, tambahkan direktif `@method('DELETE')` dan `@csrf` di dalam `<form method=\"POST\">`!",
          ],
          callout: {
            kind: "pitfall",
            title: "Error 419 Page Expired di Laravel",
            text: "Jika nanti saat submit form Laravel kamu mendapat error `419 Page Expired`, 99% penyebabnya adalah kamu lupa menulis `@csrf` di dalam tag `<form method=\"POST\">`!",
          },
        },
      ],
      annotatedExample: {
        title: "Memahami Kompilasi Blade ke PHP",
        summary: "Lihat bagaimana Blade mengubah direktif elegan menjadi kode PHP standar yang cepat.",
        code: `<?php
// Contoh bagaimana Blade bekerja di balik layar untuk {{ $judul }}:
$judulDariUser = "<script>alert(1)</script> Belajar Blade";

// Ini yang otomatis dilakukan oleh {{ $judulDariUser }} di Blade:
$hasilBlade = htmlspecialchars($judulDariUser, ENT_QUOTES, 'UTF-8');

echo "Output aman di browser:\\n" . $hasilBlade;`,
        annotations: [
          {
            line: 6,
            label: "Mekanisme {{ }}",
            explanation: "Blade tidak pernah mencetak input mentah dengan {{ }}; semuanya disterilkan otomatis dengan htmlspecialchars.",
          },
        ],
      },
      sandboxPreset: {
        title: "Simulasi Blade Escaping & @foreach",
        description: "Coba ubah nilai $tasks atau lihat bagaimana tag HTML berbahaya dinetralkan.",
        starterCode: `<?php
$tasks = [
    ["title" => "Setup Blade Layout", "done" => true],
    ["title" => "<b>Coba XSS</b>", "done" => false],
];

echo "<ul>\\n";
foreach ($tasks as $t) {
    $badge = $t["done"] ? "[SELESAI]" : "[AKTIF]";
    // Di Blade cukup ditulis: <li>{{ $badge }} {{ $t['title'] }}</li>
    $aman = htmlspecialchars($t["title"]);
    echo "  <li>{$badge} {$aman}</li>\\n";
}
echo "</ul>";
?>`,
      },
      challenge: {
        title: "Tantangan: Render List Aman Ala Blade {{ }}",
        instruction:
          "Ubah perulangan di bawah agar judul setiap item di-escape dengan `htmlspecialchars()` sebelum dicetak, meniru cara kerja `{{ $item }}` pada Blade sehingga tag `<i>` berubah menjadi `&lt;i&gt;`.",
        starterCode: `<?php
$items = ["Belajar Blade", "<i>Tes XSS</i>"];
foreach ($items as $item) {
    // Amankan $item sebelum di-echo seperti {{ $item }} di Blade
    echo "- " . $item . "\\n";
}
?>`,
        solutionCode: `<?php
$items = ["Belajar Blade", "<i>Tes XSS</i>"];
foreach ($items as $item) {
    echo "- " . htmlspecialchars($item) . "\\n";
}
?>`,
        hints: [
          "Bungkus $item dengan htmlspecialchars($item) pada baris echo.",
        ],
        validationMode: "output-contains",
        expectedOutput: "&lt;i&gt;Tes XSS&lt;/i&gt;",
        requiredOutputs: ["- Belajar Blade", "&lt;i&gt;Tes XSS&lt;/i&gt;"],
        requiredCodePatterns: [{ pattern: "htmlspecialchars", label: "Menerapkan escaping ala Blade {{ }}" }],
      },
      quiz: [
        {
          id: "q-05-03-1",
          prompt: "Jika form POST Laravel memunculkan error '419 Page Expired', apa yang hampir pasti terlupa di dalam tag <form> Blade?",
          options: ["@foreach", "@csrf", "@extends"],
          correctIndex: 1,
          explanation: "Middleware CSRF Laravel menolak setiap request POST/PUT/DELETE yang tidak menyertakan token @csrf.",
        },
        {
          id: "q-05-03-2",
          prompt: "Bagaimana cara mengirim request DELETE dari form HTML standar di Blade?",
          options: [
            "<form method='DELETE'> langsung",
            "<form method='POST'> lalu di dalamnya tulis @csrf dan @method('DELETE')",
            "Tidak bisa dilakukan di form HTML",
          ],
          correctIndex: 1,
          explanation: "HTML form hanya mengenal GET/POST; Laravel memakai @method('DELETE') untuk spoofing HTTP method.",
        },
        {
          id: "q-05-03-3",
          prompt: "Apa kelebihan direktif @forelse dibanding @foreach di Blade?",
          options: [
            "@forelse punya blok @empty untuk menampilkan pesan saat datanya kosong tanpa perlu menulis @if(count($data) === 0)",
            "@forelse lebih cepat 100x",
            "@forelse bisa berjalan di browser tanpa PHP",
          ],
          correctIndex: 0,
          explanation: "@forelse + @empty membuat penanganan kondisi tabel/daftar kosong sangat ringkas.",
        },
      ],
      masteryChecklist: [
        "Saya paham kenapa {{ $var }} di Blade otomatis mencegah XSS.",
        "Saya ingat selalu memasang @csrf (dan @method jika PUT/DELETE) di setiap form Blade.",
      ],
      laravelBridge: {
        topic: "Template HTML & Perlindungan XSS",
        phpNativeNote: "Di PHP native kamu harus rajin menulis <?= htmlspecialchars($task['title']) ?> di setiap baris.",
        phpNativeCode: `<?php foreach ($tasks as $task): ?>
  <li><?= htmlspecialchars($task['title']) ?></li>
<?php endforeach; ?>`,
        laravelNote: "Di Blade, sintaks jauh lebih bersih dan escape XSS berjalan otomatis.",
        laravelCode: `@forelse($tasks as $task)
  <li>{{ $task->title }}</li>
@empty
  <li>Belum ada tugas</li>
@endforelse`,
        whyLaravelBetter: "Lebih ringkas dibaca, bebas lupa escaping XSS, dan punya @empty serta pewarisan layout.",
      },
    },
    {
      id: "05-04",
      slug: "migration-dan-eloquent-orm",
      phaseSlug: "laravel-mastery",
      order: 4,
      title: "Database Migration & Eloquent ORM",
      subtitle: "Mengelola skema tabel dengan kode PHP dan berinteraksi dengan database seperti objek biasa.",
      estimatedMinutes: 12,
      isLaravelMode: true,
      whyItMatters:
        "Migration membuat perubahan struktur tabel database tercatat rapi di Git seperti kode program (tidak perlu ekspor-impor `.sql` manual ke teman tim!). Sedangkan **Eloquent ORM** menjadikan setiap baris tabel sebagai Object OOP yang bisa dibaca, dibuat, dan diubah lewat method PHP yang ekspresif.",
      analogy: {
        title: "Skema Arsitek (Migration) + Asisten Database Pribadi (Eloquent)",
        body: "**Migration** adalah cetak biru versi bangunan: 'Versi 1 buat tabel tasks, Versi 2 tambah kolom priority'. Cukup ketik `php artisan migrate`, tabel langsung tercipta. **Eloquent Model (`Task`)** adalah asisten pribadi yang menerjemahkan perintah PHP elegan (`Task::where('done', false)->get()`) menjadi query PDO Prepared Statement aman di balik layar!",
      },
      diagram: {
        type: "eloquent-bridge",
        title: "Terjemahan Eloquent ORM ke SQL Prepared Statement",
        caption: "Setiap pemanggilan Eloquent tetap menghasilkan SQL yang aman.",
        steps: [
          {
            title: "1. Buat Struktur Tabel via Migration",
            actor: "database/migrations/..._create_tasks_table.php",
            detail: "Mendefinisikan id, kolom string, boolean, timestamps (created_at & updated_at otomatis!).",
            snippet: "$table->id();\n$table->string('title');\n$table->boolean('done')->default(false);",
          },
          {
            title: "2. Lindungi Kolom dengan $fillable",
            actor: "app/Models/Task.php",
            detail: "Mencegah Mass Assignment Attack: hanya kolom di $fillable yang boleh diisi massal lewat Task::create().",
            snippet: "protected $fillable = ['title', 'done', 'priority'];",
          },
          {
            title: "3. Operasi CRUD Super Ekspresif",
            actor: "Eloquent -> PDO SQL",
            detail: "Tidak perlu menulis INSERT/SELECT berulang, tetapi relasi seperti $user->tasks tetap terstruktur.",
            snippet: "Task::where('done', false)->latest()->get();",
          },
        ],
      },
      coreSections: [
        {
          heading: "5 Perintah Eloquent yang Dipakai Setiap Hari",
          paragraphs: [
            "1. `Task::all()` atau `Task::latest()->get()` -> Ambil semua baris (SELECT).\n2. `Task::findOrFail($id)` -> Cari 1 baris berdasar ID atau tampilkan 404.\n3. `Task::where('done', false)->get()` -> Filter baris dengan kondisi.\n4. `Task::create(['title' => '...'])` -> Simpan baris baru (INSERT, butuh `$fillable`).\n5. `$task->update(['done' => true])` & `$task->delete()` -> Ubah atau hapus baris.",
          ],
          callout: {
            kind: "pitfall",
            title: "Error MassAssignmentException",
            text: "Saat pertama kali memanggil `Task::create($request->validated())`, jika kamu lupa mengisi `protected $fillable = [...]` di dalam `class Task extends Model`, Laravel akan sengaja melempar `MassAssignmentException` untuk melindungi kolom sensitif seperti `is_admin`!",
          },
        },
      ],
      annotatedExample: {
        title: "Simulasi Kerja Eloquent ORM di Balik Layar",
        summary: "Melihat bagaimana Eloquent menerjemahkan method chaining menjadi query PDO + data objek.",
        code: `<?php
// Simulasi sederhana bagaimana Eloquent Query Builder merakit SQL aman:
class MiniEloquent {
    private string $table = "tasks";
    private array $wheres = [];
    private array $bindings = [];

    public function where(string $col, mixed $val): self {
        $this->wheres[] = "{$col} = :{$col}";
        $this->bindings[$col] = $val;
        return $this;
    }

    public function toSql(): string {
        $sql = "SELECT * FROM {$this->table}";
        if (count($this->wheres) > 0) {
            $sql .= " WHERE " . implode(" AND ", $this->wheres);
        }
        return $sql;
    }
}

$query = (new MiniEloquent())->where("done", 0)->where("priority", "tinggi");
echo "SQL yang dirakit Eloquent:\\n" . $query->toSql();`,
        annotations: [
          {
            line: 8,
            label: "Method Chaining (return $this)",
            explanation: "Mengembalikan objek $this agar pemanggilan ->where(...)->where(...) bisa dirangkai berurutan!",
          },
          {
            line: 9,
            label: "Otomatis Placeholder Aman",
            explanation: "Setiap nilai dikirim ke $bindings terpisah sehingga tetap memakai Prepared Statement.",
          },
        ],
      },
      sandboxPreset: {
        title: "Eksperimen Mini-Eloquent Builder",
        description: "Rangkai kondisi where() berbeda dan lihat SQL Prepared Statement yang dihasilkan.",
        starterCode: `<?php
class TaskBuilder {
    private array $conditions = [];

    public function where(string $kolom, string $nilai): self {
        $this->conditions[] = "{$kolom} = '{$nilai}'";
        return $this;
    }

    public function previewSql(): string {
        $where = count($this->conditions) ? " WHERE " . implode(" AND ", $this->conditions) : "";
        return "SELECT * FROM tasks" . $where;
    }
}

$sql = (new TaskBuilder())
    ->where("done", "0")
    ->where("kategori", "Laravel")
    ->previewSql();

echo $sql;
?>`,
      },
      challenge: {
        title: "Tantangan: Lengkapi Proteksi $fillable & Simulasi Query",
        instruction:
          "Tambahkan `'priority'` ke dalam array `$fillable` pada class `TaskModel` di bawah, dan cetak daftar kolom yang diizinkan menggunakan `implode(', ', $model->getFillable())` sehingga outputnya: 'Fillable: title, done, priority'.",
        starterCode: `<?php
class TaskModel {
    protected array $fillable = ["title", "done"];

    public function getFillable(): array {
        return $this->fillable;
    }
}

$model = new TaskModel();
echo "Fillable: " . implode(", ", $model->getFillable());
?>`,
        solutionCode: `<?php
class TaskModel {
    protected array $fillable = ["title", "done", "priority"];

    public function getFillable(): array {
        return $this->fillable;
    }
}

$model = new TaskModel();
echo "Fillable: " . implode(", ", $model->getFillable());
?>`,
        hints: [
          "Tambahkan \"priority\" ke dalam array protected array $fillable = [\"title\", \"done\", \"priority\"];",
        ],
        validationMode: "output-exact",
        expectedOutput: "Fillable: title, done, priority",
        requiredCodePatterns: [{ pattern: "\\$fillable", label: "Mengonfigurasi properti $fillable" }],
      },
      quiz: [
        {
          id: "q-05-04-1",
          prompt: "Apa fungsi utama Database Migration di Laravel?",
          options: [
            "Mengelola pembuatan dan perubahan struktur tabel database melalui kode PHP yang tercatat rapi",
            "Menghapus CSS secara otomatis",
            "Menggantikan browser",
          ],
          correctIndex: 0,
          explanation: "Migration bertindak sebagai version control untuk skema database seluruh anggota tim.",
        },
        {
          id: "q-05-04-2",
          prompt: "Mengapa Laravel mewajibkan kita mendefinisikan `protected $fillable = [...]` di Model sebelum memakai `Task::create($data)`?",
          options: [
            "Untuk mencegah Mass Assignment (pengguna nakal menyisipkan kolom terlarang seperti `is_admin => 1` lewat form)",
            "Agar tabel database menjadi lebih kecil",
            "Karena PDO melarang INSERT lebih dari 1 kolom",
          ],
          correctIndex: 0,
          explanation: "$fillable bertindak sebagai whitelist kolom mana saja yang aman diisi secara massal dari input request.",
        },
        {
          id: "q-05-04-3",
          prompt: "Apa perbedaan Task::find(99) vs Task::findOrFail(99) jika ID 99 tidak ada di database?",
          options: [
            "find() mengembalikan null; findOrFail() langsung menghentikan proses dengan halaman 404 Not Found",
            "findOrFail() otomatis membuat data baru ID 99",
            "Keduanya menghasilkan error fatal 500",
          ],
          correctIndex: 0,
          explanation: "findOrFail() menghemat pengecekan `if (!$task) abort(404);` secara manual.",
        },
      ],
      masteryChecklist: [
        "Saya paham cara Migration mendefinisikan skema tabel dalam PHP.",
        "Saya mengerti fungsi $fillable dan operasi dasar Eloquent (all, findOrFail, where, create, update, delete).",
      ],
    },
    {
      id: "05-05",
      slug: "validation-csrf-flash-middleware",
      phaseSlug: "laravel-mastery",
      order: 5,
      title: "Form Validation, Middleware & Flash Session",
      subtitle: "Menjaga gerbang Controller dengan $request->validate(), Middleware Auth, dan flash pesan sukses.",
      estimatedMinutes: 10,
      isLaravelMode: true,
      whyItMatters:
        "Di Fase 03 kita melihat betapa panjangnya menulis validasi `strlen()`, menyimpan pesan ke `$_SESSION`, melakukan `redirect`, dan `unset()` secara manual. Laravel meringkas seluruh pola keamanan dan kenyamanan UX ini menjadi baris-baris yang sangat bersih.",
      analogy: {
        title: "Pos Pemeriksaan Berlapis (Middleware -> Validation -> Controller)",
        body: "**Middleware** adalah satpam di depan gerbang (misal `auth`: belum login? langsung belok ke `/login`, jangan izinkan menyentuh Controller!). Setelah lolos satpam, **`$request->validate()`** memeriksa kelengkapan berkas formulir (judul wajib diisi? minimal 3 huruf?). Jika gagal, Laravel otomatis memulangkan form beserta pesan error yang siap tampil di Blade!",
      },
      diagram: {
        type: "laravel-lifecycle",
        title: "Gerbang Keamanan Sebelum Menyentuh Database",
        caption: "Urutan eksekusi Middleware -> Form Request Validation -> Controller -> Flash Redirect.",
        steps: [
          {
            title: "1. Middleware (@csrf & auth)",
            actor: "Penjaga Rute",
            detail: "Memeriksa apakah request sah dan pengguna berhak mengakses halaman tersebut.",
            snippet: "Route::middleware('auth')->group(function () { ... });",
          },
          {
            title: "2. $request->validate([...])",
            actor: "Validasi Otomatis Controller",
            detail: "Jika gagal, langsung redirect back() dengan $errors dan old('title') agar user tidak mengetik ulang!",
            snippet: "$validated = $request->validate([\n  'title' => 'required|min:3|max:120'\n]);",
          },
          {
            title: "3. Simpan & Redirect dengan Flash Session",
            actor: "UX Bersih Tanpa Double-Submit",
            detail: "Mengalihkan (302 Redirect) kembali ke /tasks dengan notifikasi sukses sekali tampil.",
            snippet: "return redirect()->route('tasks.index')->with('success', 'Tugas dibuat!');",
          },
        ],
      },
      coreSections: [
        {
          heading: "Kenapa Selalu Pakai $validated, Bukan $request->all()?",
          paragraphs: [
            "Menulis `Task::create($request->validate([...]))` memastikan **hanya field yang sudah lolos aturan validasi** yang masuk ke database. Field liar tambahan yang dikirim hacker lewat DevTools otomatis dibuang!",
          ],
          callout: {
            kind: "tip",
            title: "Ingat Pola PRG (Post-Redirect-Get)",
            text: "Setelah request `POST` berhasil menyimpan data, **jangan** langsung me-return view HTML! Selalu `return redirect(...)` agar saat pengguna menekan tombol Refresh (F5) di browser, data form tidak terkirim dua kali.",
          },
        },
      ],
      annotatedExample: {
        title: "Simulasi Validator Input Ala Laravel $request->validate()",
        summary: "Melihat bagaimana aturan 'required|min:3' dijalankan sebelum data lolos ke Model.",
        code: `<?php
function validateRequest(array $input): array {
    $errors = [];
    $title = trim($input["title"] ?? "");

    if ($title === "") {
        $errors["title"] = "Judul wajib diisi (required).";
    } elseif (strlen($title) < 3) {
        $errors["title"] = "Judul minimal 3 karakter (min:3).";
    }

    return [
        "ok" => count($errors) === 0,
        "errors" => $errors,
        "validated" => ["title" => $title],
    ];
}

$cek1 = validateRequest(["title" => "AB"]);
print_r($cek1["errors"]);

$cek2 = validateRequest(["title" => "Belajar Middleware Laravel"]);
echo "Lolos validasi: " . ($cek2["ok"] ? "YA" : "TIDAK");`,
        annotations: [
          {
            line: 6,
            label: "Aturan required",
            explanation: "Mencegah nilai kosong atau spasi saja lolos ke database.",
          },
          {
            line: 14,
            label: "Hanya Kembalikan Data Tervalidasi",
            explanation: "Jika ada field asing lain di $input, tidak ikut masuk ke 'validated'.",
          },
        ],
      },
      sandboxPreset: {
        title: "Simulasi Validasi & Middleware Gate",
        description: "Ubah $isLogin atau $inputTitle untuk menguji lapisan pertahanan Laravel.",
        starterCode: `<?php
$isLogin = true;
$inputTitle = "Selesaikan Modul 05";

if (!$isLogin) {
    echo "Middleware auth: Ditolak -> Redirect ke /login";
} elseif (strlen(trim($inputTitle)) < 3) {
    echo "Validation Error: Judul minimal 3 karakter";
} else {
    echo "Lolos Middleware & Validasi! Simpan '{$inputTitle}' -> Flash('Tugas ditambahkan')";
}
?>`,
      },
      challenge: {
        title: "Tantangan: Lengkapi Simulasi Validasi Email & Judul",
        instruction:
          "Tambahkan validasi jika `$email` tidak mengandung `'@'` (pakai `str_contains($email, '@')`), tambahkan pesan error ke `$errors[]`. Jalankan untuk `$email = 'salah_email'` sehingga outputnya mencetak 'Validasi gagal: 1 error'.",
        starterCode: `<?php
$title = "Belajar Laravel";
$email = "salah_email";
$errors = [];

if (strlen(trim($title)) < 3) {
    $errors[] = "Judul minimal 3 huruf.";
}
// Tambahkan cek !str_contains($email, "@") di sini

echo "Validasi gagal: " . count($errors) . " error";
?>`,
        solutionCode: `<?php
$title = "Belajar Laravel";
$email = "salah_email";
$errors = [];

if (strlen(trim($title)) < 3) {
    $errors[] = "Judul minimal 3 huruf.";
}
if (!str_contains($email, "@")) {
    $errors[] = "Format email tidak valid.";
}

echo "Validasi gagal: " . count($errors) . " error";
?>`,
        hints: [
          "Tulis: if (!str_contains($email, \"@\")) { $errors[] = \"Email tidak valid\"; }",
        ],
        validationMode: "output-exact",
        expectedOutput: "Validasi gagal: 1 error",
        requiredCodePatterns: [{ pattern: "str_contains", label: "Mengecek karakter @ dengan str_contains" }],
      },
      quiz: [
        {
          id: "q-05-05-1",
          prompt: "Mengapa sebaiknya menyimpan hasil `$validated = $request->validate([...]);` ke `Task::create($validated)` daripada `Task::create($request->all())`?",
          options: [
            "Karena $validated hanya berisi field yang sudah didefinisikan dan lolos aturan validasi, membuang input liar tambahan",
            "Karena $request->all() tidak berfungsi di hari kerja",
            "Agar font di Blade lebih besar",
          ],
          correctIndex: 0,
          explanation: "Menggunakan $validated mencegah field tak terduga masuk ke operasi database.",
        },
        {
          id: "q-05-05-2",
          prompt: "Apa fungsi Middleware pada rute Laravel?",
          options: [
            "Menyaring/memeriksa HTTP request (seperti status login atau CSRF) sebelum request mencapai Controller",
            "Menghapus file migration lama",
            "Menjalankan JavaScript di CSS",
          ],
          correctIndex: 0,
          explanation: "Middleware adalah lapisan filter sebelum dan sesudah Controller menangani request.",
        },
        {
          id: "q-05-05-3",
          prompt: "Mengapa setelah POST berhasil menyimpan data, Controller melakukan `return redirect()->with('success', ...)` bukannya langsung merender view?",
          options: [
            "Pola Post-Redirect-Get mencegah data tersimpan ganda jika pengguna me-refresh halaman (F5)",
            "Karena Laravel melarang merender view di proyek besar",
            "Supaya URL menjadi lebih panjang",
          ],
          correctIndex: 0,
          explanation: "Redirect membuat browser berpindah ke request GET bersih sehingga aman di-refresh.",
        },
      ],
      masteryChecklist: [
        "Saya tahu fungsi Middleware, $request->validate(), dan pola Post-Redirect-Get.",
        "Saya mengerti cara Flash Session menampilkan pesan sekali pakai.",
      ],
    },
    {
      id: "05-06",
      slug: "capstone-crud-laravel-taskflow",
      phaseSlug: "laravel-mastery",
      order: 6,
      title: "Capstone Blueprint: Aplikasi CRUD TaskFlow Lengkap",
      subtitle: "Menyatukan Migration, Model, Resource Controller, Validasi, Blade, dan Eloquent dalam 1 aplikasi utuh.",
      estimatedMinutes: 15,
      isLaravelMode: true,
      whyItMatters:
        "Di sinilah seluruh perjalananmu dari nol PHP hingga Laravel terbukti nyata! Kamu bukan lagi sekadar menghafal potongan sintaks—kamu melihat bagaimana 5 file Laravel saling terhubung membentuk aplikasi manajemen tugas (TaskFlow) siap pakai.",
      analogy: {
        title: "Orkestra Lengkap yang Semua Alatnya Sudah Kamu Kuasai",
        body: "1. **Migration** membangun meja panggung (`tasks`).\n2. **Model (`Task`)** mengatur data di meja.\n3. **Route (`routes/web.php`)** menjadi pemandu panggung.\n4. **Controller (`TaskController`)** menjadi konduktor.\n5. **Blade (`tasks/index.blade.php`)** menampilkan pertunjukan HTML aman yang dilihat pengguna!",
      },
      diagram: {
        type: "laravel-lifecycle",
        title: "Arsitektur 5 File Utama Proyek Capstone TaskFlow",
        caption: "Klik tiap file untuk membaca cuplikan kode produksinya.",
        steps: [
          {
            title: "File 1: Migration (create_tasks_table.php)",
            actor: "Skema Tabel MySQL/SQLite",
            detail: "Membuat kolom id, title, priority, dan done (boolean default false).",
            snippet: "Schema::create('tasks', function (Blueprint $table) {\n  $table->id();\n  $table->string('title');\n  $table->string('priority')->default('sedang');\n  $table->boolean('done')->default(false);\n  $table->timestamps();\n});",
          },
          {
            title: "File 2: Model (app/Models/Task.php)",
            actor: "Eloquent ORM + $fillable",
            detail: "Mengizinkan pengisian massal yang aman untuk title, priority, dan done.",
            snippet: "class Task extends Model {\n  protected $fillable = ['title', 'priority', 'done'];\n}",
          },
          {
            title: "File 3: Routes (routes/web.php)",
            actor: "Peta Endpoint CRUD",
            detail: "Menghubungkan GET, POST, PATCH, dan DELETE ke TaskController.",
            snippet: "Route::resource('tasks', TaskController::class)->only(['index', 'store', 'update', 'destroy']);",
          },
          {
            title: "File 4: Controller (TaskController.php)",
            actor: "Validasi + Eloquent + Redirect",
            detail: "Menerima input, memvalidasi, menyimpan via Eloquent, dan mengembalikan view/redirect.",
            snippet: "public function store(Request $req) {\n  $data = $req->validate(['title' => 'required|min:3', 'priority' => 'required']);\n  Task::create($data);\n  return redirect()->route('tasks.index')->with('success', 'Tugas ditambah!');\n}",
          },
        ],
      },
      coreSections: [
        {
          heading: "Checklist Uji Mandiri: Apakah Kamu Sudah Menguasai PHP -> Laravel?",
          paragraphs: [
            "Jika seseorang memberimu studi kasus aplikasi baru (misalnya Catatan Keuangan atau Katalog Produk), kamu sekarang bisa memecahnya secara sistematis:\n1) Rancang tabel di **Migration** -> `php artisan migrate`.\n2) Buat **Model** + `$fillable`.\n3) Daftarkan `Route::resource` di `routes/web.php`.\n4) Isi method **Controller** (`index`, `store`, `update`, `destroy`) dengan `$request->validate()`.\n5) Render tampilan aman di **Blade** dengan `{{ }}`, `@forelse`, dan `@csrf`!",
          ],
          callout: {
            kind: "tip",
            title: "Langkah Berikutnya Setelah Lulus Web Ini",
            text: "Install PHP & Composer di laptopmu (atau Laragon/Laravel Herd), jalankan `composer create-project laravel/laravel taskflow`, salin blueprint 5 file di pelajaran ini, dan jalankan `php artisan serve`. Kamu akan takjub karena semuanya langsung bekerja dan kamu paham SETIAP barisnya!",
          },
        },
      ],
      annotatedExample: {
        title: "Simulasi Alur Lengkap TaskController (Index -> Validate -> Create -> Filter)",
        summary: "Menggabungkan semua materi Fase 01-05 ke dalam simulasi controller interaktif.",
        code: `<?php
// Simulasi penuh alur TaskController: index, store (dengan validasi), & toggle done
$databaseTasks = [
    ["id" => 1, "title" => "Kuasai PHP Dasar", "done" => true],
    ["id" => 2, "title" => "Bangun Mini-MVC", "done" => true],
];

function storeTask(array &$db, array $input): string {
    $title = trim($input["title"] ?? "");
    if (strlen($title) < 3) {
        return "422 Validation Error: judul minimal 3 huruf";
    }
    $db[] = ["id" => count($db) + 1, "title" => $title, "done" => false];
    return "302 Redirect /tasks (Flash: Tugas '{$title}' tersimpan!)";
}

echo storeTask($databaseTasks, ["title" => "Deploy Proyek Laravel"]) . "\\n";
echo "Total tugas di DB sekarang: " . count($databaseTasks);`,
        annotations: [
          {
            line: 8,
            label: "Method store() Controller",
            explanation: "Memvalidasi panjang input sebelum menyentuh array database simulasi.",
          },
          {
            line: 14,
            label: "Redirect + Flash",
            explanation: "Mengembalikan pesan status sukses persis seperti redirect()->with('success', ...).",
          },
        ],
      },
      sandboxPreset: {
        title: "Simulasi Capstone TaskFlow End-to-End",
        description: "Tambahkan tugas baru, tandai selesai, lalu render output ala Blade!",
        starterCode: `<?php
$tasks = [
    ["id" => 1, "title" => "Belajar Variabel & Array", "done" => true],
    ["id" => 2, "title" => "Amankan Form & PDO", "done" => true],
    ["id" => 3, "title" => "Rakit CRUD Laravel", "done" => false],
];

// Simulasi aksi toggle selesai pada id 3
foreach ($tasks as $idx => $t) {
    if ($t["id"] === 3) {
        $tasks[$idx]["done"] = true;
    }
}

$selesai = array_filter($tasks, fn($t) => $t["done"] === true);
echo "Progres TaskFlow: " . count($selesai) . "/" . count($tasks) . " tugas selesai!\\n";

foreach ($tasks as $t) {
    echo "- " . htmlspecialchars($t["title"]) . " [" . ($t["done"] ? "OK" : "AKTIF") . "]\\n";
}
?>`,
      },
      challenge: {
        title: "Tantangan Akhir: Implementasikan Validasi & Simpan di TaskController",
        instruction:
          "Lengkapi fungsi `simpanTugas($daftar, $judulBaru)` agar menolak jika `strlen(trim($judulBaru)) < 3`, dan jika valid menambahkan `['title' => trim($judulBaru), 'done' => false]` ke `$daftar` lalu mengembalikan total jumlah itemnya. Panggil dengan `'Deploy ke Produksi'` sehingga outputnya: 'Berhasil! Total tugas: 2'.",
        starterCode: `<?php
$daftar = [
    ["title" => "Setup Laravel", "done" => true]
];

function simpanTugas(array $daftar, string $judulBaru): array {
    $bersih = trim($judulBaru);
    // Jika panjang >= 3, tambahkan ke $daftar dan kembalikan $daftar
    return $daftar;
}

$daftar = simpanTugas($daftar, "Deploy ke Produksi");
echo "Berhasil! Total tugas: " . count($daftar);
?>`,
        solutionCode: `<?php
$daftar = [
    ["title" => "Setup Laravel", "done" => true]
];

function simpanTugas(array $daftar, string $judulBaru): array {
    $bersih = trim($judulBaru);
    if (strlen($bersih) >= 3) {
        $daftar[] = ["title" => $bersih, "done" => false];
    }
    return $daftar;
}

$daftar = simpanTugas($daftar, "Deploy ke Produksi");
echo "Berhasil! Total tugas: " . count($daftar);
?>`,
        hints: [
          "Di dalam simpanTugas: if (strlen($bersih) >= 3) { $daftar[] = ['title' => $bersih, 'done' => false]; }",
        ],
        validationMode: "output-exact",
        expectedOutput: "Berhasil! Total tugas: 2",
        requiredCodePatterns: [{ pattern: "strlen", label: "Memvalidasi panjang string dengan strlen()" }],
      },
      quiz: [
        {
          id: "q-05-06-1",
          prompt: "Urutan kerja paling tepat saat menambah fitur baru (misal tabel 'Kategori') di aplikasi Laravel adalah...",
          options: [
            "Migration & Model -> Route -> Controller -> Blade View",
            "CSS dulu -> Hapus database -> Index.html",
            "Langsung upload ke server tanpa route",
          ],
          correctIndex: 0,
          explanation: "Dimulai dari fondasi data (Migration & Model), jalur URL (Route), logika (Controller), lalu tampilan (Blade).",
        },
        {
          id: "q-05-06-2",
          prompt: "Bagaimana seluruh fondasi PHP dari Fase 01-04 terhubung dengan Laravel di Fase 05?",
          options: [
            "Laravel dibangun sepenuhnya di atas PHP: sintaks variabel/array, keamanan htmlspecialchars/PDO, OOP extends, dan PSR-4 Composer",
            "Laravel sama sekali tidak memakai PHP di dalamnya",
            "Laravel hanya menjalankan HTML statis",
          ],
          correctIndex: 0,
          explanation: "Menguasai fondasi PHP membuatmu paham cara kerja Laravel luar dalam, bukan sekadar menghafal mantra.",
        },
        {
          id: "q-05-06-3",
          prompt: "Fitur Laravel apa yang paling melindungi aplikasi CRUD-mu dari 2 serangan web tersering (XSS & SQL Injection)?",
          options: [
            "Blade {{ }} (auto-escape XSS) dan Eloquent ORM (otomatis PDO Prepared Statements)",
            "php artisan serve",
            "Folder public/images",
          ],
          correctIndex: 0,
          explanation: "Blade {{ }} mencegah XSS dan Eloquent memakai PDO Prepared Statements untuk mencegah SQL Injection.",
        },
      ],
      masteryChecklist: [
        "Saya memahami alur lengkap pembuatan fitur CRUD di Laravel dari Migration sampai Blade.",
        "Saya bisa menghubungkan setiap fitur Laravel kembali ke konsep PHP native dasarnya.",
      ],
      laravelBridge: {
        topic: "Aplikasi CRUD Lengkap",
        phpNativeNote: "Di PHP native kamu mengelola router manual, htmlspecialchars() per baris, $_SESSION flash manual, dan SQL PDO di banyak file.",
        phpNativeCode: `$stmt = $pdo->prepare("INSERT INTO tasks (title) VALUES (:t)");
$stmt->execute(["t" => $title]);
$_SESSION["flash"] = "Ditambahkan";
header("Location: /tasks.php");`,
        laravelNote: "Di Laravel cukup 3 langkah deklaratif yang tervalidasi dan terproteksi penuh.",
        laravelCode: `$data = $request->validate(['title' => 'required|min:3']);
Task::create($data);
return redirect()->route('tasks.index')->with('success', 'Ditambahkan');`,
        whyLaravelBetter: "Kode jauh lebih ringkas, seragam untuk tim, terlindungi dari XSS/CSRF/SQL Injection secara bawaan, dan siap dikembangkan ke skala besar.",
      },
    },
  ],
};
