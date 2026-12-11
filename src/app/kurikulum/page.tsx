"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2, Clock, Sparkles } from "lucide-react";
import { CURRICULUM_PHASES, LARAVEL_BRIDGE_CATALOG } from "@/data/curriculum";
import { useProgress } from "@/lib/progress/useProgress";
import { PhpSyntaxCode } from "@/components/learn/PhpSyntaxCode";

export default function KurikulumPage() {
  const { progress, hydrated } = useProgress();

  return (
    <div className="relative overflow-hidden bg-[#050A32] py-14 lg:py-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-[380px] w-[760px] -translate-x-1/2 rounded-full opacity-20 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(236,72,44,0.35) 0%, rgba(45,60,180,0.45) 45%, transparent 72%)",
        }}
      />
      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        {/* Header matching referensi ui.mp4 section rhythm */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-start">
          <div>
            <h1 className="font-display text-4xl font-extrabold tracking-[-0.02em] text-white sm:text-5xl">
              Kurikulum Lengkap
              <br />
              PHP ke Laravel
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#B8C0EB]">
              Total 5 fase berurutan dan 26 bab praktik. Setiap bab memiliki analogi mental model,
              bedah baris kode, sandbox eksekusi + trace memori, tantangan, dan kuis pemahaman.
            </p>
          </div>

          <div className="flex items-center gap-4 pt-2 md:w-72">
            <div className="h-px flex-1 bg-[rgba(196,206,255,0.2)]" />
            <span className="inline-flex items-center gap-2 text-xs font-medium text-[#B8C0EB]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#EC482C]" />
              26 Bab Terpadu
            </span>
          </div>
        </div>

        {/* 5 Sequential Phases */}
        <div className="mt-14 space-y-10">
          {CURRICULUM_PHASES.map((phase) => {
            const doneCount = phase.lessons.filter(
              (l) => hydrated && progress.lessons[l.id]?.completed
            ).length;
            const totalMinutes = phase.lessons.reduce((acc, l) => acc + l.estimatedMinutes, 0);

            return (
              <section
                key={phase.id}
                className="surface-glass-panel rounded-2xl p-6 sm:p-8"
              >
                <div className="flex flex-col justify-between gap-4 border-b border-[rgba(196,206,255,0.14)] pb-6 lg:flex-row lg:items-end">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-3 text-xs font-semibold tabular-nums">
                      <span className="rounded-full bg-[#EC482C] px-3 py-1 text-white shadow-[0_6px_14px_rgba(236,72,44,0.28)]">
                        Fase {phase.number}
                      </span>
                      <span className="text-[#FF9F3F]">
                        {doneCount}/{phase.lessons.length} Bab Dikuasai
                      </span>
                      <span className="text-[#8A94CC]">· ~{totalMinutes} menit</span>
                    </div>
                    <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
                      {phase.title}
                    </h2>
                    <p className="max-w-3xl text-sm leading-relaxed text-[#B8C0EB]">
                      {phase.description}
                    </p>
                  </div>

                  <div className="shrink-0 rounded-xl border border-[rgba(196,206,255,0.16)] bg-[#060B36]/90 p-4 text-xs lg:max-w-xs">
                    <p className="font-semibold text-[#FF9F3F]">Output Penguasaan</p>
                    <p className="mt-1 leading-relaxed text-[#D6DCFA]">{phase.outcome}</p>
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {phase.lessons.map((lesson) => {
                    const lState = hydrated ? progress.lessons[lesson.id] : undefined;
                    const isDone = Boolean(lState?.completed);
                    const challengeDone = Boolean(lState?.challengeSolved);
                    const quizDone = Boolean(lState?.quizPassed);

                    return (
                      <Link
                        key={lesson.id}
                        href={`/belajar/${phase.slug}/${lesson.slug}`}
                        className={`group flex flex-col justify-between rounded-xl border p-5 transition-all duration-200 ${
                          isDone
                            ? "surface-card-luminous border-[#FF9F3F]/45"
                            : "border-[rgba(196,206,255,0.14)] bg-[#141A64]/65 hover:-translate-y-0.5 hover:border-[#EC482C]/70 hover:bg-[#1B227A] hover:shadow-[0_12px_28px_rgba(4,7,38,0.45)]"
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2 text-xs tabular-nums">
                            <span className="font-mono-code font-semibold text-[#FF9F3F]">
                              {phase.number}.{lesson.order}
                            </span>
                            <div className="flex items-center gap-2 text-[#8A94CC]">
                              <span className="inline-flex items-center gap-1">
                                <Clock className="h-3 w-3" />
                                {lesson.estimatedMinutes}m
                              </span>
                              <CheckCircle2
                                className={`h-4 w-4 ${
                                  isDone ? "text-[#FF9F3F]" : "text-[#8A94CC]/35"
                                }`}
                              />
                            </div>
                          </div>

                          <h3 className="mt-2.5 font-display text-base font-bold text-white group-hover:text-[#FFCF8B]">
                            {lesson.title}
                          </h3>
                          <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#B8C0EB]">
                            {lesson.subtitle}
                          </p>
                        </div>

                        <div className="mt-4 flex items-center justify-between border-t border-[rgba(196,206,255,0.12)] pt-3 text-[11px]">
                          <div className="flex items-center gap-2 text-[#8A94CC]">
                            {challengeDone && <span className="text-[#FF9F3F]">Latihan OK</span>}
                            {quizDone && <span className="text-[#FF9F3F]">Kuis OK</span>}
                            {!challengeDone && !quizDone && <span>Klik untuk mulai</span>}
                          </div>
                          <ArrowRight className="h-3.5 w-3.5 text-[#EC482C] transition-transform group-hover:translate-x-0.5" />
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>

        {/* Jembatan PHP Native -> Laravel */}
        <section id="jembatan" className="mt-20 border-t border-[rgba(196,206,255,0.16)] pt-16">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <h2 className="flex items-center gap-2.5 font-display text-3xl font-bold text-white sm:text-4xl">
                <Sparkles className="h-7 w-7 text-[#FF9F3F]" />
                <span>Jembatan PHP Native → Laravel</span>
              </h2>
              <p className="mt-3 max-w-2xl text-base text-[#B8C0EB]">
                Peta perbandingan langsung agar kamu selalu sadar bahwa setiap fitur Laravel berakar
                dari konsep PHP murni yang sudah kamu kuasai di Fase 01–04.
              </p>
            </div>
            <Link
              href="/playground"
              className="inline-flex items-center gap-2 rounded-full bg-[#EC482C] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(236,72,44,0.3)] transition-all hover:-translate-y-0.5 hover:bg-[#F7593D]"
            >
              <span>Uji di Laboratorium</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 space-y-6">
            {LARAVEL_BRIDGE_CATALOG.map((item) => (
              <div
                key={item.topic}
                className="surface-glass-panel rounded-2xl p-6"
              >
                <h3 className="font-display text-xl font-bold text-white">{item.topic}</h3>
                <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
                  <div className="rounded-xl border border-[rgba(196,206,255,0.14)] bg-[#060B36] p-4">
                    <p className="text-xs font-bold text-[#8A94CC]">PHP Native</p>
                    <p className="mt-1 text-xs text-[#B8C0EB]">{item.phpNativeNote}</p>
                    <div className="mt-3 rounded-lg border border-[rgba(196,206,255,0.1)] bg-[#040826] p-3.5">
                      <PhpSyntaxCode
                        code={item.phpNativeCode}
                        className="overflow-x-auto text-xs leading-relaxed"
                      />
                    </div>
                  </div>
                  <div className="surface-card-luminous rounded-xl border border-[#FF9F3F]/35 p-4">
                    <p className="text-xs font-bold text-[#FF9F3F]">Padanan Laravel</p>
                    <p className="mt-1 text-xs text-[#E4E9FF]">{item.laravelNote}</p>
                    <div className="mt-3 rounded-lg border border-[rgba(255,159,63,0.18)] bg-[#040826]/90 p-3.5">
                      <PhpSyntaxCode
                        code={item.laravelCode}
                        className="overflow-x-auto text-xs leading-relaxed"
                      />
                    </div>
                  </div>
                </div>
                <p className="mt-3 text-sm text-[#D6DCFA]">
                  <strong className="text-[#FF9F3F]">Kenapa ini penting:</strong>{" "}
                  {item.whyLaravelBetter}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
