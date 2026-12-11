"use client";

import { useState } from "react";
import { PhpSandboxPanel } from "@/components/learn/PhpSandboxPanel";

const PRESETS = [
  {
    id: "dasar",
    label: "1. Variabel & Percabangan",
    isLaravel: false,
    showReq: false,
    code: `<?php
$nama = "Dimas";
$totalBelanja = 185000;
$member = true;

if ($totalBelanja >= 150000 && $member) {
    $diskon = 25000;
} else {
    $diskon = 0;
}

$bayar = $totalBelanja - $diskon;
echo "Halo {$nama}, total bayar: Rp " . number_format($bayar, 0, ',', '.');`,
  },
  {
    id: "array",
    label: "2. Array Multidimensi & Filter",
    isLaravel: false,
    showReq: false,
    code: `<?php
$produk = [
    ["nama" => "Buku PHP", "harga" => 65000, "stok" => 4],
    ["nama" => "Kelas Laravel", "harga" => 120000, "stok" => 0],
    ["nama" => "Stiker Dev", "harga" => 15000, "stok" => 20],
];

$tersedia = array_filter($produk, fn($p) => $p["stok"] > 0);

foreach ($tersedia as $item) {
    echo "- {$item['nama']} (Stok: {$item['stok']})\\n";
}`,
  },
  {
    id: "request-xss",
    label: "3. Simulasi Form & Anti-XSS",
    isLaravel: false,
    showReq: true,
    code: `<?php
$method = $_SERVER["REQUEST_METHOD"] ?? "GET";
$cari = trim($_GET["kursus"] ?? "");
$namaPost = trim($_POST["nama"] ?? "");

echo "HTTP Method: {$method}\\n";
echo "Parameter GET kursus: " . htmlspecialchars($cari) . "\\n";

if ($method === "POST") {
    echo "Data POST aman: " . htmlspecialchars($namaPost);
}`,
  },
  {
    id: "oop",
    label: "4. OOP Class & Inheritance",
    isLaravel: false,
    showReq: false,
    code: `<?php
class BaseModel {
    protected string $table = "tasks";
    public function info(): string {
        return "Model terhubung ke tabel '{$this->table}'";
    }
}

class Task extends BaseModel {
    public function __construct(public string $title, public bool $done = false) {}

    public function badge(): string {
        return $this->done ? "[SELESAI]" : "[AKTIF]";
    }
}

$t = new Task("Pahami OOP & Laravel", true);
echo "{$t->badge()} {$t->title} -> {$t->info()}";`,
  },
  {
    id: "laravel",
    label: "5. Simulasi Laravel + Blade",
    isLaravel: true,
    showReq: false,
    code: `<?php
// Buka tab "Simulasi Laravel" di bawah untuk menguji GET /tasks,
// POST /tasks Validation, Eloquent SQL, dan Blade Template secara interaktif!

function validateTask(string $title): string {
    $clean = trim($title);
    if (strlen($clean) < 3) {
        return "422 Validation Error: minimal 3 karakter";
    }
    return "302 Redirect -> Task::create(['title' => '{$clean}'])";
}

echo validateTask("Deploy Aplikasi Laravel ke Vercel");`,
  },
];

export default function PlaygroundPage() {
  const [selectedId, setSelectedId] = useState(PRESETS[0].id);
  const [code, setCode] = useState(PRESETS[0].code);

  const activePreset = PRESETS.find((p) => p.id === selectedId) ?? PRESETS[0];

  const handleSelectPreset = (preset: (typeof PRESETS)[number]) => {
    setSelectedId(preset.id);
    setCode(preset.code);
  };

  return (
    <div className="relative overflow-hidden bg-[#050A32] py-12 lg:py-16">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-1/3 h-[340px] w-[620px] rounded-full opacity-20 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(255,159,63,0.28) 0%, rgba(45,60,180,0.4) 50%, transparent 72%)",
        }}
      />
      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <h1 className="font-display text-3xl font-extrabold tracking-[-0.02em] text-white sm:text-4xl">
              Laboratorium Simulator PHP &amp; Laravel
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-[#B8C0EB]">
              Ubah kode sesukamu, jalankan langsung di browser, dan lacak isi variabel di tab Trace
              Memori atau uji alur Laravel.
            </p>
          </div>
        </div>

        {/* Preset Selector Strip */}
        <div className="mt-6 flex flex-wrap gap-2.5">
          {PRESETS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => handleSelectPreset(p)}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                selectedId === p.id
                  ? "bg-[#EC482C] text-white shadow-[0_8px_20px_rgba(236,72,44,0.32)]"
                  : "border border-[rgba(196,206,255,0.2)] bg-[#0E1352]/80 text-[#B8C0EB] hover:border-white/40 hover:bg-[#181E72] hover:text-white"
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>

        {/* Full Height Sandbox */}
        <div className="mt-6 min-h-[600px]">
          <PhpSandboxPanel
            key={activePreset.id}
            code={code}
            onChangeCode={setCode}
            defaultCode={activePreset.code}
            isLaravelMode={activePreset.isLaravel}
            showRequestControls={activePreset.showReq}
          />
        </div>
      </div>
    </div>
  );
}
