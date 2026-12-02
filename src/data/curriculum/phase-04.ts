import type { Phase } from "@/types/curriculum";

export const phase04: Phase = {
  id: "phase-04",
  slug: "oop-php-dan-composer",
  number: "04",
  title: "OOP PHP Modern & Composer",
  shortTitle: "OOP & Composer",
  tagline: "Jembatan wajib menuju Laravel: kuasai Class, Object, $this, Inheritance, Namespace, dan pola MVC.",
  description:
    "Semua file di Laravel—mulai dari Controller, Model, Request, hingga Migration—adalah Class OOP. Di fase ini kamu membongkar rahasia OOP dan merakit mini-MVC PHP native sendiri sebelum membuka Laravel!",
  imagePath: "/images/phase-04-blueprint.png",
  outcome:
    "Tidak lagi bingung melihat tanda `->`, `$this`, `extends`, `namespace`, `use App\\Models\\Task`, dan alur MVC.",
  prerequisites: "Sudah menguasai Fungsi & Logika PHP dari Fase 02-03.",
  lessons: [
    {
      id: "04-01",
      slug: "class-object-dan-this",
      phaseSlug: "oop-php-dan-composer",
      order: 1,
      title: "Class, Object, Property & Method ($this)",
      subtitle: "Memahami perbedaan cetak biru (Class) dan wujud nyata (Object) serta fungsi $this->.",
      estimatedMinutes: 10,
      whyItMatters:
        "Di Laravel nanti hampir setiap kode dibungkus di dalam `class`. Jika belum mengerti arti `new Task()`, `$task->judul`, dan `$this->...`, kamu akan merasa kode Laravel seperti bahasa asing. Di sini semuanya langsung terang benderang!",
      analogy: {
        title: "Cetakan Kue (Class) vs Kue Matang (Object)",
        body: "**Class** adalah cetakan desain kue (berisi aturan bahan & rasa). Kamu tidak bisa memakan cetakannya! Dengan kata kunci `new`, kamu mencetak **Object** nyata (`$kue1 = new Kue()`, `$kue2 = new Kue()`). Di dalam method cetakan itu, kata `$this` berarti: 'milik kue yang sedang diproses saat ini'.",
      },
      diagram: {
        type: "oop-blueprint",
        title: "Dari 1 Class Menjadi Banyak Object Independen",
        caption: "Setiap object punya ruang memori property-nya sendiri.",
        steps: [
          {
            title: "1. Definisikan Class (Cetak Biru)",
            actor: "class Tugas",
            detail: "Berisi variabel milik objek (Property) dan fungsi milik objek (Method).",
            snippet: "class Tugas {\n  public string $judul;\n  public function label() { ... }\n}",
          },
          {
            title: "2. Buat Object dengan keyword new",
            actor: "$t1 = new Tugas();",
            detail: "Setiap kali menulis `new`, PHP menciptakan salinan objek baru yang terpisah.",
            snippet: '$t1 = new Tugas();\n$t1->judul = "Belajar OOP";',
          },
          {
            title: "3. Akses Diri Sendiri dengan $this->",
            actor: "Di dalam Method Class",
            detail: "$this selalu merujuk ke objek pemanggil ($t1 atau $t2) tanpa salah sasaran.",
            snippet: 'return "Tugas: " . $this->judul;',
          },
        ],
      },
      coreSections: [
        {
          heading: "Kapan Pakai -> vs => ?",
          paragraphs: [
            "Aturan sederhana anti-tertukar: **`=>`** (panah gemuk) HANYA dipakai di **Array** (`['nama' => 'Adi']`) dan `match()`. Sedangkan **`->`** (panah kurus) dipakai untuk mengakses properti atau method milik **Object** (`$user->nama`, `$task->selesaikan()`).",
          ],
          callout: {
            kind: "laravel-bridge",
            title: "Jembatan ke Laravel",
            text: "Saat di Blade Laravel kamu menulis `{{ $task->title }}` atau di Controller menulis `$request->input('name')`, itu bukan fitur khusus Laravel—melainkan sintaks murni Object OOP PHP!",
          },
        },
      ],
      annotatedExample: {
        title: "Membuat Class Produk Pertama & Memanggil Method-nya",
        summary: "Mengamati cara kerja property, method, $this->, dan pembuatan dua object terpisah.",
        code: `<?php
class Produk {
    public string $nama = "";
    public int $harga = 0;

    public function info(): string {
        return "{$this->nama} (Rp {$this->harga})";
    }
}

$p1 = new Produk();
$p1->nama = "Laptop";
$p1->harga = 8500000;

$p2 = new Produk();
$p2->nama = "Mouse";
$p2->harga = 150000;

echo $p1->info() . "\\n";
echo $p2->info();`,
        annotations: [
          {
            line: 2,
            label: "Cetak Biru Class",
            explanation: "Class Produk mendefinisikan struktur data ($nama, $harga) dan perilaku (info()).",
          },
          {
            line: 7,
            label: "Kata Kunci $this",
            explanation: "Saat $p1->info() dipanggil, $this berarti $p1. Saat $p2->info() dipanggil, $this berarti $p2.",
          },
          {
            line: 11,
            label: "Instansiasi Object",
            explanation: "new Produk() menciptakan objek baru di memori dengan panah kurus (->) untuk akses propertinya.",
          },
        ],
      },
      sandboxPreset: {
        title: "Eksperimen Class & Object",
        description: "Tambahkan method baru atau buat objek ke-3 dari class Akun!",
        starterCode: `<?php
class Akun {
    public string $username = "";
    public int $poin = 0;

    public function tambahPoin(int $jumlah): void {
        $this->poin += $jumlah;
    }

    public function ringkasan(): string {
        return "@{$this->username} punya {$this->poin} poin";
    }
}

$user = new Akun();
$user->username = "salsa_dev";
$user->tambahPoin(50);
$user->tambahPoin(25);

echo $user->ringkasan();
?>`,
      },
      challenge: {
        title: "Tantangan: Lengkapi Class Tugas & Method tandaiSelesai()",
        instruction:
          "Tambahkan method `public function tandaiSelesai(): void` di dalam class Tugas yang mengubah `$this->selesai = true;`, lalu panggil pada `$tugas` dan cetak statusnya ('Status: Selesai').",
        starterCode: `<?php
class Tugas {
    public string $judul = "";
    public bool $selesai = false;

    // Buat method tandaiSelesai() di sini

    public function statusTeks(): string {
        return $this->selesai ? "Selesai" : "Belum";
    }
}

$tugas = new Tugas();
$tugas->judul = "Pahami OOP";
$tugas->tandaiSelesai();
echo "Status: " . $tugas->statusTeks();
?>`,
        solutionCode: `<?php
class Tugas {
    public string $judul = "";
    public bool $selesai = false;

    public function tandaiSelesai(): void {
        $this->selesai = true;
    }

    public function statusTeks(): string {
        return $this->selesai ? "Selesai" : "Belum";
    }
}

$tugas = new Tugas();
$tugas->judul = "Pahami OOP";
$tugas->tandaiSelesai();
echo "Status: " . $tugas->statusTeks();
?>`,
        hints: [
          "Di dalam method tandaiSelesai(), tulis: $this->selesai = true;",
        ],
        validationMode: "output-exact",
        expectedOutput: "Status: Selesai",
        requiredCodePatterns: [{ pattern: "\\$this->selesai\\s*=\\s*true", label: "Mengubah $this->selesai menjadi true" }],
      },
      quiz: [
        {
          id: "q-04-01-1",
          prompt: "Apa fungsi kata kunci $this di dalam sebuah method class?",
          options: [
            "Merujuk ke object aktif yang sedang memanggil method tersebut",
            "Membuat variabel global baru",
            "Menghapus seluruh class",
          ],
          correctIndex: 0,
          explanation: "$this selalu mewakili instance object saat ini, sehingga method bisa membaca atau mengubah propertinya sendiri.",
        },
        {
          id: "q-04-01-2",
          prompt: "Bagaimana sintaks yang benar untuk memanggil method info() milik object $mobil?",
          options: ["$mobil=>info()", "$mobil->info()", "$mobil::info()"],
          correctIndex: 1,
          explanation: "Panah tunggal (->) dipakai untuk mengakses properti dan method milik sebuah object.",
        },
        {
          id: "q-04-01-3",
          prompt: "Jika kita menulis $a = new Tugas(); dan $b = new Tugas(); lalu mengubah $a->judul = 'A', apakah $b->judul ikut berubah?",
          options: [
            "Tidak, setiap new menghasilkan object terpisah dengan ruang memori sendiri",
            "Ya, semua object berbagi satu nama yang sama",
            "Error karena tidak boleh bikin dua object",
          ],
          correctIndex: 0,
          explanation: "Class hanya cetakan; setiap object hasil instansiasi (new) berdiri independen.",
        },
      ],
      masteryChecklist: [
        "Saya mengerti perbedaan Class (cetak biru) dan Object (hasil new).",
        "Saya tidak lagi tertukar antara -> (object) dan => (array).",
      ],
    },
    {
      id: "04-02",
      slug: "constructor-dan-encapsulation",
      phaseSlug: "oop-php-dan-composer",
      order: 2,
      title: "Constructor (__construct) & Encapsulation",
      subtitle: "Menginisialisasi data otomatis saat new dan melindungi properti dengan private/public.",
      estimatedMinutes: 10,
      whyItMatters:
        "Mengisi properti object satu per satu (`$p->a = ...; $p->b = ...;`) melelahkan dan rawan lupa. `__construct()` memaksa data wajib diisi saat object lahir. Sementara `private` menjaga agar saldo atau password di object tidak dirusak langsung dari luar!",
      analogy: {
        title: "Formulir Registrasi Otomatis (__construct) & Brankas (private)",
        body: "`__construct` berjalan otomatis tepat di detik kamu menekan `new Rekening('Dina', 100000)`. Sedangkan menjadikan `$saldo` sebagai `private` berarti tidak ada orang luar yang bisa menulis `$rek->saldo = -500000;` sembarangan—mereka wajib lewat pintu resmi method `tarik()` yang memeriksa aturan dulu!",
      },
      diagram: {
        type: "oop-blueprint",
        title: "Hak Akses Visibility: public vs protected vs private",
        caption: "Siapa saja yang boleh membaca atau mengubah sebuah properti/method.",
        steps: [
          {
            title: "public — Terbuka Untuk Semua",
            actor: "Luar Class + Anak + Diri Sendiri",
            detail: "Bisa diakses langsung lewat $obj->properti atau $obj->method().",
            snippet: "public string $nama;",
          },
          {
            title: "protected — Keluarga Turunan Saja",
            actor: "Class Ini + Class Turunan (extends)",
            detail: "Tidak bisa disentuh kode luar, tetapi diwariskan ke child class (sering dipakai di Controller/Model Laravel!).",
            snippet: "protected $table = 'tasks';",
          },
          {
            title: "private — Rahasia Internal Class",
            actor: "Hanya Class Ini Saja",
            detail: "Melindungi data sensitif agar hanya bisa diubah lewat method terkontrol di dalam class tersebut.",
            snippet: "private int $saldo = 0;",
          },
        ],
      },
      coreSections: [
        {
          heading: "Manfaat Constructor & Encapsulation",
          paragraphs: [
            "Dengan `__construct($nama, $saldoAwal)`, kamu yakin 100% setiap object `Rekening` yang lahir selalu dalam kondisi lengkap dan valid sejak baris pertama.",
          ],
          callout: {
            kind: "laravel-bridge",
            title: "Jembatan ke Laravel",
            text: "Di Eloquent Model Laravel kamu akan menulis `protected $fillable = ['title', 'done'];`, dan di Controller kamu akan memakai Constructor Injection (`public function __construct(private TaskService $service)`)! Semua memakai persis aturan visibility dan `__construct` ini.",
          },
        },
      ],
      annotatedExample: {
        title: "Brankas Rekening dengan __construct dan private $saldo",
        summary: "Mencegah nilai saldo menjadi negatif melalui encapsulation.",
        code: `<?php
class Rekening {
    public string $pemilik;
    private int $saldo;

    public function __construct(string $pemilik, int $saldoAwal) {
        $this->pemilik = $pemilik;
        $this->saldo = $saldoAwal >= 0 ? $saldoAwal : 0;
    }

    public function setor(int $jumlah): void {
        if ($jumlah > 0) {
            $this->saldo += $jumlah;
        }
    }

    public function cekSaldo(): int {
        return $this->saldo;
    }
}

$rek = new Rekening("Dewi", 100000);
$rek->setor(50000);
echo "{$rek->pemilik}: Rp " . $rek->cekSaldo();`,
        annotations: [
          {
            line: 4,
            label: "Properti private",
            explanation: "Jika kode luar mencoba menulis $rek->saldo = -999, PHP akan memblokir dengan Error!",
          },
          {
            line: 6,
            label: "Magic Method __construct",
            explanation: "Dipanggil otomatis oleh PHP tepat saat new Rekening('Dewi', 100000) dijalankan.",
          },
          {
            line: 17,
            label: "Getter Terkontrol",
            explanation: "Kode luar membaca saldo lewat method public cekSaldo() dengan aman.",
          },
        ],
      },
      sandboxPreset: {
        title: "Coba Proteksi private & __construct",
        description: "Jalankan kode ini, lalu coba buka komentar baris $rek->saldo untuk melihat proteksi private beraksi!",
        starterCode: `<?php
class Dompet {
    private int $saldo;

    public function __construct(int $awal) {
        $this->saldo = $awal;
    }

    public function belanja(int $harga): string {
        if ($harga > $this->saldo) {
            return "Saldo tidak cukup!";
        }
        $this->saldo -= $harga;
        return "Berhasil bayar. Sisa: {$this->saldo}";
    }
}

$d = new Dompet(50000);
// $d->saldo = 999999; // <-- jika diaktifkan akan ditolak karena private!
echo $d->belanja(20000) . "\\n";
echo $d->belanja(40000);
?>`,
      },
      challenge: {
        title: "Tantangan: Buat Class Mahasiswa dengan __construct",
        instruction:
          "Lengkapi `__construct(string $nama, string $jurusan)` pada class Mahasiswa agar menyimpan nilai ke `$this->nama` dan `$this->jurusan`, lalu cetak 'Fajar - Informatika'.",
        starterCode: `<?php
class Mahasiswa {
    public string $nama = "";
    public string $jurusan = "";

    // Tulis __construct di sini

    public function profil(): string {
        return "{$this->nama} - {$this->jurusan}";
    }
}

$m = new Mahasiswa("Fajar", "Informatika");
echo $m->profil();
?>`,
        solutionCode: `<?php
class Mahasiswa {
    public string $nama = "";
    public string $jurusan = "";

    public function __construct(string $nama, string $jurusan) {
        $this->nama = $nama;
        $this->jurusan = $jurusan;
    }

    public function profil(): string {
        return "{$this->nama} - {$this->jurusan}";
    }
}

$m = new Mahasiswa("Fajar", "Informatika");
echo $m->profil();
?>`,
        hints: [
          "Tulis: public function __construct(string $nama, string $jurusan) { ... }",
          "Isi di dalamnya: $this->nama = $nama; dan $this->jurusan = $jurusan;",
        ],
        validationMode: "output-exact",
        expectedOutput: "Fajar - Informatika",
        requiredCodePatterns: [{ pattern: "function\\s+__construct", label: "Mendefinisikan __construct" }],
      },
      quiz: [
        {
          id: "q-04-02-1",
          prompt: "Kapan method __construct() dijalankan oleh PHP?",
          options: [
            "Otomatis tepat saat keyword new ClassName(...) dieksekusi",
            "Hanya jika dipanggil manual $obj->__construct()",
            "Saat aplikasi ditutup",
          ],
          correctIndex: 0,
          explanation: "Constructor adalah penginisialisasi otomatis saat object pertama kali dibuat.",
        },
        {
          id: "q-04-02-2",
          prompt: "Apa arti properti yang diberi tanda protected $table = 'users'; pada Model Laravel?",
          options: [
            "Properti tersebut hanya bisa diakses oleh class itu sendiri dan class turunannya (extends)",
            "Properti bisa diubah siapa saja dari luar class",
            "Properti terhapus setelah 1 detik",
          ],
          correctIndex: 0,
          explanation: "protected membatasi akses dari luar class, tetapi mewariskannya ke child class seperti User extends Model.",
        },
        {
          id: "q-04-02-3",
          prompt: "Mengapa kita membungkus properti $saldo menjadi private dan mengubahnya lewat method setor()?",
          options: [
            "Agar perubahan data selalu melewati aturan validasi terlebih dahulu (Encapsulation)",
            "Agar kode lebih panjang",
            "Karena PHP tidak mendukung public untuk angka",
          ],
          correctIndex: 0,
          explanation: "Encapsulation melindungi integritas data object dari modifikasi liar.",
        },
      ],
      masteryChecklist: [
        "Saya bisa membuat __construct() untuk memastikan object lahir dengan data lengkap.",
        "Saya memahami beda public, protected, dan private.",
      ],
    },
    {
      id: "04-03",
      slug: "inheritance-dan-interface",
      phaseSlug: "oop-php-dan-composer",
      order: 3,
      title: "Inheritance (extends) & Interface",
      subtitle: "Mengapa Controller dan Model di Laravel selalu menulis 'extends Controller' & 'extends Model'.",
      estimatedMinutes: 10,
      whyItMatters:
        "Di Laravel nanti kamu hampir tidak pernah membuat fitur database atau HTTP response dari nol—kamu cukup menulis `class Task extends Model` dan tiba-tiba class-mu bisa `Task::all()` dan `->save()`! Rahasianya ada pada **Inheritance (`extends`)**.",
      analogy: {
        title: "Mewarisi Kemampuan Induk (extends) & Kontrak Kerja (interface)",
        body: "**Inheritance (`extends`)** seperti kendaraan dasar (punya roda, klakson, rem) yang diwariskan ke `MobilListrik extends Kendaraan`: MobilListrik langsung bisa jalan dan membunyikan klakson tanpa membuat ulang sistem rem, cukup menambahkan fitur baterainya. **Interface** adalah surat kontrak: siapa pun yang meneken `implements MetodeBayar` wajib punya method `bayar()`.",
      },
      diagram: {
        type: "oop-blueprint",
        title: "Pewarisan Class Induk ke Class Anak",
        caption: "Class anak otomatis memiliki semua method public/protected milik induknya.",
        steps: [
          {
            title: "Parent Class (Induk)",
            actor: "class BaseModel",
            detail: "Menyimpan fitur umum seperti tabel, timestamp, atau helper JSON agar tidak ditulis ulang di banyak tempat.",
            snippet: "class BaseModel { public function json() { ... } }",
          },
          {
            title: "Child Class (extends)",
            actor: "class Task extends BaseModel",
            detail: "Task mewarisi method json() dari BaseModel sekaligus punya method spesifik miliknya sendiri.",
            snippet: "$t = new Task(); $t->json(); // Berhasil!",
          },
          {
            title: "Override & Interface",
            actor: "Kustomisasi + Kontrak",
            detail: "Anak boleh menimpa method induk sesuai kebutuhan, sedangkan interface menjamin konsistensi nama method.",
            snippet: "interface Notifikasi { public function kirim(); }",
          },
        ],
      },
      coreSections: [
        {
          heading: "Rahasia 'Sihir' Laravel Terbongkar!",
          paragraphs: [
            "Pernah bertanya kenapa `class TaskController extends Controller` atau `class Task extends Model` bisa langsung punya puluhan method canggih padahal file-nya baru 10 baris? Karena `Model` milik Laravel sudah menuliskan ribuan baris logika query & PDO di class induknya, lalu class `Task` kamu mewarisi semuanya lewat satu kata: `extends`!",
          ],
          callout: {
            kind: "laravel-bridge",
            title: "Jembatan ke Laravel",
            text: "Setiap Model (`extends Model`), Controller (`extends Controller`), dan Migration (`extends Migration`) di Laravel memanfaatkan Inheritance agar kode aplikasimu tetap ringkas dan bersih.",
          },
        },
      ],
      annotatedExample: {
        title: "Simulasi BaseModel yang Diwarisi oleh Class Task",
        summary: "Melihat langsung bagaimana child class menggunakan method milik parent class.",
        code: `<?php
class BaseModel {
    protected string $table = "";

    public function infoTabel(): string {
        return "Terhubung ke tabel: " . $this->table;
    }
}

class Task extends BaseModel {
    public function __construct(public string $judul) {
        $this->table = "tasks";
    }
}

$task = new Task("Belajar Laravel");
echo $task->judul . " -> " . $task->infoTabel();`,
        annotations: [
          {
            line: 5,
            label: "Method Induk",
            explanation: "infoTabel() hanya ditulis satu kali di BaseModel.",
          },
          {
            line: 10,
            label: "Kata Kunci extends",
            explanation: "Task mewarisi $table dan infoTabel() dari BaseModel.",
          },
          {
            line: 17,
            label: "Pemakaian Fitur Warisan",
            explanation: "Objek $task langsung bisa memanggil $task->infoTabel() meski tidak ditulis di dalam class Task!",
          },
        ],
      },
      sandboxPreset: {
        title: "Uji Inheritance Class Induk & Anak",
        description: "Tambahkan class turunan baru (misal class User extends BaseModel) dan uji method warisannya.",
        starterCode: `<?php
class Notifikasi {
    protected string $pengirim = "Sistem GotoDev";

    public function header(): string {
        return "[{$this->pengirim}]";
    }
}

class EmailNotif extends Notifikasi {
    public function kirim(string $pesan): string {
        return $this->header() . " Email: " . $pesan;
    }
}

$notif = new EmailNotif();
echo $notif->kirim("Selamat, Fase 04 hampir selesai!");
?>`,
      },
      challenge: {
        title: "Tantangan: Warisi Method dari BaseController",
        instruction:
          "Buat `class TaskController extends BaseController` yang mewarisi method `render($view)`. Tambahkan method `index()` di `TaskController` yang mengembalikan `$this->render('tasks.index')`, lalu cetak hasilnya ('Render view: tasks.index').",
        starterCode: `<?php
class BaseController {
    protected function render(string $view): string {
        return "Render view: {$view}";
    }
}

// Buat class TaskController extends BaseController dengan method index()

$ctrl = new TaskController();
echo $ctrl->index();
?>`,
        solutionCode: `<?php
class BaseController {
    protected function render(string $view): string {
        return "Render view: {$view}";
    }
}

class TaskController extends BaseController {
    public function index(): string {
        return $this->render("tasks.index");
    }
}

$ctrl = new TaskController();
echo $ctrl->index();
?>`,
        hints: [
          "Tulis: class TaskController extends BaseController { ... }",
          "Di dalam index(), kembalikan $this->render('tasks.index');",
        ],
        validationMode: "output-exact",
        expectedOutput: "Render view: tasks.index",
        requiredCodePatterns: [{ pattern: "extends\\s+BaseController", label: "Mewarisi BaseController dengan extends" }],
      },
      quiz: [
        {
          id: "q-04-03-1",
          prompt: "Mengapa di Laravel kita menulis class Task extends Model?",
          options: [
            "Agar class Task otomatis mewarisi seluruh kemampuan query database dari class Model milik Laravel",
            "Agar nama file boleh disingkat",
            "Karena wajib di semua file HTML",
          ],
          correctIndex: 0,
          explanation: "extends memberikan akses langsung ke method milik parent class seperti get(), find(), save().",
        },
        {
          id: "q-04-03-2",
          prompt: "Dari dalam child class, apakah method yang bertanda protected milik parent class boleh dipanggil lewat $this->...?",
          options: ["Boleh!", "Tidak boleh, harus public", "Hanya jika memakai static"],
          correctIndex: 0,
          explanation: "Hak akses protected memang sengaja dibuat agar bisa dipakai oleh class sendiri dan keturunannya.",
        },
        {
          id: "q-04-03-3",
          prompt: "Apa kegunaan utama sebuah Interface?",
          options: [
            "Menetapkan daftar method wajib yang harus diimplementasikan oleh class yang menekennya",
            "Menyimpan data CSS halaman",
            "Menjalankan perulangan for",
          ],
          correctIndex: 0,
          explanation: "Interface bertindak sebagai kontrak perilaku agar beberapa class berbeda bisa dipakai secara seragam.",
        },
      ],
      masteryChecklist: [
        "Saya paham kenapa menulis `extends Model` atau `extends Controller` memberi banyak fitur siap pakai.",
        "Saya mengerti peran Interface sebagai kontrak antar-komponen kode.",
      ],
    },
    {
      id: "04-04",
      slug: "namespace-psr4-dan-composer",
      phaseSlug: "oop-php-dan-composer",
      order: 4,
      title: "Namespace, Autoloading PSR-4 & Composer",
      subtitle: "Membaca arti 'namespace App\\Http\\Controllers;' dan 'use App\\Models\\Task;' tanpa bingung.",
      estimatedMinutes: 9,
      whyItMatters:
        "Di proyek kecil, kita menulis `require 'User.php';` satu per satu. Di proyek Laravel yang punya ratusan file, melakukan `require` manual akan menjadi mimpi buruk, dan dua class bisa bentrok jika sama-sama bernama `User`. **Namespace + Composer Autoload PSR-4** membereskan dua masalah ini sekaligus!",
      analogy: {
        title: "Alamat Lengkap Jalan (Namespace) & Kurir Otomatis (Composer)",
        body: "Di satu negara bisa ada dua orang bernama Budi, tapi alamat rumahnya pasti unik (`App\\Models\\User` vs `App\\Services\\User`). Itu **Namespace**. Sedangkan **Composer PSR-4** seperti kurir cerdas: begitu kamu memanggil `use App\\Models\\Task;`, Composer otomatis tahu persis bahwa file-nya berada di folder `app/Models/Task.php` dan langsung memuatnya tanpa perlu kamu tulis `require` manual!",
      },
      diagram: {
        type: "oop-blueprint",
        title: "Peta Terjemahan Namespace ke Lokasi Folder (PSR-4)",
        caption: "Aturan baku di composer.json Laravel: 'App\\\\' => 'app/'.",
        steps: [
          {
            title: "1. Deklarasi Alamat (namespace)",
            actor: "Baris Pertama File PHP",
            detail: "Mencocokkan lokasi folder tempat file ini tinggal.",
            snippet: "namespace App\\Http\\Controllers;",
          },
          {
            title: "2. Pemetaan PSR-4 oleh Composer",
            actor: "vendor/autoload.php",
            detail: "App\\Http\\Controllers\\TaskController otomatis dicari di app/Http/Controllers/TaskController.php!",
            snippet: '"autoload": { "psr-4": { "App\\\\": "app/" } }',
          },
          {
            title: "3. Impor Class Lain dengan use",
            actor: "Panggil dari File Lain",
            detail: "Cukup tulis use di atas, lalu langsung tulis new Task() tanpa bentrok dan tanpa require manual.",
            snippet: "use App\\Models\\Task;\n$tasks = Task::all();",
          },
        ],
      },
      coreSections: [
        {
          heading: "Composer: Manajer Paket & Otak Autoloading PHP",
          paragraphs: [
            "Sama seperti JavaScript punya `npm` dan `package.json`, PHP punya **Composer** dan `composer.json`. Saat kamu menjalankan `composer create-project laravel/laravel`, Composer mengunduh paket Laravel ke folder `vendor/` dan membuatkan file sakti `vendor/autoload.php` yang memuat class apa pun otomatis saat dibutuhkan.",
          ],
          callout: {
            kind: "laravel-bridge",
            title: "Jembatan ke Laravel",
            text: "Jika nanti di Laravel kamu melihat error `Class 'App\\Http\\Controllers\\Task' not found`, sekarang kamu langsung tahu penyebabnya: antara lupa menulis `use App\\Models\\Task;` di atas file, atau nama file/namespace tidak cocok huruf besar-kecilnya!",
          },
        },
      ],
      annotatedExample: {
        title: "Membaca File Controller Laravel Berbasis PSR-4",
        summary: "Menguraikan arti namespace, use, dan struktur folder PSR-4.",
        code: `<?php
// Lokasi file ini: app/Http/Controllers/TaskController.php
namespace App\\Http\\Controllers;

use App\\Models\\Task;

class TaskController {
    public function ringkasan(): string {
        return "Controller di namespace App\\\\Http\\\\Controllers memanggil Model Task";
    }
}

$ctrl = new TaskController();
echo $ctrl->ringkasan();`,
        annotations: [
          {
            line: 3,
            label: "Alamat Namespace",
            explanation: "Mencerminkan folder app/Http/Controllers di proyek Laravel.",
          },
          {
            line: 5,
            label: "Impor via use",
            explanation: "Memberi tahu PHP bahwa kata 'Task' di file ini merujuk ke App\\Models\\Task.",
          },
        ],
      },
      sandboxPreset: {
        title: "Simulasi Penerjemah PSR-4 Namespace -> Path File",
        description: "Uji bagaimana fungsi PHP menerjemahkan nama namespace menjadi lokasi file nyata.",
        starterCode: `<?php
function psr4ToPath(string $fullClass): string {
    // Aturan Laravel: prefix "App\\" dipetakan ke folder "app/"
    $relatif = str_replace("App\\\\", "app/", $fullClass);
    return str_replace("\\\\", "/", $relatif) . ".php";
}

echo psr4ToPath("App\\\\Models\\\\Task") . "\\n";
echo psr4ToPath("App\\\\Http\\\\Controllers\\\\TaskController");
?>`,
      },
      challenge: {
        title: "Tantangan: Terjemahkan Namespace ke Path File PSR-4",
        instruction:
          "Lengkapi fungsi `terjemahNamespace($ns)` dengan `str_replace` agar mengubah `'App\\Services\\Invoice'` menjadi `'app/Services/Invoice.php'` dan mencetaknya.",
        starterCode: `<?php
function terjemahNamespace(string $ns): string {
    // Ganti "App\\" menjadi "app/" lalu sisa "\\" menjadi "/" dan akhiri ".php"
    return $ns;
}

echo terjemahNamespace("App\\\\Services\\\\Invoice");
?>`,
        solutionCode: `<?php
function terjemahNamespace(string $ns): string {
    $step1 = str_replace("App\\\\", "app/", $ns);
    $step2 = str_replace("\\\\", "/", $step1);
    return $step2 . ".php";
}

echo terjemahNamespace("App\\\\Services\\\\Invoice");
?>`,
        hints: [
          "Gunakan str_replace(\"App\\\\\", \"app/\", $ns) lalu ganti sisa backslash dengan / dan tambah \".php\".",
        ],
        validationMode: "output-exact",
        expectedOutput: "app/Services/Invoice.php",
        requiredCodePatterns: [{ pattern: "str_replace", label: "Menggunakan str_replace untuk konversi path" }],
      },
      quiz: [
        {
          id: "q-04-04-1",
          prompt: "Berdasarkan aturan PSR-4 Laravel ('App\\\\' => 'app/'), di manakah file dengan namespace `App\\Models` dan class `Order` harus disimpan?",
          options: [
            "app/Models/Order.php",
            "public/Order.php",
            "routes/models/order.html",
          ],
          correctIndex: 0,
          explanation: "App\\ menjadi app/, Models menjadi Models/, dan nama class Order menjadi Order.php.",
        },
        {
          id: "q-04-04-2",
          prompt: "Apa tugas utama perintah `use App\\Models\\Task;` di bagian atas file PHP?",
          options: [
            "Menghapus file Task.php",
            "Mengimpor alamat class lengkap agar bisa langsung dipanggil dengan nama pendek `Task`",
            "Membuat tabel di MySQL",
          ],
          correctIndex: 1,
          explanation: "Statement `use` membuat alias nama pendek class dari namespace tertentu.",
        },
        {
          id: "q-04-04-3",
          prompt: "Apa fungsi utama Composer dalam ekosistem PHP modern dan Laravel?",
          options: [
            "Mengelola paket library pihak ketiga sekaligus menghasilkan autoloader PSR-4 otomatis",
            "Menggantikan browser Chrome",
            "Menulis CSS responsif",
          ],
          correctIndex: 0,
          explanation: "Composer adalah dependency manager dan penyedia autoloader standar di PHP.",
        },
      ],
      masteryChecklist: [
        "Saya tahu bahwa `namespace` dan `use` memetakan lokasi folder class secara teratur (PSR-4).",
        "Saya mengerti fungsi Composer dan `vendor/autoload.php`.",
      ],
    },
    {
      id: "04-05",
      slug: "mini-mvc-dengan-php-native",
      phaseSlug: "oop-php-dan-composer",
      order: 5,
      title: "Merakit Mini-MVC dengan PHP Native",
      subtitle: "Memahami arsitektur Model-View-Controller dari akarnya sebelum menyentuh Laravel.",
      estimatedMinutes: 12,
      whyItMatters:
        "Banyak orang hafal mengetik `make:model` dan `make:controller` di Laravel tanpa tahu kenapa ketiganya dipisah! Dengan merakit arsitektur MVC mini dalam satu file PHP murni di sini, saat masuk Fase 05 kamu akan tersenyum karena Laravel melakukan hal yang persis sama dengan skala lebih rapi.",
      analogy: {
        title: "Restoran Terstruktur: Resepsionis (Router), Manajer (Controller), Gudang (Model), Koki Plating (View)",
        body: "Di file PHP berantakan (spaghetti code), HTML, SQL, dan logika `if` tercampur di satu file. Pola **MVC** membagi tugas:\n- **Router**: menerima alamat URL (`/tasks`) dan memanggil Controller yang tepat.\n- **Model**: satu-satunya yang mengurus data/database.\n- **View**: murni tugasnya menampilkan HTML bersih.\n- **Controller**: koordinator tengah yang meminta data ke Model lalu melemparnya ke View!",
      },
      diagram: {
        type: "mvc-flow",
        title: "Alur Lengkap Pola MVC (Model - View - Controller)",
        caption: "Satu garis lurus perjalanan request sebelum masuk ke Laravel.",
        steps: [
          {
            title: "1. Router Memeriksa URL",
            actor: "Router",
            detail: "Jika path adalah '/tasks', arahkan ke TaskController->index(). Jika '/about', arahkan ke PageController.",
            snippet: 'match ($uri) { "/tasks" => $ctrl->index() }',
          },
          {
            title: "2. Controller Meminta Data ke Model",
            actor: "TaskController",
            detail: "Controller tidak menulis SQL langsung; ia meminta daftar data dari TaskModel.",
            snippet: "$tasks = $this->model->all();",
          },
          {
            title: "3. Model Mengembalikan Data",
            actor: "TaskModel",
            detail: "Model mengambil data (dari database/array) dan mengembalikannya ke Controller.",
            snippet: "return [['judul' => 'Belajar MVC']];",
          },
          {
            title: "4. Controller Mengirim Data ke View",
            actor: "TaskView",
            detail: "View menerima $tasks, merendernya jadi HTML aman, lalu mengirim hasil akhir ke browser!",
            snippet: 'return "<ul><li>" . htmlspecialchars($t) . "</li></ul>";',
          },
        ],
      },
      coreSections: [
        {
          heading: "Selamat! Kamu Sudah Siap 100% Masuk ke Laravel",
          paragraphs: [
            "Setelah mengerti pemisahan Router -> Controller -> Model -> View di PHP native, seluruh folder proyek Laravel (`routes/web.php`, `app/Http/Controllers`, `app/Models`, `resources/views`) sudah tidak punya misteri lagi bagi kamu!",
          ],
          callout: {
            kind: "laravel-bridge",
            title: "Jembatan Langsung ke Fase 05",
            text: "Di Fase 05, kita hanya mengganti router `match()` manual ini dengan `Route::get(...)`, `TaskModel` manual dengan `Eloquent Model`, dan `View` manual dengan `Blade Template`!",
          },
        },
      ],
      annotatedExample: {
        title: "Arsitektur Mini-MVC Utuh dalam PHP Murni",
        summary: "Melihat Model, View, Controller, dan Router bekerja sama secara bersih.",
        code: `<?php
// 1. MODEL (Pengurus Data)
class TaskModel {
    public function all(): array {
        return ["Pahami PHP Dasar", "Rakit Mini MVC", "Masuk ke Laravel"];
    }
}

// 2. VIEW (Pengurus Tampilan HTML)
class TaskView {
    public function render(array $items): string {
        $html = "<ul>\\n";
        foreach ($items as $item) {
            $html .= "  <li>" . htmlspecialchars($item) . "</li>\\n";
        }
        return $html . "</ul>";
    }
}

// 3. CONTROLLER (Koordinator)
class TaskController {
    public function index(): string {
        $model = new TaskModel();
        $data = $model->all();
        $view = new TaskView();
        return $view->render($data);
    }
}

// 4. ROUTER SEDERHANA
$uri = "/tasks";
echo match ($uri) {
    "/tasks" => (new TaskController())->index(),
    default => "404 Not Found",
};`,
        annotations: [
          {
            line: 3,
            label: "Layer Model",
            explanation: "Hanya tahu soal data, tidak pernah mencetak tag HTML.",
          },
          {
            line: 10,
            label: "Layer View",
            explanation: "Hanya bertugas menyusun HTML aman dari data yang diberikan.",
          },
          {
            line: 21,
            label: "Layer Controller",
            explanation: "Menjembatani Model dan View agar keduanya tetap terpisah rapi.",
          },
          {
            line: 31,
            label: "Layer Router",
            explanation: "Mencocokkan alamat URL dengan method Controller yang sesuai.",
          },
        ],
      },
      sandboxPreset: {
        title: "Jalankan & Modifikasi Mini-MVC",
        description: "Coba ubah $uri menjadi '/profil' atau tambahkan route baru di match()!",
        starterCode: `<?php
class HomeController {
    public function index(): string {
        return "<h1>Beranda GotoDev</h1>";
    }
    public function about(): string {
        return "<h1>Tentang Kurikulum MVC</h1>";
    }
}

$uri = "/about";
$controller = new HomeController();

echo match ($uri) {
    "/" => $controller->index(),
    "/about" => $controller->about(),
    default => "<h1>404 Halaman Tidak Ada</h1>",
};
?>`,
      },
      challenge: {
        title: "Tantangan: Tambah Route /kursus ke Mini-MVC",
        instruction:
          "Tambahkan method `kursus(): string` pada `PageController` yang mengembalikan `'Daftar Kursus PHP'`, dan daftarkan `'/kursus'` di `match ($uri)` agar saat `$uri = '/kursus'` outputnya persis 'Daftar Kursus PHP'.",
        starterCode: `<?php
class PageController {
    public function home(): string {
        return "Beranda";
    }
    // Tambahkan method kursus() di sini
}

$uri = "/kursus";
$ctrl = new PageController();

echo match ($uri) {
    "/" => $ctrl->home(),
    // Daftarkan route "/kursus" di sini
    default => "404",
};
?>`,
        solutionCode: `<?php
class PageController {
    public function home(): string {
        return "Beranda";
    }
    public function kursus(): string {
        return "Daftar Kursus PHP";
    }
}

$uri = "/kursus";
$ctrl = new PageController();

echo match ($uri) {
    "/" => $ctrl->home(),
    "/kursus" => $ctrl->kursus(),
    default => "404",
};
?>`,
        hints: [
          "Tambahkan public function kursus(): string { return 'Daftar Kursus PHP'; }",
          "Tambahkan \"/kursus\" => $ctrl->kursus(), di dalam match ($uri).",
        ],
        validationMode: "output-exact",
        expectedOutput: "Daftar Kursus PHP",
        requiredCodePatterns: [{ pattern: "function\\s+kursus", label: "Membuat method kursus() di Controller" }],
      },
      quiz: [
        {
          id: "q-04-05-1",
          prompt: "Dalam arsitektur MVC, komponen mana yang bertugas mengambil data dari database lalu menyerahkannya ke Controller?",
          options: ["View", "Model", "CSS"],
          correctIndex: 1,
          explanation: "Model menangani data dan logika bisnis terkait database.",
        },
        {
          id: "q-04-05-2",
          prompt: "Apa tanggung jawab utama seorang Controller?",
          options: [
            "Menerima request, meminta/menyimpan data lewat Model, lalu mengembalikan View/Response",
            "Menulis styling warna tombol",
            "Menggantikan web server Apache/Nginx",
          ],
          correctIndex: 0,
          explanation: "Controller bertindak sebagai pengatur lalu lintas antara Request, Model, dan View.",
        },
        {
          id: "q-04-05-3",
          prompt: "Mengapa kita memisahkan file Model, View, dan Controller daripada menulis semuanya dalam 1 file PHP?",
          options: [
            "Agar proyek mudah dirawat, diuji, dan tim bisa bekerja tanpa saling menimpa kode tampilan vs query SQL",
            "Karena PHP tidak bisa membaca file lebih dari 20 baris",
            "Supaya file tidak butuh titik koma",
          ],
          correctIndex: 0,
          explanation: "Separation of Concerns menjaga proyek tetap rapi saat fiturnya berkembang besar.",
        },
      ],
      masteryChecklist: [
        "Saya mengerti peran Router, Controller, Model, dan View dalam pola MVC.",
        "Saya siap melangkah ke Laravel dan membandingkannya dengan PHP native.",
      ],
      laravelBridge: {
        topic: "Mini-MVC PHP vs MVC Laravel",
        phpNativeNote: "Di PHP native kamu membangun Router match() dan instansiasi class Controller/View secara manual.",
        phpNativeCode: `echo match ($uri) {
    "/tasks" => (new TaskController())->index(),
};`,
        laravelNote: "Di Laravel, satu baris route di routes/web.php langsung menghubungkan URL ke Controller + Blade View.",
        laravelCode: `Route::get('/tasks', [TaskController::class, 'index']);`,
        whyLaravelBetter: "Laravel sudah menyediakan router cepat, dependency injection otomatis, dan Blade engine tanpa merakit ulang infrastruktur MVC.",
      },
    },
  ],
};
