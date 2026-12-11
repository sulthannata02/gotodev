"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  BookmarkCheck,
  CheckCircle2,
  ChevronDown,
  Clock,
  HelpCircle,
  Lightbulb,
  Sparkles,
  Wrench,
} from "lucide-react";
import type { Lesson, LessonProgress, Phase } from "@/types/curriculum";
import { executePhp, type PhpExecutionResult } from "@/lib/php-engine/index";
import {
  validateChallengeCode,
  type ChallengeValidationResult,
} from "@/lib/php-engine/challenge-validator";
import { useProgress } from "@/lib/progress/useProgress";
import { AnnotatedCodeBlock } from "./AnnotatedCodeBlock";
import { InteractiveDiagram } from "./InteractiveDiagram";
import { PhpSandboxPanel } from "./PhpSandboxPanel";
import { PhpSyntaxCode } from "./PhpSyntaxCode";

interface LessonWorkspaceProps {
  phase: Phase;
  lesson: Lesson;
  prevLesson: { phase: Phase; lesson: Lesson } | null;
  nextLesson: { phase: Phase; lesson: Lesson } | null;
}

export function LessonWorkspace({
  phase,
  lesson,
  prevLesson,
  nextLesson,
}: LessonWorkspaceProps) {
  const { progress, hydrated, updateLesson } = useProgress();
  const currentPath = `/belajar/${phase.slug}/${lesson.slug}`;
  const lessonState = progress.lessons[lesson.id];

  useEffect(() => {
    if (!hydrated) return;
    if (progress.lastVisitedPath !== currentPath) {
      updateLesson(
        lesson.id,
        { quizTotal: lesson.quiz.length },
        { lastVisitedPath: currentPath }
      );
    }
  }, [hydrated, lesson.id, lesson.quiz.length, currentPath, progress.lastVisitedPath, updateLesson]);

  return (
    <LessonWorkspaceInner
      key={hydrated ? `${lesson.id}-ready` : `${lesson.id}-ssr`}
      phase={phase}
      lesson={lesson}
      prevLesson={prevLesson}
      nextLesson={nextLesson}
      lessonState={lessonState}
      hydrated={hydrated}
      currentPath={currentPath}
      updateLesson={updateLesson}
    />
  );
}

interface LessonWorkspaceInnerProps extends LessonWorkspaceProps {
  lessonState: LessonProgress | undefined;
  hydrated: boolean;
  currentPath: string;
  updateLesson: (
    lessonId: string,
    patch: Partial<LessonProgress>,
    meta?: { lastVisitedPath?: string }
  ) => void;
}

function LessonWorkspaceInner({
  phase,
  lesson,
  prevLesson,
  nextLesson,
  lessonState,
  hydrated,
  currentPath,
  updateLesson,
}: LessonWorkspaceInnerProps) {
  const initialCode = lessonState?.savedCode || lesson.sandboxPreset.starterCode;

  const [sandboxCode, setSandboxCode] = useState(initialCode);
  const [sandboxDefault, setSandboxDefault] = useState(lesson.sandboxPreset.starterCode);
  const [externalResult, setExternalResult] = useState<PhpExecutionResult | null>(() =>
    lessonState?.savedCode ? executePhp(lessonState.savedCode) : null
  );
  const [challengeResult, setChallengeResult] = useState<ChallengeValidationResult | null>(null);
  const [showHints, setShowHints] = useState(false);
  const [showSolution, setShowSolution] = useState(false);

  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  const [notes, setNotes] = useState(lessonState?.notes ?? "");
  const [checkedItems, setCheckedItems] = useState<Record<number, boolean>>({});
  const [notesSavedNotice, setNotesSavedNotice] = useState(false);

  const handleLoadToSandbox = (newCode: string, defaultRef?: string) => {
    setSandboxCode(newCode);
    if (defaultRef) setSandboxDefault(defaultRef);
    setExternalResult(executePhp(newCode));
    updateLesson(lesson.id, { savedCode: newCode }, { lastVisitedPath: currentPath });
  };

  const handleSandboxCodeChange = (next: string) => {
    setSandboxCode(next);
    updateLesson(lesson.id, { savedCode: next }, { lastVisitedPath: currentPath });
  };

  const handleLoadChallengeStarter = () => {
    setSandboxDefault(lesson.challenge.starterCode);
    setSandboxCode(lesson.challenge.starterCode);
    setExternalResult(executePhp(lesson.challenge.starterCode));
    setChallengeResult(null);
  };

  const handleVerifyChallenge = () => {
    const res = validateChallengeCode(sandboxCode, lesson.challenge);
    setChallengeResult(res);
    setExternalResult(res.execution);
    if (res.passed) {
      updateLesson(
        lesson.id,
        { challengeSolved: true, savedCode: sandboxCode },
        { lastVisitedPath: currentPath }
      );
    }
  };

  const handleSubmitQuiz = () => {
    setQuizSubmitted(true);
    let score = 0;
    for (const q of lesson.quiz) {
      if (answers[q.id] === q.correctIndex) score++;
    }
    const passed = score >= Math.ceil(lesson.quiz.length * 0.66);
    updateLesson(
      lesson.id,
      {
        quizScore: score,
        quizTotal: lesson.quiz.length,
        quizPassed: passed,
      },
      { lastVisitedPath: currentPath }
    );
  };

  const handleSaveNotes = () => {
    updateLesson(lesson.id, { notes }, { lastVisitedPath: currentPath });
    setNotesSavedNotice(true);
    setTimeout(() => setNotesSavedNotice(false), 2000);
  };

  const handleToggleCompleted = () => {
    const nextDone = !(lessonState?.completed ?? false);
    updateLesson(
      lesson.id,
      {
        completed: nextDone,
        quizTotal: lesson.quiz.length,
        notes,
      },
      { lastVisitedPath: currentPath }
    );
  };

  const isCompleted = hydrated && Boolean(lessonState?.completed);
  const isChallengeSolved = hydrated && Boolean(lessonState?.challengeSolved);
  const isQuizPassed = hydrated && Boolean(lessonState?.quizPassed);

  const computedQuizScore = lesson.quiz.reduce(
    (acc, q) => acc + (answers[q.id] === q.correctIndex ? 1 : 0),
    0
  );

  return (
    <div className="bg-[#050A32] pb-24">
      {/* Top Wayfinding Bar */}
      <div className="border-b border-white/10 bg-[#070D3E]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-4 lg:px-10">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#B8C0EB]">
            <Link href="/kurikulum" className="hover:text-white">
              Kurikulum
            </Link>
            <span>/</span>
            <span className="tabular-nums text-[#FF9F3F]">
              Fase {phase.number}: {phase.shortTitle}
            </span>
            <span>/</span>
            <span className="font-semibold text-white">Bab {lesson.order}</span>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.05] px-3 py-1 text-xs tabular-nums text-[#B8C0EB]">
              <Clock className="h-3.5 w-3.5 text-[#FF9F3F]" />
              {lesson.estimatedMinutes} menit
            </span>
            <span
              className={`rounded-full px-3.5 py-1 text-xs font-semibold ${
                isCompleted
                  ? "bg-[#FF9F3F]/20 text-[#FFCF8B] ring-1 ring-[#FF9F3F]/40"
                  : "border border-white/15 bg-white/[0.04] text-[#B8C0EB]"
              }`}
            >
              {isCompleted ? "Bab Dikuasai" : "Sedang Dipelajari"}
            </span>
          </div>
        </div>
      </div>

      {/* Main Split Workspace */}
      <div className="mx-auto mt-8 grid max-w-7xl grid-cols-1 gap-8 px-6 lg:grid-cols-12 lg:px-10">
        <article className="lg:col-span-7 space-y-8 min-w-0">
          <header className="max-w-[68ch]">
            <h1 className="font-display text-3xl font-extrabold leading-tight tracking-[-0.02em] text-white sm:text-4xl">
              {lesson.title}
            </h1>
            <p className="mt-3 text-lg leading-relaxed text-[#DCE2FF]">{lesson.subtitle}</p>
          </header>

          <section className="surface-glass-panel max-w-[68ch] rounded-2xl border border-white/12 p-6">
            <h2 className="flex items-start gap-2.5 font-display text-lg font-bold text-[#FF9F3F]">
              <HelpCircle className="mt-0.5 h-5 w-5 shrink-0" />
              <span>Mengapa Konsep Ini Penting?</span>
            </h2>
            <p className="mt-2.5 text-base leading-relaxed text-[#E4E9FF]">
              {lesson.whyItMatters}
            </p>
          </section>

          <section className="surface-card-luminous max-w-[68ch] rounded-2xl border border-white/12 p-6">
            <h2 className="flex items-start gap-2.5 font-display text-lg font-bold text-white">
              <Lightbulb className="mt-0.5 h-5 w-5 shrink-0 text-[#FF9F3F]" />
              <span>Analogi: {lesson.analogy.title}</span>
            </h2>
            <p className="mt-2.5 whitespace-pre-line text-base leading-relaxed text-[#DCE2FF]">
              {lesson.analogy.body}
            </p>
          </section>

          <section>
            <InteractiveDiagram
              title={lesson.diagram.title}
              caption={lesson.diagram.caption}
              steps={lesson.diagram.steps}
            />
          </section>

          <section className="max-w-[68ch] space-y-8 pt-2">
            {lesson.coreSections.map((sec) => (
              <div key={sec.heading} className="space-y-4">
                <h2 className="font-display text-2xl font-bold text-white">{sec.heading}</h2>
                {sec.paragraphs.map((p, idx) => (
                  <p
                    key={idx}
                    className="whitespace-pre-line text-base leading-[1.75] text-[#DCE2FF]"
                  >
                    {p}
                  </p>
                ))}

                {sec.callout && (
                  <div
                    className={`rounded-2xl border p-5 ${
                      sec.callout.kind === "pitfall"
                        ? "border-[#EC482C]/45 bg-[#EC482C]/10"
                        : sec.callout.kind === "laravel-bridge"
                          ? "border-[#FF9F3F]/40 bg-[#181E72]/90"
                          : "border-white/15 bg-[#0E1352]"
                    }`}
                  >
                    <p
                      className={`text-sm font-bold ${
                        sec.callout.kind === "pitfall" ? "text-[#FF9A85]" : "text-[#FF9F3F]"
                      }`}
                    >
                      {sec.callout.title}
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#E4E9FF]">
                      {sec.callout.text}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </section>

          <section>
            <AnnotatedCodeBlock
              title={lesson.annotatedExample.title}
              summary={lesson.annotatedExample.summary}
              code={lesson.annotatedExample.code}
              annotations={lesson.annotatedExample.annotations}
              onLoadToSandbox={(c) => handleLoadToSandbox(c, c)}
            />
          </section>

          {lesson.laravelBridge && (
            <section className="surface-glass-panel rounded-2xl border border-[#FF9F3F]/30 p-6">
              <h2 className="flex items-center gap-2 font-display text-xl font-bold text-white">
                <Sparkles className="h-5 w-5 text-[#FF9F3F]" />
                <span>Jembatan PHP Native → Laravel: {lesson.laravelBridge.topic}</span>
              </h2>
              <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="min-w-0 rounded-xl border border-white/10 bg-[#040826] p-4">
                  <p className="text-xs font-bold text-[#8A94CC]">Cara PHP Native</p>
                  <p className="mt-1 text-xs text-[#B8C0EB]">
                    {lesson.laravelBridge.phpNativeNote}
                  </p>
                  <PhpSyntaxCode
                    code={lesson.laravelBridge.phpNativeCode}
                    className="mt-2.5 text-[11px]"
                  />
                </div>
                <div className="min-w-0 rounded-xl border border-[#FF9F3F]/30 bg-[#141A64] p-4">
                  <p className="text-xs font-bold text-[#FF9F3F]">Cara Laravel</p>
                  <p className="mt-1 text-xs text-[#E4E9FF]">
                    {lesson.laravelBridge.laravelNote}
                  </p>
                  <PhpSyntaxCode
                    code={lesson.laravelBridge.laravelCode}
                    className="mt-2.5 text-[11px]"
                  />
                </div>
              </div>
              <p className="mt-3 text-sm text-[#DCE2FF]">
                <strong className="text-[#FF9F3F]">Mengapa lebih baik:</strong>{" "}
                {lesson.laravelBridge.whyLaravelBetter}
              </p>
            </section>
          )}

          <section className="surface-card-luminous rounded-2xl border border-white/15 p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="flex items-center gap-2 font-display text-xl font-bold text-white">
                <Wrench className="h-5 w-5 text-[#EC482C]" />
                <span>{lesson.challenge.title}</span>
              </h2>
              {isChallengeSolved && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FF9F3F]/20 px-3 py-1 text-xs font-bold text-[#FFCF8B] ring-1 ring-[#FF9F3F]/35">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Tantangan Lulus
                </span>
              )}
            </div>

            <p className="mt-3 text-sm leading-relaxed text-[#E4E9FF]">
              {lesson.challenge.instruction}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleLoadChallengeStarter}
                className="rounded-full border border-white/25 bg-[#050A32]/80 px-4 py-2 text-xs font-semibold text-white transition-colors hover:border-[#FF9F3F]"
              >
                Muat Kode Tantangan ke Editor
              </button>

              <button
                type="button"
                onClick={handleVerifyChallenge}
                className="rounded-full bg-[#EC482C] px-5 py-2 text-xs font-bold text-white shadow-[0_6px_18px_rgba(236,72,44,0.35)] transition-colors hover:bg-[#F7593D]"
              >
                Verifikasi Jawaban di Editor
              </button>

              <button
                type="button"
                onClick={() => setShowHints((v) => !v)}
                className="inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-medium text-[#FF9F3F] hover:bg-white/[0.06] hover:text-white"
              >
                <span>{showHints ? "Sembunyikan Petunjuk" : "Butuh Petunjuk?"}</span>
                <ChevronDown className="h-3.5 w-3.5" />
              </button>
            </div>

            {showHints && (
              <div className="mt-4 rounded-xl border border-white/10 bg-[#080E42] p-4 text-xs text-[#DCE2FF]">
                <ul className="list-disc space-y-1.5 pl-4">
                  {lesson.challenge.hints.map((h, i) => (
                    <li key={i}>{h}</li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={() => setShowSolution((v) => !v)}
                  className="mt-3 text-xs font-semibold text-[#FF9F3F] underline underline-offset-4"
                >
                  {showSolution ? "Tutup Solusi Referensi" : "Intip Solusi Referensi"}
                </button>
                {showSolution && (
                  <div className="mt-2 rounded-xl border border-white/10 bg-[#040826] p-3">
                    <PhpSyntaxCode code={lesson.challenge.solutionCode} className="text-[11px]" />
                  </div>
                )}
              </div>
            )}

            {challengeResult && (
              <div
                className={`mt-4 rounded-xl border p-4 text-xs ${
                  challengeResult.passed
                    ? "border-[#FF9F3F]/60 bg-[#FF9F3F]/10"
                    : "border-[#EC482C]/60 bg-[#EC482C]/15"
                }`}
              >
                <p className="font-bold text-white">{challengeResult.feedback}</p>
                <ul className="mt-2.5 space-y-1.5">
                  {challengeResult.checks.map((chk) => (
                    <li key={chk.label} className="flex items-center gap-2">
                      {chk.ok ? (
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#FF9F3F]" />
                      ) : (
                        <AlertCircle className="h-4 w-4 shrink-0 text-[#FF9A85]" />
                      )}
                      <span className={chk.ok ? "text-[#E4E9FF]" : "text-[#FFD0C7]"}>
                        {chk.label}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </section>

          <section className="surface-glass-panel rounded-2xl border border-white/12 p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-xl font-bold text-white">
                  Kuis Gerbang Pemahaman
                </h2>
                <p className="mt-1 text-xs text-[#B8C0EB]">
                  Jawab pertanyaan konseptual berikut untuk memastikan kamu tidak sekadar menyalin
                  kode.
                </p>
              </div>
              {isQuizPassed && (
                <span className="rounded-full bg-[#FF9F3F]/20 px-3 py-1 text-xs font-bold tabular-nums text-[#FFCF8B] ring-1 ring-[#FF9F3F]/35">
                  Lulus ({lessonState?.quizScore}/{lesson.quiz.length})
                </span>
              )}
            </div>

            <div className="mt-6 space-y-5">
              {lesson.quiz.map((q, qIdx) => {
                const chosen = answers[q.id];
                const isCorrect = chosen === q.correctIndex;
                return (
                  <div
                    key={q.id}
                    className="rounded-xl border border-white/10 bg-[#080E42]/85 p-4"
                  >
                    <p className="text-sm font-semibold text-white">
                      <span className="tabular-nums text-[#FF9F3F]">{qIdx + 1}.</span> {q.prompt}
                    </p>
                    <div className="mt-3 space-y-2">
                      {q.options.map((opt, optIdx) => {
                        const selected = chosen === optIdx;
                        let optionStyle =
                          "border-white/10 bg-[#131861]/80 text-[#DCE2FF] hover:border-white/35";
                        if (quizSubmitted) {
                          if (optIdx === q.correctIndex) {
                            optionStyle = "border-[#FF9F3F] bg-[#FF9F3F]/15 text-white";
                          } else if (selected && !isCorrect) {
                            optionStyle = "border-[#EC482C] bg-[#EC482C]/20 text-[#FFD0C7]";
                          }
                        } else if (selected) {
                          optionStyle = "border-[#EC482C] bg-[#EC482C]/20 text-white";
                        }

                        return (
                          <button
                            key={optIdx}
                            type="button"
                            onClick={() => {
                              setAnswers((prev) => ({ ...prev, [q.id]: optIdx }));
                              if (quizSubmitted) setQuizSubmitted(false);
                            }}
                            className={`flex w-full items-start gap-2.5 rounded-xl border px-3.5 py-2.5 text-left text-xs leading-relaxed transition-colors ${optionStyle}`}
                          >
                            <span className="mt-0.5 font-mono-code font-bold text-[#FF9F3F]">
                              {String.fromCharCode(65 + optIdx)}.
                            </span>
                            <span>{opt}</span>
                          </button>
                        );
                      })}
                    </div>

                    {quizSubmitted && (
                      <div className="mt-3 border-t border-white/10 pt-2.5 text-xs">
                        <p
                          className={`font-semibold ${
                            isCorrect ? "text-[#FF9F3F]" : "text-[#FF9A85]"
                          }`}
                        >
                          {isCorrect ? "Benar!" : "Belum tepat."}
                        </p>
                        <p className="mt-1 leading-relaxed text-[#DCE2FF]">{q.explanation}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
              <button
                type="button"
                disabled={Object.keys(answers).length < lesson.quiz.length}
                onClick={handleSubmitQuiz}
                className="rounded-full bg-[#EC482C] px-6 py-2.5 text-xs font-bold text-white shadow-[0_6px_18px_rgba(236,72,44,0.35)] transition-colors hover:bg-[#F7593D] disabled:cursor-not-allowed disabled:opacity-40"
              >
                Periksa Jawaban Kuis
              </button>

              {quizSubmitted && (
                <p className="text-sm font-semibold tabular-nums text-white">
                  Skor kamu: {computedQuizScore} / {lesson.quiz.length}
                </p>
              )}
            </div>
          </section>

          <section className="surface-glass-panel rounded-2xl border border-white/12 p-6 space-y-6">
            <div>
              <h2 className="font-display text-lg font-bold text-white">
                Checklist Pemahaman Diri
              </h2>
              <div className="mt-3 space-y-2">
                {lesson.masteryChecklist.map((item, i) => (
                  <label
                    key={i}
                    className="flex cursor-pointer items-start gap-3 rounded-xl border border-white/10 bg-[#080E42]/80 p-3.5 text-sm text-[#DCE2FF]"
                  >
                    <input
                      type="checkbox"
                      checked={Boolean(checkedItems[i] || isCompleted)}
                      onChange={(e) =>
                        setCheckedItems((prev) => ({ ...prev, [i]: e.target.checked }))
                      }
                      className="mt-1 h-4 w-4 accent-[#EC482C]"
                    />
                    <span>{item}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label htmlFor="lesson-notes" className="font-display text-sm font-bold text-white">
                  Catatan Pemahaman Saya (Tersimpan Lokal)
                </label>
                {notesSavedNotice && (
                  <span className="text-xs font-semibold text-[#FF9F3F]">Tersimpan!</span>
                )}
              </div>
              <textarea
                id="lesson-notes"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                onBlur={handleSaveNotes}
                placeholder="Tulis rangkuman dengan bahasamu sendiri supaya makin nempel..."
                className="mt-2 w-full rounded-xl border border-white/15 bg-[#050A32] p-3.5 text-sm text-white placeholder-[#8A94CC]"
              />
              <button
                type="button"
                onClick={handleSaveNotes}
                className="mt-2 rounded-full border border-white/20 bg-white/[0.04] px-4 py-1.5 text-xs font-semibold text-[#DCE2FF] hover:border-[#FF9F3F] hover:text-white"
              >
                Simpan Catatan
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
              <button
                type="button"
                onClick={handleToggleCompleted}
                className={`inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold transition-colors ${
                  isCompleted
                    ? "bg-[#FF9F3F] text-[#050A32] hover:bg-[#FFB266]"
                    : "bg-[#EC482C] text-white shadow-[0_8px_22px_rgba(236,72,44,0.4)] hover:bg-[#F7593D]"
                }`}
              >
                <BookmarkCheck className="h-4 w-4" />
                <span>
                  {isCompleted ? "Bab Sudah Dikuasai (Batalkan)" : "Tandai Bab Ini Dikuasai"}
                </span>
              </button>

              <div className="flex items-center gap-3">
                {prevLesson && (
                  <Link
                    href={`/belajar/${prevLesson.phase.slug}/${prevLesson.lesson.slug}`}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-4 py-2.5 text-xs font-semibold text-[#DCE2FF] hover:border-white hover:text-white"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    <span>Sebelumnya</span>
                  </Link>
                )}
                {nextLesson && (
                  <Link
                    href={`/belajar/${nextLesson.phase.slug}/${nextLesson.lesson.slug}`}
                    className="inline-flex items-center gap-1.5 rounded-full bg-white px-5 py-2.5 text-xs font-bold text-[#050A32] hover:bg-[#E8ECFF]"
                  >
                    <span>Bab Berikutnya</span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#EC482C]" />
                  </Link>
                )}
              </div>
            </div>
          </section>
        </article>

        <aside className="lg:col-span-5 min-w-0">
          <div className="lg:sticky lg:top-20 lg:h-[calc(100vh-6.5rem)]">
            <PhpSandboxPanel
              code={sandboxCode}
              onChangeCode={handleSandboxCodeChange}
              defaultCode={sandboxDefault}
              isLaravelMode={Boolean(lesson.isLaravelMode)}
              showRequestControls={phase.id === "phase-03"}
              externalResult={externalResult}
              onClearExternalResult={() => setExternalResult(null)}
            />
          </div>
        </aside>
      </div>
    </div>
  );
}
