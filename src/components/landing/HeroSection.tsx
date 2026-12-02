"use client";

import Link from "next/link";
import { ArrowRight, Terminal } from "lucide-react";
import { getAllLessonsFlat } from "@/data/curriculum";
import { useProgress } from "@/lib/progress/useProgress";

export function HeroSection() {
  const { progress, hydrated } = useProgress();
  const completedCount = Object.values(progress.lessons).filter((l) => l.completed).length;
  const totalLessons = getAllLessonsFlat().length;

  const hasStarted = hydrated && (completedCount > 0 || Boolean(progress.lastVisitedPath));
  const primaryHref =
    hydrated && progress.lastVisitedPath
      ? progress.lastVisitedPath
      : "/belajar/php-nol-dan-dasar/cara-kerja-web-dan-php";
  const primaryLabel = hasStarted ? "Lanjutkan Belajar" : "Mulai dari Nol";

  return (
    <section className="relative overflow-hidden bg-[#050A32]">
      {/* Atmospheric Mountain Illustration matched seamlessly to #050A32 */}
      <div className="pointer-events-none absolute inset-0">
        <img
          src="/images/hero-mountain.png"
          alt="Ilustrasi puncak perjalanan belajar dari PHP dasar ke Laravel"
          className="h-full w-full object-cover object-right opacity-95"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, #050A32 0%, rgba(5,10,50,0.92) 34%, rgba(5,10,50,0.45) 66%, rgba(5,10,50,0.12) 100%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(5,10,50,0.25) 0%, rgba(5,10,50,0) 40%, #050A32 100%)",
          }}
        />
      </div>

      <div className="relative mx-auto flex min-h-[540px] max-w-7xl flex-col justify-center px-5 py-16 sm:px-6 sm:py-20 lg:min-h-[620px] lg:px-10 lg:py-28">
        <div className="min-w-0 max-w-xl animate-reveal">
          <h1 className="font-display text-[2.65rem] font-extrabold leading-[1.02] tracking-[-0.03em] text-white sm:text-6xl lg:text-[4.5rem]">
            PHP KE
            <br />
            LARAVEL<span className="text-[#FF9F3F]">*</span>
          </h1>

          <p className="mt-6 max-w-md text-base leading-relaxed text-[#D6DCFA] sm:text-lg">
            Kuasai fondasi PHP dari nol hingga arsitektur Laravel dengan cara yang benar-benar masuk
            akal. Lengkap dengan bedah kode, simulator PHP di browser, dan kuis wajib paham—tanpa
            login.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link
              href={primaryHref}
              className="inline-flex items-center gap-3 bg-white px-7 py-3.5 text-sm font-bold text-[#050A32] shadow-[0_14px_34px_rgba(3,5,28,0.45)] transition-all hover:-translate-y-0.5 hover:bg-[#F5F7FF]"
            >
              <span>{primaryLabel}</span>
              <ArrowRight className="h-4 w-4 text-[#EC482C]" />
            </Link>

            <Link
              href="/playground"
              className="inline-flex items-center gap-2 border border-[rgba(196,206,255,0.28)] bg-[#080E42]/70 px-5 py-3.5 text-sm font-medium text-white backdrop-blur-sm transition-colors hover:border-[#FF9F3F] hover:text-[#FF9F3F]"
            >
              <Terminal className="h-4 w-4" />
              <span>Coba Sandbox PHP</span>
            </Link>
          </div>

          {hydrated && completedCount > 0 && (
            <p className="mt-5 text-sm text-[#B8C0EB] tabular-nums">
              Progres tersimpan di perangkat ini:{" "}
              <span className="font-semibold text-[#FF9F3F]">
                {completedCount} dari {totalLessons} bab dikuasai
              </span>
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
