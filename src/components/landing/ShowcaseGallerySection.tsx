"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, ChevronLeft, ChevronRight, Play } from "lucide-react";
import { LARAVEL_BRIDGE_CATALOG } from "@/data/curriculum";
import { PhpSyntaxCode } from "@/components/learn/PhpSyntaxCode";
import { useScrollParallax } from "@/lib/motion/useScrollParallax";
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
  const showcaseRef = useRef<HTMLElement>(null);
  useScrollParallax(showcaseRef, { mode: "section" });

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
    <section
      ref={showcaseRef}
      className="relative z-20 overflow-x-clip bg-[#050A32] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-start">
          <h2 className="font-display text-4xl font-bold leading-[1.08] tracking-[-0.02em] text-white sm:text-5xl">
            Studio Praktik
            <br />
            &amp; Bedah Kode
          </h2>

          <div className="flex items-center gap-4 pt-2 md:w-80 lg:w-96">
            <div className="parallax-rule h-px flex-1 bg-[rgba(196,206,255,0.22)]" />
            <span className="inline-flex items-center gap-2 text-xs font-medium text-[#B8C0EB]">
              <span className="h-2 w-2 rounded-full bg-[#EC482C]" />
              Laboratorium Interaktif
            </span>
          </div>
        </div>

        <p className="mt-6 max-w-3xl text-base leading-relaxed text-[#B8C0EB]">
          Belajar coding tidak cukup hanya membaca teori. Coba langsung tiga mode latihan interaktif
          yang terintegrasi di dalam setiap bab GotoDev.
        </p>

        {/* Asymmetric Overlapping Composition with Dual-Plane Parallax */}
        <div className="relative mt-14 lg:min-h-[470px]">
          {/* Base Right Indigo Luminous Panel */}
          <div className="surface-card-luminous parallax-showcase-base min-w-0 rounded-2xl border border-white/12 p-7 sm:p-10 lg:ml-[18%] lg:min-h-[460px] lg:pl-[38%] lg:pr-12 lg:py-12">
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="font-display text-2xl font-bold text-white">{slide.title}</h3>
              <span className="shrink-0 rounded-full bg-[#FF9F3F]/15 px-3 py-1 text-xs font-semibold tabular-nums text-[#FFCF8B] ring-1 ring-[#FF9F3F]/30">
                0{activeSlide + 1} / 0{SLIDES.length}
              </span>
            </div>

            <div className="my-5 h-px w-full bg-white/12" />

            <div className="space-y-4 text-sm">
              <div>
                <p className="font-semibold text-[#FF9F3F]">Deskripsi</p>
                <p className="mt-1 leading-relaxed text-[#DCE2FF]">{slide.description}</p>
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
                className="inline-flex items-center gap-2 rounded-full bg-[#EC482C] px-7 py-3 text-sm font-semibold text-white shadow-[0_10px_28px_rgba(236,72,44,0.42)] transition-all hover:-translate-y-0.5 hover:bg-[#F7593D]"
              >
                <span>{slide.ctaLabel}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Left Overlapping Interactive IDE Preview Window */}
          <div className="parallax-showcase-float relative mt-6 flex min-w-0 max-w-full flex-col justify-between overflow-hidden rounded-2xl border border-white/15 bg-[#060B3B]/95 shadow-[0_32px_80px_rgba(2,4,24,0.86)] backdrop-blur-xl lg:absolute lg:left-0 lg:top-6 lg:bottom-6 lg:mt-0 lg:w-[50%]">
            {/* Modern IDE Chrome + Coral Directional Controls */}
            <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.04] px-3 py-2.5 pr-4">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => cycleSlide(-1)}
                  aria-label="Pratinjau sebelumnya"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#EC482C] text-white transition-colors hover:bg-[#F7593D]"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => cycleSlide(1)}
                  aria-label="Pratinjau berikutnya"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-[#141A64] text-white transition-colors hover:border-[#EC482C] hover:bg-[#EC482C]"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
                <span className="ml-2 rounded-full bg-white/[0.08] px-3 py-1 text-xs font-semibold text-[#DCE2FF]">
                  {slide.badge}
                </span>
              </div>

              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#EC482C]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#FF9F3F]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#38BDF8]" />
              </div>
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
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#EC482C] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#F7593D]"
                    >
                      <Play className="h-3 w-3" />
                      <span>Jalankan</span>
                    </button>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-[#040826] p-3.5">
                    <PhpSyntaxCode code={DEMO_PHP_CODE} className="text-xs" />
                  </div>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div className="rounded-xl border border-white/10 bg-[#0E1352] p-3">
                      <p className="text-[11px] font-semibold uppercase tracking-wide text-[#FF9F3F]">
                        Output Layar
                      </p>
                      <p className="mt-1 font-mono-code text-xs text-[#6EE7B7]">
                        {phpDemoResult.output}
                      </p>
                    </div>
                    <div className="rounded-xl border border-white/10 bg-[#0E1352] p-3">
                      <p className="text-[11px] font-semibold uppercase tracking-wide text-[#FF9F3F]">
                        Memori Akhir
                      </p>
                      <p className="mt-1 font-mono-code text-xs text-[#7DD3FC] tabular-nums">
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
                        className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                          bridgeIndex === idx
                            ? "bg-[#EC482C] text-white"
                            : "bg-white/[0.06] text-[#B8C0EB] hover:bg-white/[0.12] hover:text-white"
                        }`}
                      >
                        {item.topic.split(" ")[0]} {item.topic.split(" ")[1]}
                      </button>
                    ))}
                  </div>

                  <div className="space-y-2.5">
                    <div className="rounded-xl border border-white/10 bg-[#040826] p-3">
                      <p className="text-[11px] font-semibold text-[#8A94CC]">PHP Native</p>
                      <PhpSyntaxCode code={currentBridge.phpNativeCode} className="mt-1.5 text-xs" />
                    </div>
                    <div className="rounded-xl border border-[#FF9F3F]/35 bg-[#121863] p-3">
                      <p className="text-[11px] font-semibold text-[#FF9F3F]">Padanan Laravel</p>
                      <PhpSyntaxCode code={currentBridge.laravelCode} className="mt-1.5 text-xs" />
                    </div>
                  </div>
                </div>
              )}

              {activeSlide === 2 && (
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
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
                      className="rounded-full bg-[#EC482C] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#F7593D]"
                    >
                      Simulasi POST /tasks
                    </button>
                  </div>

                  <div className="space-y-2">
                    {laravelSimStep.lifecycleSteps.map((st) => (
                      <div
                        key={st.stage}
                        className="flex items-start gap-2.5 rounded-xl border border-white/10 bg-[#040826] p-3"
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

            {/* Pagination Dots Footer */}
            <div className="flex items-center justify-between border-t border-white/10 bg-white/[0.02] px-5 py-3">
              <div className="flex items-center gap-2">
                {SLIDES.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    aria-label={`Pilih pratinjau ${idx + 1}`}
                    onClick={() => setActiveSlide(idx)}
                    className={`h-2 rounded-full transition-all ${
                      activeSlide === idx
                        ? "w-6 bg-[#EC482C]"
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
