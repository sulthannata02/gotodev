"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ChevronLeft, ChevronRight, Clock } from "lucide-react";
import { CURRICULUM_PHASES } from "@/data/curriculum";
import { useScrollParallax } from "@/lib/motion/useScrollParallax";
import { useProgress } from "@/lib/progress/useProgress";

export function PhaseCarouselSection() {
  const sectionRef = useRef<HTMLElement>(null);
  useScrollParallax(sectionRef, { mode: "section" });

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
    <section
      ref={sectionRef}
      id="jalur-belajar"
      className="relative z-20 -mt-12 bg-[#050A32] pb-24 pt-16 shadow-[0_-44px_100px_#050A32] lg:pb-28 lg:pt-24"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Heading + Right Section Indicator */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-start">
          <h2 className="font-display text-4xl font-bold leading-[1.08] tracking-[-0.02em] text-white sm:text-5xl">
            Pilih Jalur
            <br />
            Penguasaan
          </h2>

          <div className="flex items-center gap-4 pt-2 md:w-80 lg:w-96">
            <div className="parallax-rule h-px flex-1 bg-[rgba(196,206,255,0.22)]" />
            <span className="inline-flex items-center gap-2 text-xs font-medium text-[#B8C0EB]">
              <span className="h-2 w-2 rounded-full bg-[#EC482C]" />
              5 Fase Kurikulum
            </span>
          </div>
        </div>

        <p className="mt-6 max-w-3xl text-base leading-relaxed text-[#B8C0EB]">
          Dirancang berurutan agar pelajar dari nol benar-benar mengerti konsep di balik tiap baris
          kode sebelum membangun proyek Laravel. Pilih fase untuk menelusuri seluruh babnya.
        </p>

        {/* 3-Card Luminous Carousel */}
        <div className="relative mt-14">
          <button
            type="button"
            onClick={handlePrev}
            disabled={windowStart === 0}
            aria-label="Lihat fase sebelumnya"
            className="hidden xl:inline-flex absolute -left-14 top-1/2 -translate-y-1/2 h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#0E1352]/80 text-[#B8C0EB] backdrop-blur-md transition-all hover:border-[#EC482C] hover:bg-[#EC482C] hover:text-white disabled:opacity-25 disabled:cursor-not-allowed"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={handleNext}
            disabled={windowStart >= maxStart}
            aria-label="Lihat fase berikutnya"
            className="hidden xl:inline-flex absolute -right-14 top-1/2 -translate-y-1/2 h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#0E1352]/80 text-[#B8C0EB] backdrop-blur-md transition-all hover:border-[#EC482C] hover:bg-[#EC482C] hover:text-white disabled:opacity-25 disabled:cursor-not-allowed"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {visiblePhases.map((phase, slotIdx) => {
              const isSelected = phase.id === selectedPhaseId;
              const completedInPhase = phase.lessons.filter(
                (l) => progress.lessons[l.id]?.completed
              ).length;
              const firstNextLesson =
                phase.lessons.find((l) => !progress.lessons[l.id]?.completed) ??
                phase.lessons[0];
              const phaseEntryHref = `/belajar/${phase.slug}/${firstNextLesson.slug}`;

              return (
                <div key={phase.id} className={`parallax-card-slot-${slotIdx} min-w-0`}>
                  <article
                    onClick={() => setSelectedPhaseId(phase.id)}
                    className={`surface-card-luminous group relative flex h-full min-w-0 cursor-pointer flex-col overflow-hidden rounded-2xl transition-all duration-300 ${
                      isSelected
                        ? "ring-1 ring-[#FF9F3F]/45 -translate-y-1.5 shadow-[0_32px_72px_rgba(2,4,24,0.85)]"
                        : "ring-1 ring-white/10 hover:ring-white/25 hover:-translate-y-0.5"
                    }`}
                  >
                    {/* Top Specular Numeral & Progress Pill */}
                    <div className="relative z-10 flex items-center justify-between px-6 pt-5">
                      <span className="font-display text-2xl font-extrabold tabular-nums text-white/90">
                        {phase.number}
                      </span>
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold tabular-nums ${
                          hydrated && completedInPhase > 0
                            ? "bg-[#FF9F3F]/15 text-[#FFCF8B] ring-1 ring-[#FF9F3F]/35"
                            : "bg-white/[0.06] text-[#B8C0EB] ring-1 ring-white/10"
                        }`}
                      >
                        {hydrated && completedInPhase > 0
                          ? `${completedInPhase}/${phase.lessons.length} Bab`
                          : `${phase.lessons.length} Bab`}
                      </span>
                    </div>

                    {/* Seamless Twilight Artwork with Ambient Glow Halo */}
                    <div className="relative mx-auto mt-1 flex w-full max-w-[275px] items-center justify-center">
                      {isSelected && (
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-4 rounded-full opacity-55 blur-2xl"
                          style={{
                            background:
                              "radial-gradient(circle, rgba(255,159,63,0.42) 0%, rgba(236,72,44,0.18) 55%, transparent 80%)",
                          }}
                        />
                      )}
                      <div
                        className="relative aspect-[4/3.6] w-full overflow-hidden"
                        style={{
                          WebkitMaskImage:
                            "radial-gradient(ellipse 88% 88% at 50% 48%, black 58%, transparent 100%)",
                          maskImage:
                            "radial-gradient(ellipse 88% 88% at 50% 48%, black 58%, transparent 100%)",
                        }}
                      >
                        <img
                          src={phase.imagePath}
                          alt={phase.title}
                          className="parallax-card-art h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.04]"
                        />
                      </div>
                    </div>

                    {/* Title, Description, and Pill Coral CTA */}
                    <div className="relative z-10 flex flex-1 flex-col items-center px-6 pb-8 pt-2 text-center">
                      <h3 className="font-display text-xl font-bold text-white">
                        {phase.shortTitle}
                      </h3>
                      <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-[#B8C0EB]">
                        {phase.tagline}
                      </p>

                      <div className="mt-6 pt-1">
                        <Link
                          href={phaseEntryHref}
                          onClick={(e) => e.stopPropagation()}
                          className={`inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold text-white transition-all ${
                            isSelected
                              ? "bg-[#EC482C] shadow-[0_10px_28px_rgba(236,72,44,0.45)] hover:bg-[#F7593D]"
                              : "bg-white/[0.1] ring-1 ring-white/20 hover:bg-[#EC482C] hover:ring-[#EC482C]"
                          }`}
                        >
                          <span>{completedInPhase > 0 ? "Lanjutkan Fase" : "Buka Fase"}</span>
                          <ArrowRight className="h-4 w-4" />
                        </Link>
                      </div>
                    </div>

                    {/* Signature Coral Bottom Bar on Selected Card */}
                    <div
                      className={`h-1 w-full transition-opacity ${
                        isSelected
                          ? "bg-gradient-to-r from-[#EC482C] via-[#FF9F3F] to-[#EC482C] opacity-100"
                          : "bg-[#EC482C]/50 opacity-0 group-hover:opacity-100"
                      }`}
                    />
                  </article>
                </div>
              );
            })}
          </div>

          {/* Phase Switcher Pills & Mobile Arrows */}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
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
                    className={`rounded-full px-4 py-1.5 text-xs font-semibold tabular-nums transition-all ${
                      isSelected
                        ? "bg-[#EC482C] text-white shadow-[0_6px_20px_rgba(236,72,44,0.35)]"
                        : "border border-white/15 bg-white/[0.03] text-[#B8C0EB] hover:border-white/35 hover:text-white"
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
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/[0.04] text-white disabled:opacity-30"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                disabled={windowStart >= maxStart}
                aria-label="Geser fase ke kanan"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/[0.04] text-white disabled:opacity-30"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Sleek Glass Syllabus Ribbon for Selected Phase */}
        <div className="surface-glass-panel mt-10 rounded-2xl border border-white/12 p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-5 sm:flex-row sm:items-end">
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
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#FF9F3F]/30 bg-[#FF9F3F]/10 px-4 py-1.5 text-xs font-semibold text-[#FFCF8B] transition-colors hover:bg-[#FF9F3F]/20 hover:text-white"
            >
              <span>Lihat seluruh 26 bab</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {selectedPhase.lessons.map((lesson) => {
              const isDone = hydrated && Boolean(progress.lessons[lesson.id]?.completed);
              return (
                <Link
                  key={lesson.id}
                  href={`/belajar/${selectedPhase.slug}/${lesson.slug}`}
                  className="group flex items-start justify-between gap-3 rounded-xl border border-white/10 bg-[#080E42]/70 p-4 transition-all hover:border-[#EC482C]/70 hover:bg-[#161D6E]/80"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 text-xs font-medium tabular-nums text-[#8A94CC]">
                      <span className="text-[#FF9F3F]">Bab {lesson.order}</span>
                      <span>·</span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {lesson.estimatedMinutes} mnt
                      </span>
                    </div>
                    <p className="mt-1 text-sm font-semibold text-white group-hover:text-[#FFCF8B]">
                      {lesson.title}
                    </p>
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
