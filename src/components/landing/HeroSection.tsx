"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Play, Sparkles, Terminal } from "lucide-react";
import { getAllLessonsFlat } from "@/data/curriculum";
import { PhpSyntaxCode } from "@/components/learn/PhpSyntaxCode";
import { executePhp } from "@/lib/php-engine";
import { useScrollParallax } from "@/lib/motion/useScrollParallax";
import { useProgress } from "@/lib/progress/useProgress";

const HERO_SNIPPET = `<?php
$tahap = ["PHP Dasar", "PDO Aman", "OOP", "Laravel"];
$target = "Paham & Menguasai";

foreach ($tahap as $no => $materi) {
    echo ($no + 1) . ". {$materi} -> {$target}\\n";
}`;

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  useScrollParallax(heroRef, { mode: "hero" });

  const { progress, hydrated } = useProgress();
  const [heroDemoRan, setHeroDemoRan] = useState(false);
  const [heroDemoOut, setHeroDemoOut] = useState(() => executePhp(HERO_SNIPPET).output);

  const completedCount = Object.values(progress.lessons).filter((l) => l.completed).length;
  const totalLessons = getAllLessonsFlat().length;

  const hasStarted = hydrated && (completedCount > 0 || Boolean(progress.lastVisitedPath));
  const primaryHref =
    hydrated && progress.lastVisitedPath
      ? progress.lastVisitedPath
      : "/belajar/php-nol-dan-dasar/cara-kerja-web-dan-php";
  const primaryLabel = hasStarted ? "Lanjutkan Belajar" : "Mulai dari Nol";

  const handleRunHeroSnippet = () => {
    setHeroDemoOut(executePhp(HERO_SNIPPET).output);
    setHeroDemoRan(true);
  };

  return (
    <section ref={heroRef} className="relative z-10 overflow-hidden bg-[#050A32]">
      {/* Distant Parallax Mountain Illustration Layer */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="parallax-hero-bg absolute -top-64 -bottom-24 inset-x-0">
          <img
            src="/images/hero-mountain.png"
            alt="Ilustrasi puncak perjalanan belajar dari PHP dasar ke Laravel"
            className="h-full w-full object-cover object-right"
          />
        </div>
        {/* Subtle warm sunset glow layer */}
        <div
          className="parallax-hero-glow absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 58% 52% at 74% 42%, rgba(255,159,63,0.22) 0%, rgba(236,72,44,0.08) 46%, transparent 78%)",
          }}
        />
        {/* Targeted left readability mask keeping right mountain vibrant */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, #050A32 0%, rgba(5,10,50,0.88) 32%, rgba(5,10,50,0.34) 64%, rgba(5,10,50,0.06) 100%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(5,10,50,0.2) 0%, rgba(5,10,50,0) 45%, #050A32 100%)",
          }}
        />
      </div>

      {/* Foreground Hero Layout */}
      <div className="relative mx-auto grid min-h-[600px] max-w-7xl grid-cols-1 items-center gap-12 px-5 py-16 sm:px-6 lg:min-h-[730px] lg:grid-cols-12 lg:px-10 lg:pb-32 lg:pt-20">
        {/* Left: Editorial Display Typography & Pill CTAs */}
        <div className="parallax-hero-fg min-w-0 lg:col-span-7">
          <div className="animate-reveal">
            <h1 className="font-display text-[clamp(2.65rem,5vw,4.5rem)] font-extrabold leading-[1.02] tracking-[-0.03em] text-white">
              PHP KE
              <br />
              LARAVEL<span className="text-[#FF9F3F]">*</span>
            </h1>

            <p className="mt-6 max-w-lg text-base leading-relaxed text-[#DCE2FF] sm:text-lg">
              Kuasai fondasi PHP dari nol hingga arsitektur Laravel dengan cara yang benar-benar
              masuk akal. Lengkap dengan bedah kode, simulator PHP di browser, dan kuis wajib
              paham—tanpa login.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                href={primaryHref}
                className="group inline-flex items-center gap-3 rounded-full bg-white py-3 pl-7 pr-3.5 text-sm font-bold text-[#050A32] shadow-[0_18px_40px_rgba(3,5,28,0.55)] transition-all hover:-translate-y-0.5 hover:bg-[#F5F7FF]"
              >
                <span>{primaryLabel}</span>
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#EC482C] text-white transition-transform group-hover:translate-x-0.5">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </Link>

              <Link
                href="/playground"
                className="inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-white/[0.06] px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-all hover:border-[#FF9F3F] hover:bg-[#FF9F3F]/10 hover:text-[#FFCF8B]"
              >
                <Terminal className="h-4 w-4 text-[#FF9F3F]" />
                <span>Coba Sandbox PHP</span>
              </Link>
            </div>

            {/* Clean feature highlight strip */}
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-[#B8C0EB]">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#FF9F3F]" />
                <span>5 Fase · {totalLessons} Bab Praktik</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#FF9F3F]" />
                <span>Trace Memori PHP Live</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#FF9F3F]" />
                <span>Progres Simpan Otomatis</span>
              </span>
            </div>

            {hydrated && completedCount > 0 && (
              <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#FF9F3F]/35 bg-[#FF9F3F]/10 px-4 py-1.5 text-xs font-semibold tabular-nums text-[#FFCF8B] backdrop-blur-md">
                <Sparkles className="h-3.5 w-3.5 text-[#FF9F3F]" />
                <span>
                  Progres lokalmu: {completedCount} dari {totalLessons} bab dikuasai
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Right: Floating Glass IDE Preview Card with independent parallax plane */}
        <div className="parallax-hero-card hidden lg:block lg:col-span-5">
          <div className="animate-reveal overflow-hidden rounded-2xl border border-white/15 bg-[#060B3B]/85 shadow-[0_32px_72px_rgba(2,4,24,0.78)] backdrop-blur-xl">
            <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.04] px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[#EC482C]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#FF9F3F]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#38BDF8]" />
                <span className="ml-2 font-mono-code text-xs text-[#B8C0EB]">roadmap.php</span>
              </div>

              <button
                type="button"
                onClick={handleRunHeroSnippet}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#EC482C] px-3 py-1 text-xs font-semibold text-white transition-colors hover:bg-[#F7593D]"
              >
                <Play className="h-3 w-3" />
                <span>{heroDemoRan ? "Jalankan Lagi" : "Uji Live"}</span>
              </button>
            </div>

            <div className="p-4">
              <PhpSyntaxCode code={HERO_SNIPPET} className="text-xs" />

              <div className="mt-3 rounded-xl border border-white/10 bg-[#040826]/90 p-3.5">
                <div className="flex items-center justify-between text-[11px] font-semibold text-[#FF9F3F]">
                  <span>OUTPUT SERVER</span>
                  <span className="font-mono-code text-[#6EE7B7]">PHP 8.x Simulator</span>
                </div>
                <pre className="mt-1.5 whitespace-pre-wrap font-mono-code text-xs leading-relaxed text-[#E2E8FF]">
                  {heroDemoOut}
                </pre>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
