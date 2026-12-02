"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ChevronLeft, ChevronRight, Clock } from "lucide-react";
import { CURRICULUM_PHASES } from "@/data/curriculum";
import { useProgress } from "@/lib/progress/useProgress";

export function PhaseCarouselSection() {
  const { progress, hydrated } = useProgress();
  const [windowStart, setWindowStart] = useState(0);
  const [selectedPhaseId, setSelectedPhaseId] = useState(CURRICULUM_PHASES[0].id);

  const visiblePhases = CURRICULUM_PHASES.slice(windowStart, windowStart + 3);
  const maxStart = CURRICULUM_PHASES.length - 3;

  const selectedPhase =
    CURRICULUM_PHASES.find((p) => p.id === selectedPhaseId) ?? CURRICULUM_PHASES[0];

  const handlePrev = () => {
    setWindowStart((prev) => Math.max(0, prev - 1));
  };

  const handleNext = () => {
    setWindowStart((prev) => Math.min(maxStart, prev + 1));
  };

  return (
    <section id="jalur-belajar" className="bg-[#050A32] py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Heading + Right Section Indicator matching referensi ui.mp4 */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-start">
          <h2 className="font-display text-4xl font-bold leading-[1.08] tracking-[-0.02em] text-white sm:text-5xl">
            Pilih Jalur
            <br />
            Penguasaan
          </h2>

          <div className="flex items-center gap-4 pt-2 md:w-80 lg:w-96">
            <div className="h-px flex-1 bg-[rgba(196,206,255,0.2)]" />
            <span className="inline-flex items-center gap-2 text-xs font-medium text-[#B8C0EB]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#EC482C]" />
              5 Fase Kurikulum
            </span>
          </div>
        </div>

        <p className="mt-6 max-w-3xl text-base leading-relaxed text-[#B8C0EB]">
          Dirancang berurutan agar pelajar dari nol benar-benar mengerti konsep di balik tiap baris
          kode sebelum membangun proyek Laravel. Pilih fase untuk menelusuri seluruh babnya.
        </p>

        {/* 3-Card Carousel with Flanking Arrows */}
        <div className="relative mt-12">
          <button
            type="button"
            onClick={handlePrev}
            disabled={windowStart === 0}
            aria-label="Lihat fase sebelumnya"
            className="hidden xl:inline-flex absolute -left-14 top-1/2 -translate-y-1/2 h-10 w-10 items-center justify-center border border-[rgba(196,206,255,0.2)] text-[#B8C0EB] transition-colors hover:border-[#EC482C] hover:text-white disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={handleNext}
            disabled={windowStart >= maxStart}
            aria-label="Lihat fase berikutnya"
            className="hidden xl:inline-flex absolute -right-14 top-1/2 -translate-y-1/2 h-10 w-10 items-center justify-center border border-[rgba(196,206,255,0.2)] text-[#B8C0EB] transition-colors hover:border-[#EC482C] hover:text-white disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          <div className="grid grid-cols-1 gap-7 md:grid-cols-3">
            {visiblePhases.map((phase) => {
              const isSelected = phase.id === selectedPhaseId;
              const completedInPhase = phase.lessons.filter(
                (l) => progress.lessons[l.id]?.completed
              ).length;
              const firstNextLesson =
                phase.lessons.find((l) => !progress.lessons[l.id]?.completed) ??
                phase.lessons[0];
              const phaseEntryHref = `/belajar/${phase.slug}/${firstNextLesson.slug}`;

              return (
                <article
                  key={phase.id}
                  onClick={() => setSelectedPhaseId(phase.id)}
                  className={`group relative flex min-w-0 cursor-pointer flex-col overflow-hidden bg-[#181E72] transition-all duration-300 ${
                    isSelected
                      ? "border border-[#FF9F3F]/35 border-b-4 border-b-[#EC482C] shadow-[0_26px_60px_rgba(2,5,28,0.75)] -translate-y-1"
                      : "border border-[rgba(196,206,255,0.1)] border-b-4 border-b-transparent hover:border-b-[#EC482C]/70 hover:shadow-[0_18px_40px_rgba(2,5,28,0.5)]"
                  }`}
                >
                  {/* Top Numeral & Local Progress */}
                  <div className="flex items-center justify-between px-6 pt-5">
                    <span className="font-display text-xl font-bold tabular-nums text-[#D6DCFA]">
                      {phase.number}
                    </span>
                    <span className="text-xs font-medium tabular-nums text-[#B8C0EB]">
                      {hydrated && completedInPhase > 0
                        ? `${completedInPhase}/${phase.lessons.length} Bab`
                        : `${phase.lessons.length} Bab`}
                    </span>
                  </div>

                  {/* Seamless 3:4 Illustration Stage */}
                  <div
                    className="relative mx-auto mt-1 aspect-[4/3.6] w-full max-w-[270px] overflow-hidden bg-[#181E72]"
                    style={{
                      WebkitMaskImage:
                        "radial-gradient(ellipse 88% 88% at 50% 48%, black 62%, transparent 100%)",
                      maskImage:
                        "radial-gradient(ellipse 88% 88% at 50% 48%, black 62%, transparent 100%)",
                    }}
                  >
                    <img
                      src={phase.imagePath}
                      alt={phase.title}
                      className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>

                  {/* Title, Copy, and Coral CTA */}
                  <div className="flex flex-1 flex-col items-center px-6 pb-8 pt-2 text-center">
                    <h3 className="font-display text-xl font-bold text-white">{phase.shortTitle}</h3>
                    <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-[#B8C0EB]">
                      {phase.tagline}
                    </p>

                    <div className="mt-6 pt-1">
                      <Link
                        href={phaseEntryHref}
                        onClick={(e) => e.stopPropagation()}
                        className={`inline-flex items-center gap-2 px-6 py-2.5 text-sm font-semibold transition-colors ${
                          isSelected
                            ? "bg-[#EC482C] text-white hover:bg-[#F7593D]"
                            : "bg-[#EC482C]/90 text-white hover:bg-[#EC482C]"
                        }`}
                      >
                        <span>{completedInPhase > 0 ? "Lanjutkan Fase" : "Buka Fase"}</span>
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Carousel Controls Bar (for laptop/tablet/mobile & explicit phase switcher) */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              {CURRICULUM_PHASES.map((phase, idx) => {
                const isSelected = phase.id === selectedPhaseId;
                return (
                  <button
                    key={phase.id}
                    type="button"
                    onClick={() => {
                      setSelectedPhaseId(phase.id);
                      if (idx < windowStart) setWindowStart(idx);
                      else if (idx >= windowStart + 3) setWindowStart(Math.min(maxStart, idx - 2));
                    }}
                    className={`px-3 py-1.5 text-xs font-semibold tabular-nums transition-colors ${
                      isSelected
                        ? "bg-[#EC482C] text-white"
                        : "border border-[rgba(196,206,255,0.18)] text-[#B8C0EB] hover:border-white/40 hover:text-white"
                    }`}
                  >
                    {phase.number} · {phase.shortTitle}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2 xl:hidden">
              <button
                type="button"
                onClick={handlePrev}
                disabled={windowStart === 0}
                aria-label="Geser fase ke kiri"
                className="inline-flex h-9 w-9 items-center justify-center border border-[rgba(196,206,255,0.22)] text-white disabled:opacity-30"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                disabled={windowStart >= maxStart}
                aria-label="Geser fase ke kanan"
                className="inline-flex h-9 w-9 items-center justify-center border border-[rgba(196,206,255,0.22)] text-white disabled:opacity-30"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Selected Phase Syllabus Strip for instant jump into any lesson */}
        <div className="mt-10 border border-[rgba(196,206,255,0.16)] bg-[#0E1352] p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-4 border-b border-[rgba(196,206,255,0.14)] pb-5 sm:flex-row sm:items-end">
            <div>
              <h3 className="font-display text-xl font-bold text-white">
                Fase {selectedPhase.number}: {selectedPhase.title}
              </h3>
              <p className="mt-1.5 max-w-2xl text-sm text-[#B8C0EB]">
                Target pemahaman: {selectedPhase.outcome}
              </p>
            </div>
            <Link
              href="/kurikulum"
              className="shrink-0 text-sm font-semibold text-[#FF9F3F] hover:text-white transition-colors"
            >
              Lihat seluruh 26 bab →
            </Link>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {selectedPhase.lessons.map((lesson) => {
              const isDone = hydrated && Boolean(progress.lessons[lesson.id]?.completed);
              return (
                <Link
                  key={lesson.id}
                  href={`/belajar/${selectedPhase.slug}/${lesson.slug}`}
                  className="flex items-start justify-between gap-3 border border-[rgba(196,206,255,0.14)] bg-[#141A64]/70 p-4 transition-colors hover:border-[#EC482C] hover:bg-[#1B227A]"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 text-xs font-medium tabular-nums text-[#8A94CC]">
                      <span>Bab {lesson.order}</span>
                      <span>·</span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {lesson.estimatedMinutes} mnt
                      </span>
                    </div>
                    <p className="mt-1 text-sm font-semibold text-white">{lesson.title}</p>
                  </div>
                  <CheckCircle2
                    className={`mt-0.5 h-4 w-4 shrink-0 ${
                      isDone ? "text-[#FF9F3F]" : "text-[#8A94CC]/40"
                    }`}
                  />
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
