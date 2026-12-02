import type { Phase } from "@/types/curriculum";

export const phase03: Phase = {
  id: "phase-03",
  slug: "web-nyata-form-session-pdo",
  number: "03",
  title: "Form Web, Session & Database PDO",
  shortTitle: "Web, Session & PDO",
  tagline: "Tangkap input form dengan aman, kelola session user, dan lindungi query database dari serangan.",
  description:
    "Masuki dunia web dinamis sesungguhnya: bedakan GET vs POST, halau celah XSS dengan htmlspecialchars(), pahami $_SESSION, dan kuasai CRUD database PDO dengan Prepared Statements anti SQL Injection.",
  imagePath: "/images/phase-03-bridge.png",
  outcome:
    "Memahami cara kerja input web, keamanan dasar XSS & SQL Injection, serta alasan mengapa fitur keamanan Laravel sangat berharga.",
  prerequisites: "Sudah menguasai Array Asosiatif & Fungsi dari Fase 02.",
  lessons: [
    {
      id: "03-01",
      slug: "get-post-dan-siklus-form",
      phaseSlug: "web-nyata-form-session-pdo",
      order: 1,
      title: "GET vs POST & Siklus Form HTML",
      subtitle: "Memahami bagaimana data dari input form browser mendarat di $_GET dan $_POST PHP.",
      estimatedMinutes: 10,
      whyItMatters:
        "Website interaktif bukan sekadar menampilkan teks—melainkan menerima pencarian, pendaftaran, dan pengiriman formulir dari pengguna. Mengerti atribut `name` pada `<input>` serta perbedaan GET vs POST adalah syarat mutlak sebelum memakai `$request->input()` di Laravel.",
      analogy: {
        title: "Kartu Pos Terbuka (GET) vs Amplop Tertutup (POST)",
        body: "Method `GET` menempelkan data di alamat URL (`?cari=laravel&page=2`) seperti kartu pos—mudah dibagikan link-nya dan cocok untuk pencarian/filter. Method `POST` menyembunyikan data di badan HTTP request seperti amplop tertutup—wajib dipakai untuk form login, password, atau mengubah data di server.",
      },
      diagram: {
        type: "form-request",
        title: "Perjalanan Input Form HTML ke PHP Superglobal",
        caption: "Atribut name='...' pada HTML menjadi kunci array di $_GET / $_POST.",
        steps: [
          {
            title: "1. Pengguna Mengisi Form HTML",
            actor: "<input name='kota'>",
            detail: "Yang dikirim ke PHP bukanlah id atau class CSS, melainkan nilai atribut name='...'.",
            snippet: '<form method="POST"><input name="kota" value="Bandung"></form>',
          },
          {
            title: "2. Browser Mengirim Request HTTP",
            actor: "GET URL vs POST Body",
            detail: "Jika method='GET', browser mengirim /cari.php?kota=Bandung. Jika POST, data dikirim di body tersembunyi.",
            snippet: "POST /simpan.php | Body: kota=Bandung",
          },
          {
            title: "3. PHP Mengisi $_GET atau $_POST",
            actor: "Superglobal Array",
            detail: "Mesin PHP otomatis mengubah kiriman form tadi menjadi associative array $_POST['kota'] atau $_GET['kota'].",
            snippet: "$kota = $_POST['kota'] ?? 'Tidak diisi';",
          },
        ],
      },
      coreSections: [
        {
          heading: "Cek Method Request Sebelum Memproses Form",
          paragraphs: [
            "Saat halaman dibuka pertama kali lewat browser, method-nya adalah `GET` dan `$_POST` masih kosong. Jangan langsung menulis `$nama = $_POST['nama'];` tanpa dicek, karena pasti memicu `Undefined array key`!",
            "Selalu periksa `if ($_SERVER['REQUEST_METHOD'] === 'POST')` atau gunakan operator `??` untuk membaca data form dengan aman.",
          ],
          callout: {
            kind: "laravel-bridge",
            title: "Jembatan ke Laravel",
            text: "Di Laravel, kamu tidak lagi membaca `$_GET` atau `$_POST` mentah-mentah. Laravel membungkus keduanya ke dalam objek `$request->input('kota')` dan otomatis memisahkan route `Route::get(...)` vs `Route::post(...)`.",
          },
        },
      ],
      annotatedExample: {
        title: "Membaca $_GET & $_POST Secara Aman",
        summary: "Menggunakan $_SERVER['REQUEST_METHOD'] dan null coalescing ?? saat menerima data form.",
        code: `<?php
// $_GET menampung parameter URL (?cari=...)
$kataKunci = trim($_GET["cari"] ?? "");

if ($_SERVER["REQUEST_METHOD"] === "POST") {
    $nama = trim($_POST["nama"] ?? "");
    echo "Form POST diterima! Halo, {$nama}";
} else {
    echo "Mode tampil GET. Pencarian: " . ($kataKunci ?: "(kosong)");
}`,
        annotations: [
          {
            line: 3,
            label: "trim() + ??",
            explanation: "Mengambil ?cari= dari URL dengan default kosong, lalu membersihkan spasi berlebih di kiri/kanan.",
          },
          {
            line: 5,
            label: "Deteksi POST",
            explanation: "Memastikan kode simpan form hanya berjalan saat user benar-benar menekan tombol submit POST.",
          },
        ],
      },
      sandboxPreset: {
        title: "Simulasi Form $_GET dan $_POST di Browser",
        description: "Aktifkan panel Simulasi Request (GET/POST) di sandbox untuk mengirim data form ke kode PHP ini!",
        starterCode: `<?php
$method = $_SERVER["REQUEST_METHOD"] ?? "GET";
echo "Method saat ini: {$method}\\n";

$nama = trim($_POST["nama"] ?? $_GET["nama"] ?? "Tamu");
$topik = $_GET["topik"] ?? "PHP Dasar";

echo "Halo {$nama}, selamat belajar {$topik}!";
?>`,
      },
      challenge: {
        title: "Tantangan: Tangani Parameter Form dengan Aman",
        instruction:
          "Ambil nilai $_GET['kursus'] dengan nilai default 'Laravel' memakai ??, bersihkan spasi dengan trim(), lalu cetak tepat: 'Kursus pilihan: Laravel'.",
        starterCode: `<?php
// Ambil $_GET['kursus'] dengan aman (default 'Laravel')
// lalu cetak 'Kursus pilihan: ...'
?>`,
        solutionCode: `<?php
$kursus = trim($_GET["kursus"] ?? "Laravel");
echo "Kursus pilihan: {$kursus}";
?>`,
        hints: [
          "Gunakan $_GET['kursus'] ?? 'Laravel' agar tidak terjadi warning saat $_GET['kursus'] belum diset.",
        ],
        validationMode: "output-exact",
        expectedOutput: "Kursus pilihan: Laravel",
        requiredCodePatterns: [{ pattern: "\\$_GET", label: "Membaca superglobal $_GET" }],
      },
      quiz: [
        {
          id: "q-03-01-1",
          prompt: "Atribut HTML manakah pada <input> yang menentukan nama kunci di $_POST['...']?",
          options: ["id", "class", "name"],
          correctIndex: 2,
          explanation: "Browser mengirim pasangan name=value. Tanpa atribut name, input tersebut tidak pernah sampai ke $_POST atau $_GET.",
        },
        {
          id: "q-03-01-2",
          prompt: "Untuk form ubah password atau kirim transaksi baru, method HTTP mana yang wajib dipakai?",
          options: ["GET", "POST", "HREF"],
          correctIndex: 1,
          explanation: "POST tidak memajang data sensitif di URL dan memang dirancang untuk mengirim atau mengubah data di server.",
        },
        {
          id: "q-03-01-3",
          prompt: "Mengapa kita perlu memeriksa $_SERVER['REQUEST_METHOD'] === 'POST' atau memakai ?? sebelum membaca $_POST['email']?",
          options: [
            "Agar mencegah Undefined array key saat halaman baru dibuka lewat GET",
            "Agar browser otomatis mengisi email user",
            "Supaya CSS form tampil rapi",
          ],
          correctIndex: 0,
          explanation: "Saat pertama kali membuka halaman (GET), $_POST masih kosong sehingga langsung mengakses key-nya akan memunculkan warning.",
        },
      ],
      masteryChecklist: [
        "Saya tahu fungsi atribut name pada form HTML sebagai key di $_GET / $_POST.",
        "Saya paham kapan memakai GET (pencarian/filter) vs POST (kirim/ubah data).",
      ],
    },
    {
      id: "03-02",
      slug: "validasi-dan-keamanan-xss",
      phaseSlug: "web-nyata-form-session-pdo",
      order: 2,
      title: "Validasi Input & Mencegah Serangan XSS",
      subtitle: "Jangan pernah mempercayai input pengguna: bersihkan teks dengan htmlspecialchars().",
      estimatedMinutes: 10,
      whyItMatters:
        "Aturan emas keamanan web: semua input yang datang dari browser bisa dimanipulasi! Jika komentar pengguna langsung dicetak dengan `echo $_POST['komentar']`, penyerang bisa menyisipkan `<script>...</script>` yang mencuri sesi pengguna lain (Cross-Site Scripting / XSS).",
      analogy: {
        title: "Menetralkan Tinta Ajaib Sebelum Dipajang di Papan Pengumuman",
        body: "Bayangkan pengunjung menuliskan `<script>curiCookie()</script>` di buku tamu. Tanpa `htmlspecialchars()`, browser menganggapnya perintah kode aktif yang wajib dijalankan! Dengan `htmlspecialchars()`, tanda `<` diubah menjadi teks aman `&lt;` sehingga hanya tampil sebagai tulisan biasa di layar tanpa dieksekusi.",
      },
      diagram: {
        type: "pdo-shield",
        title: "Perbedaan Output Mentah vs Output yang Di-Escape",
        caption: "Mengapa htmlspecialchars() adalah wajib setiap kali mencetak input user di HTML.",
        steps: [
          {
            title: "Input Berbahaya Masuk dari User",
            actor: "Penyerang",
            detail: "User mengetik tag HTML atau JavaScript berbahaya di kolom nama/komentar.",
            snippet: '$komentar = "<script>alert(\'hack\')</script>";',
          },
          {
            title: "BAHAYA: Langsung echo $komentar",
            actor: "Celah XSS Terbuka",
            detail: "Browser melihat tag <script> asli dan langsung mengeksekusi JavaScript jahat di komputer korban.",
            snippet: "echo $komentar; // BERBAHAYA!",
          },
          {
            title: "AMAN: htmlspecialchars($komentar)",
            actor: "Teks Dinetralkan",
            detail: "Karakter < dan > diubah menjadi &lt; dan &gt;. Browser menampilkannya sebagai teks aman semata.",
            snippet: "echo htmlspecialchars($komentar); // &lt;script&gt;...",
          },
        ],
      },
      coreSections: [
        {
          heading: "Validasi Sederhana di Sisi Server",
          paragraphs: [
            "Validasi HTML (`required`, `type=\"email\"`) sangat mudah dilewati lewat Inspect Element atau cURL. Maka server PHP wajib tetap memvalidasi: cek kosong (`empty()`), cek panjang (`strlen()`), dan simpan daftar error ke array `$errors = []`.",
          ],
          callout: {
            kind: "laravel-bridge",
            title: "Jembatan ke Laravel",
            text: "Di template Blade Laravel, sintaks `{{ $komentar }}` **otomatis memanggil `htmlspecialchars()`** di balik layar! Itulah salah satu alasan terkuat developer pindah ke Laravel: kamu terlindungi dari XSS secara default.",
          },
        },
      ],
      annotatedExample: {
        title: "Validasi Form & Escape Output Aman",
        summary: "Mengumpulkan pesan error ke array $errors dan mengamankan output dengan htmlspecialchars().",
        code: `<?php
function bersihkan(string $teks): string {
    return htmlspecialchars(trim($teks), ENT_QUOTES, 'UTF-8');
}

$inputNama = "  <b>Budi</b>  ";
$errors = [];

if (strlen(trim($inputNama)) < 3) {
    $errors[] = "Nama minimal 3 huruf.";
}

if (count($errors) === 0) {
    echo "Selamat datang: " . bersihkan($inputNama);
}`,
        annotations: [
          {
            line: 2,
            label: "Helper Anti-XSS",
            explanation: "Membungkus trim() dan htmlspecialchars() agar bisa dipanggil singkat setiap mencetak input.",
          },
          {
            line: 14,
            label: "Tag <b> Dinetralkan",
            explanation: "Outputnya menjadi &lt;b&gt;Budi&lt;/b&gt; sehingga tidak bisa memanipulasi HTML halaman.",
          },
        ],
      },
      sandboxPreset: {
        title: "Simulasi Netralisir Serangan XSS",
        description: "Lihat bagaimana teks berisi tag <script> berubah menjadi karakter aman.",
        starterCode: `<?php
$inputBerbahaya = "<script>alert('XSS')</script>";
$aman = htmlspecialchars($inputBerbahaya);

echo "Hasil setelah diamankan:\\n";
echo $aman;
?>`,
      },
      challenge: {
        title: "Tantangan: Amankan Komentar dari Tag HTML",
        instruction:
          "Ubah kode di bawah agar mencetak $komentar menggunakan htmlspecialchars() sehingga outputnya mengandung '&lt;img' (bukan tag HTML mentah).",
        starterCode: `<?php
$komentar = "<img src=x onerror=hack()>";
// Amankan output di bawah ini sebelum di-echo
echo $komentar;
?>`,
        solutionCode: `<?php
$komentar = "<img src=x onerror=hack()>";
echo htmlspecialchars($komentar);
?>`,
        hints: [
          "Bungkus $komentar dengan fungsi htmlspecialchars($komentar).",
        ],
        validationMode: "output-exact",
        expectedOutput: "&lt;img src=x onerror=hack()&gt;",
        requiredCodePatterns: [
          { pattern: "htmlspecialchars\\s*\\(", label: "Memanggil htmlspecialchars()" },
        ],
      },
      quiz: [
        {
          id: "q-03-02-1",
          prompt: "Apa fungsi utama htmlspecialchars() sebelum mencetak data input pengguna ke HTML?",
          options: [
            "Mempercepat koneksi database",
            "Mengubah karakter khusus HTML (<, >, \") menjadi entitas teks aman untuk mencegah serangan XSS",
            "Menghapus semua spasi di kalimat",
          ],
          correctIndex: 1,
          explanation: "htmlspecialchars() mencegah browser mengeksekusi tag HTML/JS yang disusupkan pengguna.",
        },
        {
          id: "q-03-02-2",
          prompt: "Jika input sudah memiliki atribut HTML required, apakah validasi di server PHP masih diperlukan?",
          options: [
            "Tetap wajib! Atribut HTML bisa dimatikan atau dilewati dengan mudah dari browser",
            "Tidak perlu sama sekali",
            "Hanya perlu di hari libur",
          ],
          correctIndex: 0,
          explanation: "Validasi frontend hanya untuk kenyamanan UX; validasi server adalah garis pertahanan keamanan sesungguhnya.",
        },
        {
          id: "q-03-02-3",
          prompt: "Bagaimana cara Laravel Blade melindungi kita dari lupa memanggil htmlspecialchars()?",
          options: [
            "Blade melarang mencetak teks",
            "Kurung kurawal {{ $var }} di Blade otomatis menjalankan htmlspecialchars()",
            "Blade hanya mendukung angka",
          ],
          correctIndex: 1,
          explanation: "{{ $var }} di Blade secara default melakukan escaping HTML.",
        },
      ],
      masteryChecklist: [
        "Saya tahu bahaya mencetak input user langsung tanpa htmlspecialchars().",
        "Saya mengerti kenapa validasi wajib dilakukan di server PHP meski HTML sudah punya required.",
      ],
    },
    {
      id: "03-03",
      slug: "cookies-dan-session-php",
      phaseSlug: "web-nyata-form-session-pdo",
      order: 3,
      title: "Cookies & Session ($_SESSION)",
      subtitle: "Mengapa web bersifat stateless dan bagaimana server mengingat status login atau keranjangmu.",
      estimatedMinutes: 9,
      whyItMatters:
        "HTTP tidak punya ingatan: setiap kali kamu pindah dari `halaman1.php` ke `halaman2.php`, semua variabel biasa `$nama` lenyap! Session dan Cookie adalah mekanisme yang membuat aplikasi tahu bahwa kamu sudah login atau masih punya barang di keranjang.",
      analogy: {
        title: "Gelang Tiket (Cookie) vs Loker Penitipan di Server (Session)",
        body: "Ketika kamu masuk wahana, petugas memberimu gelang ber-ID unik (`PHPSESSID` di **Cookie** browser), sementara tas berhargamu (status admin, user ID, isi keranjang) disimpan di loker rahasia server (**`$_SESSION`**). Saat kamu datang lagi membawa gelang itu, server membuka loker yang cocok!",
      },
      diagram: {
        type: "session-state",
        title: "Cara Session Mengingat Data Antar Halaman",
        caption: "Perbedaan lokasi simpan Cookie vs Session.",
        steps: [
          {
            title: "1. session_start() di Paling Atas",
            actor: "Wajib Sebelum Output",
            detail: "Memerintahkan PHP membaca Cookie PHPSESSID atau membuat sesi baru di server.",
            snippet: "<?php session_start();",
          },
          {
            title: "2. Simpan Data ke $_SESSION",
            actor: "Memori Disk/Server",
            detail: "Data sensitif seperti user_id atau flash notification disimpan di server, bukan di browser!",
            snippet: '$_SESSION["flash"] = "Data tersimpan!";',
          },
          {
            title: "3. Baca di Halaman Lain & Hapus Flash",
            actor: "Request Berikutnya",
            detail: "Saat redirect ke halaman daftar, baca $_SESSION['flash'] lalu hapus dengan unset() agar muncul sekali saja.",
            snippet: '$pesan = $_SESSION["flash"] ?? null;',
          },
        ],
      },
      coreSections: [
        {
          heading: "Cookie vs Session: Jangan Tertukar!",
          paragraphs: [
            "**Cookie** disimpan di browser pengguna sehingga gampang dilihat atau diubah pengguna lewat DevTools (cocok untuk preferensi tidak sensitif seperti tema gelap/terang atau ID sesi acak). **Session** (`$_SESSION`) disimpan di server dan hanya ID acaknya yang dikirim ke cookie—jauh lebih aman untuk menyimpan status autentikasi!",
          ],
          callout: {
            kind: "laravel-bridge",
            title: "Jembatan ke Laravel",
            text: "Laravel otomatis menyalakan session lewat middleware dan menyediakan `session(['pesan' => 'Sukses'])` serta flash message `return redirect('/tasks')->with('success', 'Tugas dibuat!');` yang langsung menggantikan pola `$_SESSION` + `unset()` manual!",
          },
        },
      ],
      annotatedExample: {
        title: "Menulis dan Membaca Flash Message dengan $_SESSION",
        summary: "Pola simpan pesan sukses sementara di session.",
        code: `<?php
session_start();

$_SESSION["user"] = "Rani";
$_SESSION["pesan_sukses"] = "Profil berhasil diperbarui!";

if (isset($_SESSION["user"])) {
    echo "Login sebagai: " . $_SESSION["user"] . "\\n";
}

echo "Notifikasi: " . ($_SESSION["pesan_sukses"] ?? "-");`,
        annotations: [
          {
            line: 2,
            label: "Aktifkan Sesi",
            explanation: "session_start() selalu dipanggil sebelum menulis atau membaca $_SESSION.",
          },
          {
            line: 4,
            label: "Simpan Status User",
            explanation: "Menyimpan nama pengguna di array superglobal $_SESSION.",
          },
          {
            line: 7,
            label: "Cek Keberadaan",
            explanation: "isset() mengecek dengan aman apakah kunci 'user' sudah tersimpan di sesi.",
          },
        ],
      },
      sandboxPreset: {
        title: "Simulasi Penyimpanan $_SESSION",
        description: "Jalankan dan pantau nilai Session yang dihasilkan pada output & trace!",
        starterCode: `<?php
session_start();

$_SESSION["keranjang_total"] = 3;
$_SESSION["flash"] = "Berhasil menambahkan produk ke keranjang";

echo "Isi keranjang: {$_SESSION['keranjang_total']} item\\n";
echo "Notifikasi: {$_SESSION['flash']}";
?>`,
      },
      challenge: {
        title: "Tantangan: Simpan Nama Anggota ke $_SESSION",
        instruction:
          "Panggil session_start(), simpan 'Ahmad' ke $_SESSION['member'], lalu cetak: 'Selamat datang, Ahmad'.",
        starterCode: `<?php
// Panggil session_start(), isi $_SESSION['member'], lalu cetak
?>`,
        solutionCode: `<?php
session_start();
$_SESSION["member"] = "Ahmad";
echo "Selamat datang, " . $_SESSION["member"];
?>`,
        hints: [
          "Mulai dengan session_start();",
          "Isi $_SESSION['member'] = 'Ahmad'; lalu echo dengan string 'Selamat datang, '.",
        ],
        validationMode: "output-exact",
        expectedOutput: "Selamat datang, Ahmad",
        requiredCodePatterns: [
          { pattern: "session_start\\s*\\(", label: "Memanggil session_start()" },
          { pattern: "\\$_SESSION", label: "Menggunakan $_SESSION" },
        ],
      },
      quiz: [
        {
          id: "q-03-03-1",
          prompt: "Mengapa variabel biasa ($user = 'Budi';) di halaman login.php tidak terbawa saat user membuka dashboard.php?",
          options: [
            "Karena protokol HTTP bersifat stateless (setiap request memulai eksekusi PHP baru yang bersih)",
            "Karena dashboard.php menghapus semua variabel",
            "Karena PHP hanya mengingat angka",
          ],
          correctIndex: 0,
          explanation: "Setiap HTTP request dieksekusi dari awal dan memorinya dibersihkan setelah response selesai, kecuali disimpan ke Session/Database.",
        },
        {
          id: "q-03-03-2",
          prompt: "Di manakah isi array $_SESSION disimpan secara default?",
          options: [
            "Di dalam HTML halaman",
            "Di server (sementara browser hanya menyimpan ID acaknya di Cookie)",
            "Di folder Downloads pengguna",
          ],
          correctIndex: 1,
          explanation: "Data session disimpan aman di server; browser hanya memegang ID kunci untuk mencocokkannya.",
        },
        {
          id: "q-03-03-3",
          prompt: "Fungsi apa yang wajib dipanggil sebelum menggunakan $_SESSION di PHP native?",
          options: ["cookie_start()", "session_start()", "start_auth()"],
          correctIndex: 1,
          explanation: "session_start() menginisialisasi atau melanjutkan sesi yang sedang aktif.",
        },
      ],
      masteryChecklist: [
        "Saya paham mengapa HTTP bersifat stateless sehingga butuh Cookie & Session.",
        "Saya bisa membedakan fungsi Cookie (sisi browser) vs Session (sisi server).",
      ],
    },
    {
      id: "03-04",
      slug: "konsep-database-dan-pdo",
      phaseSlug: "web-nyata-form-session-pdo",
      order: 4,
      title: "Konsep Database Relasional & Koneksi PDO",
      subtitle: "Menyimpan data permanen dalam tabel dan menghubungkan PHP ke MySQL lewat PDO.",
      estimatedMinutes: 10,
      whyItMatters:
        "Session hanya bersifat sementara. Agar data pengguna, tugas, dan transaksi bertahan bertahun-tahun, aplikasi butuh database relasional (seperti MySQL/PostgreSQL). PDO (PHP Data Objects) adalah standar resmi PHP untuk berbicara dengan database secara aman.",
      analogy: {
        title: "Lemari Arsip (Tabel) & Penerjemah Universal (PDO)",
        body: "Database itu seperti lemari arsip berisi banyak laci (**Tabel**). Setiap tabel punya kolom tetap dan **Primary Key (`id`)** unik di tiap baris. Sedangkan **PDO** adalah penerjemah universal di PHP: mau database-mu MySQL, PostgreSQL, atau SQLite, gaya kode PHP-mu tetap seragam dan rapi.",
      },
      diagram: {
        type: "pdo-shield",
        title: "Struktur Tabel & Alur Koneksi PDO",
        caption: "Pahami hubungan antara Tabel Database, DSN, dan objek PDO.",
        steps: [
          {
            title: "1. Tabel & Primary Key (id)",
            actor: "Database MySQL",
            detail: "Tabel 'tasks' memiliki kolom: id (Primary Key unik otomatis), title (VARCHAR), done (TINYINT/BOOLEAN).",
            snippet: "id: 1 | title: 'Belajar PDO' | done: 0",
          },
          {
            title: "2. String Koneksi DSN & new PDO()",
            actor: "PHP -> Server Database",
            detail: "DSN berisi jenis driver, host, nama database, dan charset utf8mb4.",
            snippet: '$pdo = new PDO("mysql:host=127.0.0.1;dbname=gotodev;charset=utf8mb4", "root", "");',
          },
          {
            title: "3. Mode Error Exception & Fetch Assoc",
            actor: "Konfigurasi Aman",
            detail: "Mengatur agar PDO melempar Exception jika SQL salah dan mengembalikan baris sebagai associative array.",
            snippet: "PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC",
          },
        ],
      },
      coreSections: [
        {
          heading: "Kenapa Memilih PDO daripada mysqli?",
          paragraphs: [
            "PDO mendukung 12 jenis database (MySQL, PostgreSQL, SQLite, dll), mendukung named placeholder (`:email`) yang jauh lebih mudah dibaca daripada `?`, dan menjadi fondasi internal di balik seluruh sistem database Laravel!",
          ],
          callout: {
            kind: "laravel-bridge",
            title: "Jembatan ke Laravel",
            text: "Laravel sendiri di balik layar menggunakan **PDO**! Saat kamu mengisi `DB_HOST`, `DB_DATABASE`, `DB_USERNAME` di file `.env` Laravel, Laravel otomatis membuatkan koneksi `new PDO(...)` untukmu secara terpusat.",
          },
        },
      ],
      annotatedExample: {
        title: "Konfigurasi Koneksi PDO Standar Produksi",
        summary: "Memahami tiap parameter pada koneksi PDO beserta penanganan error try-catch.",
        code: `<?php
// Contoh blueprint kode koneksi PDO di lingkungan PHP lokal/server:
$dsn = "mysql:host=127.0.0.1;dbname=tokoku;charset=utf8mb4";
$options = [
    "error_mode" => "EXCEPTION",
    "fetch_mode" => "FETCH_ASSOC"
];

// Di Laravel, cukup atur file .env:
$envConfig = [
    "DB_CONNECTION" => "mysql",
    "DB_HOST" => "127.0.0.1",
    "DB_DATABASE" => "tokoku"
];

echo "Blueprint DSN siap: {$dsn}\\n";
echo "Target database: {$envConfig['DB_DATABASE']}";`,
        annotations: [
          {
            line: 3,
            label: "DSN (Data Source Name)",
            explanation: "Alamat lengkap menuju database: jenis driver (mysql), host (127.0.0.1), nama DB, dan encoding utf8mb4.",
          },
          {
            line: 5,
            label: "Mode Exception",
            explanation: "Memastikan kesalahan SQL langsung terdeteksi jelas saat pengembangan.",
          },
          {
            line: 10,
            label: "Konsep .env Laravel",
            explanation: "Parameter host & database dipindah ke file konfigurasi agar tidak tersebar di banyak file.",
          },
        ],
      },
      sandboxPreset: {
        title: "Simulasi Pembentukan DSN & Representasi Tabel",
        description: "Ubah data konfigurasi atau struktur baris tabel simulasi di bawah.",
        starterCode: `<?php
$host = "127.0.0.1";
$db = "aplikasi_tugas";
$dsn = "mysql:host={$host};dbname={$db};charset=utf8mb4";

// Gambaran hasil PDO::FETCH_ASSOC dari tabel 'tasks':
$rows = [
    ["id" => 1, "judul" => "Pahami PDO", "selesai" => true],
    ["id" => 2, "judul" => "Pahami Prepared Statement", "selesai" => false],
];

echo "DSN: {$dsn}\\n";
foreach ($rows as $row) {
    $status = $row["selesai"] ? "OK" : "BELUM";
    echo "[#{$row['id']}] {$row['judul']} ({$status})\\n";
}
?>`,
      },
      challenge: {
        title: "Tantangan: Susun String DSN & Cetak Baris Data",
        instruction:
          "Buat variabel $dbname = 'akademik'; dan susun string $dsn dengan format 'mysql:host=localhost;dbname=akademik;charset=utf8mb4', lalu cetak $dsn.",
        starterCode: `<?php
$host = "localhost";
$dbname = "akademik";
// Susun $dsn di bawah ini dan cetak dengan echo
?>`,
        solutionCode: `<?php
$host = "localhost";
$dbname = "akademik";
$dsn = "mysql:host={$host};dbname={$dbname};charset=utf8mb4";
echo $dsn;
?>`,
        hints: [
          "Gunakan kutip ganda agar {$host} dan {$dbname} otomatis tersisipkan.",
        ],
        validationMode: "output-exact",
        expectedOutput: "mysql:host=localhost;dbname=akademik;charset=utf8mb4",
        requiredCodePatterns: [{ pattern: "charset=utf8mb4", label: "Menyertakan charset=utf8mb4" }],
      },
      quiz: [
        {
          id: "q-03-04-1",
          prompt: "Apa fungsi kolom id (Primary Key) pada sebuah tabel database?",
          options: [
            "Menjadi identitas unik tiap baris agar tidak pernah tertukar saat diubah atau dihapus",
            "Untuk memperbesar ukuran font teks",
            "Agar nama tabel bisa diganti otomatis",
          ],
          correctIndex: 0,
          explanation: "Primary key menjamin setiap baris data punya pengenal unik yang pasti (misal id = 1, 2, 3).",
        },
        {
          id: "q-03-04-2",
          prompt: "Mengapa Laravel memilih memakai PDO di balik layarnya?",
          options: [
            "Karena PDO bisa mendukung banyak driver database (MySQL, Postgres, SQLite) dengan satu antarmuka aman",
            "Karena PDO tidak butuh SQL",
            "Karena PDO hanya jalan di Windows",
          ],
          correctIndex: 0,
          explanation: "PDO adalah abstraksi koneksi database standar di PHP modern.",
        },
        {
          id: "q-03-04-3",
          prompt: "Apa bentuk data yang dihasilkan oleh PDO::FETCH_ASSOC untuk setiap baris tabel?",
          options: ["Teks HTML", "Associative array dengan nama kolom sebagai key", "Angka acak"],
          correctIndex: 1,
          explanation: "FETCH_ASSOC mengembalikan associative array seperti ['id' => 1, 'judul' => '...'].",
        },
      ],
      masteryChecklist: [
        "Saya paham struktur tabel relasional (kolom, baris, primary key).",
        "Saya mengerti fungsi DSN dan alasan PDO dipakai oleh PHP modern & Laravel.",
      ],
    },
    {
      id: "03-05",
      slug: "crud-aman-prepared-statements",
      phaseSlug: "web-nyata-form-session-pdo",
      order: 5,
      title: "CRUD Aman & Prepared Statements (Anti SQL Injection)",
      subtitle: "Memahami celah SQL Injection paling berbahaya dan cara menumpasnya secara tuntas.",
      estimatedMinutes: 12,
      whyItMatters:
        "Menggabungkan input user langsung ke string SQL (`\"SELECT * FROM users WHERE email = '$email'\"`) adalah kesalahan fatal yang memungkinkan hacker masuk ke akun admin atau menghapus seluruh tabel hanya lewat kotak input! Prepared Statement adalah perisai wajibnya.",
      analogy: {
        title: "Formulir Cetakan (Template SQL) vs Data Terpisah",
        body: "Jika kamu menggabungkan input ke query SQL, teks input bisa berubah menjadi perintah SQL baru (`' OR '1'='1`). Dengan **Prepared Statement (`prepare` + `execute`)**, kamu mengirim cetakan perintah SQL berlubang (`WHERE email = :email`) dulu ke database, lalu mengirim isi `:email` di paket terpisah. Database memperlakukan data itu murni sebagai teks nilai—tidak pernah bisa berubah jadi perintah SQL!",
      },
      diagram: {
        type: "pdo-shield",
        title: "Query Rentan vs Prepared Statement PDO",
        caption: "Bandingkan bagaimana database membaca input berbahaya pada dua cara berbeda.",
        steps: [
          {
            title: "Celah SQL Injection (Menggabung String)",
            actor: "RENTAN DIRETAK",
            detail: "Jika user mengisi email: `' OR 1=1 --`, query menjadi `WHERE email = '' OR 1=1 --'` dan seluruh data terbongkar!",
            snippet: '// BAHAYA!\n$sql = "SELECT * FROM users WHERE email = \'$email\'";',
          },
          {
            title: "Tahap 1: Prepare Template (:email)",
            actor: "Struktur SQL Dikunci",
            detail: "Database menyusun rencana query terlebih dahulu. Lubang `:email` hanya diizinkan menerima satu nilai data.",
            snippet: '$stmt = $pdo->prepare("SELECT * FROM users WHERE email = :email");',
          },
          {
            title: "Tahap 2: Execute dengan Data",
            actor: "AMAN 100%",
            detail: "Input `' OR 1=1 --` dicari secara harfiah sebagai teks email dan gagal mencocokkan akun siapapun.",
            snippet: '$stmt->execute(["email" => $email]);',
          },
        ],
      },
      coreSections: [
        {
          heading: "4 Operasi CRUD dengan Prepared Statement",
          paragraphs: [
            "**Create (`INSERT`)**: `INSERT INTO tasks (title) VALUES (:title)` -> `$stmt->execute(['title' => $title])`\n**Read (`SELECT`)**: `SELECT * FROM tasks WHERE id = :id` -> `$stmt->fetch()`\n**Update (`UPDATE`)**: `UPDATE tasks SET done = :done WHERE id = :id` -> `$stmt->execute(...)`\n**Delete (`DELETE`)**: `DELETE FROM tasks WHERE id = :id` -> `$stmt->execute(...)`",
          ],
          callout: {
            kind: "laravel-bridge",
            title: "Jembatan ke Eloquent Laravel",
            text: "Ketika di Laravel kamu menulis `Task::where('id', $id)->first()` atau `Task::create(['title' => $title])`, Laravel **secara otomatis mengompilasi kode itu menjadi PDO Prepared Statement (`prepare` + `execute`)**! Sekarang kamu tahu persis mekanisme keamanan di balik kepraktisan Eloquent.",
          },
        },
      ],
      annotatedExample: {
        title: "Simulasi Fungsi Builder Prepared Statement vs Query Rentan",
        summary: "Membandingkan penyusunan SQL yang salah vs pola parameter binding yang aman.",
        code: `<?php
$inputUser = "' OR '1'='1";

// 1. Pola BERBAHAYA (string digabung langsung)
$queryRentan = "SELECT * FROM users WHERE username = '" . $inputUser . "'";

// 2. Pola AMAN (Prepared Statement memisah template & parameter)
$templateSql = "SELECT * FROM users WHERE username = :username";
$params = ["username" => $inputUser];

echo "Query Rentan:\\n{$queryRentan}\\n\\n";
echo "Prepared Template:\\n{$templateSql}\\n";
echo "Parameter Terpisah: " . json_encode($params);`,
        annotations: [
          {
            line: 5,
            label: "Struktur SQL Berubah!",
            explanation: "Tanda kutip dari input memecah query sehingga OR '1'='1 menjadi logika SQL aktif.",
          },
          {
            line: 8,
            label: "Placeholder :username",
            explanation: "Struktur perintah SQL sudah dikunci sebelum data dimasukkan.",
          },
          {
            line: 9,
            label: "Binding Aman",
            explanation: "Nilai $inputUser dikirim terpisah dalam array $params, mustahil mengubah perintah SQL.",
          },
        ],
      },
      sandboxPreset: {
        title: "Simulasi CRUD In-Memory dengan Pola Prepared Statement",
        description: "Lihat bagaimana fungsi helper mencari atau menambah data memakai parameter terikat.",
        starterCode: `<?php
function buildPrepared(string $sql, array $bindings): array {
    return [
        "template" => $sql,
        "bindings" => $bindings,
        "aman" => true
    ];
}

$insertPlan = buildPrepared(
    "INSERT INTO tasks (title, done) VALUES (:title, :done)",
    ["title" => "Kuasai Prepared Statement", "done" => 0]
);

print_r($insertPlan);
?>`,
      },
      challenge: {
        title: "Tantangan: Ubah Query Rentan Menjadi Placeholder Aman",
        instruction:
          "Ubah variabel $sql agar tidak menyambung $id langsung ke string, melainkan memakai placeholder `:id` -> 'DELETE FROM tasks WHERE id = :id', lalu cetak $sql.",
        starterCode: `<?php
$id = "5 OR 1=1";
// Ubah agar memakai placeholder :id (jangan gabungkan $id ke string SQL!)
$sql = "DELETE FROM tasks WHERE id = " . $id;
echo $sql;
?>`,
        solutionCode: `<?php
$id = "5 OR 1=1";
$sql = "DELETE FROM tasks WHERE id = :id";
$bindings = ["id" => $id];
echo $sql;
?>`,
        hints: [
          "Ganti bagian $id pada string $sql menjadi :id.",
          "Pastikan string $sql persis: DELETE FROM tasks WHERE id = :id",
        ],
        validationMode: "output-exact",
        expectedOutput: "DELETE FROM tasks WHERE id = :id",
        requiredCodePatterns: [{ pattern: ":id", label: "Menggunakan named placeholder :id" }],
        forbiddenCodePatterns: [{ pattern: "\\.\\s*\\$id", label: "Tidak menggabung $id langsung ke string SQL" }],
      },
      quiz: [
        {
          id: "q-03-05-1",
          prompt: "Mengapa Prepared Statement ($pdo->prepare + execute) kebal terhadap SQL Injection?",
          options: [
            "Karena query SQL di-parse dan dikunci strukturnya lebih dulu sebelum nilai parameter dikirim secara terpisah",
            "Karena menghapus semua huruf vokal dari input",
            "Karena mengenkripsi seluruh database setiap detik",
          ],
          correctIndex: 0,
          explanation: "Database tidak pernah menafsirkan isi parameter sebagai perintah SQL baru.",
        },
        {
          id: "q-03-05-2",
          prompt: "Manakah contoh query yang RENTAN terhadap SQL Injection?",
          options: [
            "$pdo->prepare('SELECT * FROM posts WHERE id = :id')",
            "$pdo->query(\"SELECT * FROM posts WHERE id = \" . $_GET['id'])",
            "Task::where('id', $id)->first()",
          ],
          correctIndex: 1,
          explanation: "Menyambung langsung $_GET['id'] ke string SQL membuka celah SQL Injection lebar-lebar.",
        },
        {
          id: "q-03-05-3",
          prompt: "Apakah Eloquent di Laravel (seperti Task::create([...])) sudah menggunakan Prepared Statements di balik layar?",
          options: [
            "Ya, secara otomatis lewat PDO parameter binding",
            "Tidak, kita harus memanggil prepare() manual setiap kali",
            "Hanya untuk query DELETE",
          ],
          correctIndex: 0,
          explanation: "Eloquent dan Query Builder Laravel membangun PDO Prepared Statements otomatis untuk semua operasi standar.",
        },
      ],
      masteryChecklist: [
        "Saya paham bagaimana serangan SQL Injection terjadi saat menggabung string input.",
        "Saya selalu memakai Prepared Statement (:placeholder) di PHP native dan mengerti bahwa Eloquent melakukan hal yang sama.",
      ],
      laravelBridge: {
        topic: "Query Database Aman",
        phpNativeNote: "Di PHP native kamu menulis SQL mentah + prepare() + execute() berulang kali di tiap fitur.",
        phpNativeCode: `$stmt = $pdo->prepare("SELECT * FROM tasks WHERE done = :done");
$stmt->execute(["done" => 0]);
$tasks = $stmt->fetchAll(PDO::FETCH_ASSOC);`,
        laravelNote: "Di Laravel Eloquent, query tetap dikompilasi ke PDO Prepared Statement secara otomatis tapi jauh lebih ekspresif.",
        laravelCode: `$tasks = Task::where('done', false)->get();`,
        whyLaravelBetter: "Lebih singkat dibaca, tetap 100% aman dari SQL Injection, dan hasilnya langsung menjadi Collection objek yang kaya fitur.",
      },
    },
  ],
};
