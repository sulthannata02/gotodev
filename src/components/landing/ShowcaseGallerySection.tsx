"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, ChevronLeft, ChevronRight, Play } from "lucide-react";
import { LARAVEL_BRIDGE_CATALOG } from "@/data/curriculum";
import { executePhp } from "@/lib/php-engine";
import { simulateLaravelFlow } from "@/lib/php-engine/laravel-simulator";

const SLIDES = [
  {
    id: "php-trace",
    title: "Simulator PHP & Trace Memori",
    badge: "Fase 01–04",
    description:
      "Bukan sekadar melihat hasil akhir—kamu bisa menjalankan kode PHP langsung di browser dan melacak isi setiap variabel baris demi baris tanpa perlu install server lokal.",
    focus: "Variabel, Array Asosiatif, Kondisi, Loop & Fungsi",
    target: "Paham alur memori PHP sebelum menyentuh framework",
    ctaHref: "/playground",
    ctaLabel: "Buka Simulator PHP",
  },
  {
    id: "bridge-laravel",
    title: "Jembatan PHP Native ke Laravel",
    badge: "Fase 03–05",
    description:
      "Setiap fitur Laravel selalu dibandingkan berdampingan dengan padanan PHP murninya. Kamu tidak akan pernah menganggap Laravel sebagai 'sihir hitam' lagi.",
    focus: "Route vs Request URI · Blade vs htmlspecialchars · Eloquent vs PDO",
    target: "Mengerti alasan teknis arsitektur Laravel",
    ctaHref: "/kurikulum#jembatan",
    ctaLabel: "Pelajari Perbandingan",
  },
  {
    id: "taskflow-flow",
    title: "Alur Aplikasi CRUD TaskFlow",
    badge: "Fase 05 Capstone",
    description:
      "Simulasikan bagaimana HTTP POST bergerak melewati Middleware @csrf, validasi Controller, Eloquent ORM Prepared Statement, hingga dirender aman oleh Blade.",
    focus: "Routing, Validation, Eloquent SQL, Blade Rendering",
    target: "Siap membangun proyek CRUD Laravel mandiri",
    ctaHref: "/belajar/laravel-mastery/capstone-crud-laravel-taskflow",
    ctaLabel: "Buka Blueprint Capstone",
  },
];

const DEMO_PHP_CODE = `<?php
$harga = 75000;
$jumlah = 2;
$total = $harga * $jumlah;

if ($total >= 100000) {
    $diskon = 15000;
    $bayar = $total - $diskon;
    echo "Total bayar: Rp " . number_format($bayar, 0, ',', '.');
}`;

export function ShowcaseGallerySection() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [phpDemoResult, setPhpDemoResult] = useState(() => executePhp(DEMO_PHP_CODE));
  const [bridgeIndex, setBridgeIndex] = useState(0);
  const [laravelSimStep, setLaravelSimStep] = useState(() =>
    simulateLaravelFlow({
      method: "POST",
      path: "/tasks",
      newTitle: "Deploy Proyek Laravel ke Vercel",
      newPriority: "tinggi",
    })
  );

  const slide = SLIDES[activeSlide];
  const currentBridge = LARAVEL_BRIDGE_CATALOG[bridgeIndex];

  const cycleSlide = (dir: -1 | 1) => {
    setActiveSlide((prev) => (prev + dir + SLIDES.length) % SLIDES.length);
  };

  return (
    <section className="bg-[#050A32] py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Header matching frame 00:03-00:05 */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-start">
          <h2 className="font-display text-4xl font-bold leading-[1.08] tracking-[-0.02em] text-white sm:text-5xl">
            Studio Praktik
            <br />
            &amp; Bedah Kode
          </h2>

          <div className="flex items-center gap-4 pt-2 md:w-80 lg:w-96">
            <div className="h-px flex-1 bg-[rgba(196,206,255,0.2)]" />
            <span className="inline-flex items-center gap-2 text-xs font-medium text-[#B8C0EB]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#EC482C]" />
              Laboratorium Interaktif
            </span>
          </div>
        </div>

        <p className="mt-6 max-w-3xl text-base leading-relaxed text-[#B8C0EB]">
          Belajar coding tidak cukup hanya membaca teori. Coba langsung tiga mode latihan interaktif
          yang terintegrasi di dalam setiap bab GotoDev.
        </p>

        {/* Asymmetric Overlapping Composition */}
        <div className="relative mt-14 lg:min-h-[450px]">
          {/* Base Right Indigo Panel */}
          <div className="min-w-0 bg-[#181E72] p-6 shadow-[0_24px_64px_rgba(2,5,28,0.62)] sm:p-10 lg:ml-[18%] lg:min-h-[440px] lg:pl-[38%] lg:pr-12 lg:py-12">
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="font-display text-2xl font-bold text-white">{slide.title}</h3>
              <span className="shrink-0 text-xs font-semibold tabular-nums text-[#FF9F3F]">
                0{activeSlide + 1} / 0{SLIDES.length}
              </span>
            </div>

            <div className="my-5 h-px w-full bg-[rgba(196,206,255,0.16)]" />

            <div className="space-y-4 text-sm">
              <div>
                <p className="font-semibold text-[#FF9F3F]">Deskripsi</p>
                <p className="mt-1 leading-relaxed text-[#D6DCFA]">{slide.description}</p>
              </div>

              <div>
                <p className="font-semibold text-[#FF9F3F]">Fokus Materi</p>
                <p className="mt-1 text-[#B8C0EB]">{slide.focus}</p>
              </div>

              <div>
                <p className="font-semibold text-[#FF9F3F]">Target Paham</p>
                <p className="mt-1 text-[#B8C0EB]">{slide.target}</p>
              </div>
            </div>

            <div className="mt-8">
              <Link
                href={slide.ctaHref}
                className="inline-flex items-center gap-2 bg-[#EC482C] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#F7593D]"
              >
                <span>{slide.ctaLabel}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Left Overlapping Interactive Preview Window */}
          <div className="relative mt-6 flex min-w-0 max-w-full flex-col justify-between overflow-hidden border border-[rgba(196,206,255,0.2)] bg-[#080E42] shadow-[0_28px_68px_rgba(2,4,24,0.82)] lg:absolute lg:left-0 lg:top-8 lg:bottom-8 lg:mt-0 lg:w-[50%]">
            {/* Top Coral Square Arrow Control + Slide Header */}
            <div className="flex items-center justify-between border-b border-[rgba(196,206,255,0.14)] pr-4">
              <div className="flex items-center">
                <button
                  type="button"
                  onClick={() => cycleSlide(-1)}
                  aria-label="Pratinjau sebelumnya"
                  className="bg-[#EC482C] p-3.5 text-white transition-colors hover:bg-[#F7593D]"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => cycleSlide(1)}
                  aria-label="Pratinjau berikutnya"
                  className="border-r border-[rgba(196,206,255,0.14)] bg-[#141A64] p-3.5 text-white transition-colors hover:bg-[#EC482C]"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
                <span className="ml-4 text-xs font-semibold text-[#D6DCFA]">{slide.badge}</span>
              </div>

              <span className="font-mono-code text-xs text-[#8A94CC]">interaktif</span>
            </div>

            {/* Interactive Body inside Preview Window */}
            <div className="flex-1 overflow-auto p-5">
              {activeSlide === 0 && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="font-mono-code text-xs text-[#B8C0EB]">latihan.php</span>
                    <button
                      type="button"
                      onClick={() => setPhpDemoResult(executePhp(DEMO_PHP_CODE))}
                      className="inline-flex items-center gap-1.5 bg-[#EC482C] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#F7593D]"
                    >
                      <Play className="h-3 w-3" />
                      <span>Jalankan</span>
                    </button>
                  </div>
                  <pre className="overflow-x-auto bg-[#040826] p-3.5 font-mono-code text-xs leading-relaxed text-[#E2E7FF]">
                    {DEMO_PHP_CODE}
                  </pre>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div className="border border-[rgba(196,206,255,0.14)] bg-[#0E1352] p-3">
                      <p className="text-[11px] font-semibold uppercase tracking-wide text-[#FF9F3F]">
                        Output Layar
                      </p>
                      <p className="mt-1 font-mono-code text-xs text-white">
                        {phpDemoResult.output}
                      </p>
                    </div>
                    <div className="border border-[rgba(196,206,255,0.14)] bg-[#0E1352] p-3">
                      <p className="text-[11px] font-semibold uppercase tracking-wide text-[#FF9F3F]">
                        Memori Akhir
                      </p>
                      <p className="mt-1 font-mono-code text-xs text-[#B8C0EB] tabular-nums">
                        $total={phpDemoResult.finalVariables["$total"]} · $bayar=
                        {phpDemoResult.finalVariables["$bayar"]}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {activeSlide === 1 && (
                <div className="space-y-3">
                  <div className="flex flex-wrap gap-1.5">
                    {LARAVEL_BRIDGE_CATALOG.map((item, idx) => (
                      <button
                        key={item.topic}
                        type="button"
                        onClick={() => setBridgeIndex(idx)}
                        className={`px-2.5 py-1 text-xs font-medium transition-colors ${
                          bridgeIndex === idx
                            ? "bg-[#EC482C] text-white"
                            : "bg-[#141A64] text-[#B8C0EB] hover:text-white"
                        }`}
                      >
                        {item.topic.split(" ")[0]} {item.topic.split(" ")[1]}
                      </button>
                    ))}
                  </div>

                  <div className="space-y-2.5">
                    <div className="border border-[rgba(196,206,255,0.14)] bg-[#040826] p-3">
                      <p className="text-[11px] font-semibold text-[#8A94CC]">PHP Native</p>
                      <pre className="mt-1 overflow-x-auto font-mono-code text-xs text-[#D6DCFA]">
                        {currentBridge.phpNativeCode}
                      </pre>
                    </div>
                    <div className="border border-[#FF9F3F]/35 bg-[#121863] p-3">
                      <p className="text-[11px] font-semibold text-[#FF9F3F]">Padanan Laravel</p>
                      <pre className="mt-1 overflow-x-auto font-mono-code text-xs text-white">
                        {currentBridge.laravelCode}
                      </pre>
                    </div>
                  </div>
                </div>
              )}

              {activeSlide === 2 && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono-code text-xs text-[#FF9F3F]">
                      {laravelSimStep.matchedRoute}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setLaravelSimStep(
                          simulateLaravelFlow({
                            method: "POST",
                            path: "/tasks",
                            newTitle: "Review Blade & Eloquent",
                            newPriority: "tinggi",
                          })
                        )
                      }
                      className="bg-[#EC482C] px-3 py-1 text-xs font-semibold text-white hover:bg-[#F7593D]"
                    >
                      Simulasi POST /tasks
                    </button>
                  </div>

                  <div className="space-y-2">
                    {laravelSimStep.lifecycleSteps.map((st) => (
                      <div
                        key={st.stage}
                        className="flex items-start gap-2.5 border border-[rgba(196,206,255,0.12)] bg-[#040826] p-2.5"
                      >
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FF9F3F]" />
                        <div>
                          <p className="text-xs font-semibold text-white">{st.stage}</p>
                          <p className="text-[11px] text-[#B8C0EB]">{st.detail}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Bottom-Left Pagination Dots matching frame 00:04-00:05 */}
            <div className="flex items-center justify-between border-t border-[rgba(196,206,255,0.12)] px-5 py-3">
              <div className="flex items-center gap-2">
                {SLIDES.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    aria-label={`Pilih pratinjau ${idx + 1}`}
                    onClick={() => setActiveSlide(idx)}
                    className={`h-2 rounded-full transition-all ${
                      activeSlide === idx
                        ? "w-6 bg-white"
                        : "w-2 bg-[rgba(196,206,255,0.35)] hover:bg-white/70"
                    }`}
                  />
                ))}
              </div>
              <span className="text-xs text-[#8A94CC]">Klik panah untuk ganti pratinjau</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
