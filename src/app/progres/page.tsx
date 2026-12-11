"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Download,
  RotateCcw,
  Upload,
} from "lucide-react";
import { CURRICULUM_PHASES, getAllLessonsFlat } from "@/data/curriculum";
import { useProgress } from "@/lib/progress/useProgress";

export default function ProgresPage() {
  const { progress, hydrated, exportJson, importJson, resetProgress } = useProgress();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [statusMessage, setStatusMessage] = useState<{ kind: "ok" | "err"; text: string } | null>(
    null
  );
  const [confirmReset, setConfirmReset] = useState(false);

  const allLessons = getAllLessonsFlat();
  const totalLessons = allLessons.length;
  const completedLessons = allLessons.filter(
    ({ lesson }) => hydrated && progress.lessons[lesson.id]?.completed
  );
  const solvedChallenges = allLessons.filter(
    ({ lesson }) => hydrated && progress.lessons[lesson.id]?.challengeSolved
  );
  const passedQuizzes = allLessons.filter(
    ({ lesson }) => hydrated && progress.lessons[lesson.id]?.quizPassed
  );
  const lessonsWithNotes = allLessons.filter(
    ({ lesson }) => hydrated && Boolean(progress.lessons[lesson.id]?.notes?.trim())
  );

  const masteryPct =
    totalLessons > 0 ? Math.round((completedLessons.length / totalLessons) * 100) : 0;

  const handleDownloadBackup = () => {
    const dataStr = exportJson();
    const blob = new Blob([dataStr], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `gotodev-progres-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setStatusMessage({ kind: "ok", text: "File cadangan progres JSON berhasil diunduh." });
  };

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const content = String(reader.result ?? "");
      const res = importJson(content);
      if (res.ok) {
        setStatusMessage({ kind: "ok", text: "Progres belajar berhasil dipulihkan dari JSON!" });
      } else {
        setStatusMessage({ kind: "err", text: res.error ?? "Gagal mengimpor file." });
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  };

  const handleConfirmReset = () => {
    resetProgress();
    setConfirmReset(false);
    setStatusMessage({ kind: "ok", text: "Seluruh progres lokal telah di-reset bersih." });
  };

  return (
    <div className="relative overflow-hidden bg-[#050A32] py-14 lg:py-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-1/4 h-[360px] w-[620px] rounded-full opacity-20 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(255,159,63,0.3) 0%, rgba(45,60,180,0.42) 48%, transparent 72%)",
        }}
      />
      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        {/* Top Summary Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[rgba(196,206,255,0.16)] pb-10 lg:flex-row lg:items-end">
          <div>
            <h1 className="font-display text-4xl font-extrabold tracking-[-0.02em] text-white sm:text-5xl">
              Peta Penguasaan Lokal
            </h1>
            <p className="mt-3 max-w-2xl text-base text-[#B8C0EB]">
              Seluruh progres kelulusan bab, tantangan kode, skor kuis, dan catatanmu tersimpan
              otomatis di <code className="font-mono-code text-[#FF9F3F]">localStorage</code>{" "}
              browser ini tanpa perlu akun atau login.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleDownloadBackup}
              className="surface-glass-panel inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-xs font-semibold text-white transition-all hover:border-[#FF9F3F]"
            >
              <Download className="h-4 w-4 text-[#FF9F3F]" />
              <span>Ekspor JSON</span>
            </button>

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="surface-glass-panel inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-xs font-semibold text-white transition-all hover:border-[#FF9F3F]"
            >
              <Upload className="h-4 w-4 text-[#FF9F3F]" />
              <span>Impor JSON</span>
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept=".json,application/json"
              onChange={handleImportFile}
              className="hidden"
            />

            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#EC482C]/45 px-4 py-2.5 text-xs font-semibold text-[#FF9A85] transition-colors hover:bg-[#EC482C]/15"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset</span>
              </button>
            ) : (
              <div className="flex items-center gap-2 rounded-full border border-[#EC482C] bg-[#EC482C]/15 px-3.5 py-1.5 text-xs">
                <span className="text-white">Yakin hapus semua?</span>
                <button
                  type="button"
                  onClick={handleConfirmReset}
                  className="rounded-full bg-[#EC482C] px-3 py-1 font-bold text-white"
                >
                  Ya, Hapus
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="px-1 text-[#D6DCFA] hover:text-white"
                >
                  Batal
                </button>
              </div>
            )}
          </div>
        </div>

        {statusMessage && (
          <div
            className={`mt-6 rounded-xl border px-4 py-3 text-sm ${
              statusMessage.kind === "ok"
                ? "border-[#FF9F3F]/50 bg-[#FF9F3F]/10 text-[#FFE2B8]"
                : "border-[#EC482C] bg-[#EC482C]/15 text-[#FFD0C7]"
            }`}
          >
            {statusMessage.text}
          </div>
        )}

        {/* Metrics Row */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <div className="surface-card-luminous rounded-2xl p-6">
            <p className="text-xs font-semibold text-[#B8C0EB]">Total Penguasaan</p>
            <p className="mt-2 font-display text-4xl font-extrabold tabular-nums text-white">
              {masteryPct}%
            </p>
            <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-[#050A32]">
              <div
                className="h-2 rounded-full bg-gradient-to-r from-[#EC482C] to-[#FF9F3F] transition-all duration-300"
                style={{ width: `${masteryPct}%` }}
              />
            </div>
          </div>

          <div className="surface-glass-panel rounded-2xl p-6">
            <p className="text-xs font-semibold text-[#B8C0EB]">Bab Dikuasai</p>
            <p className="mt-2 font-display text-4xl font-extrabold tabular-nums text-[#FF9F3F]">
              {completedLessons.length} / {totalLessons}
            </p>
            <p className="mt-3 text-xs text-[#8A94CC]">Dari PHP Nol hingga Laravel CRUD</p>
          </div>

          <div className="surface-glass-panel rounded-2xl p-6">
            <p className="text-xs font-semibold text-[#B8C0EB]">Tantangan Kode Lulus</p>
            <p className="mt-2 font-display text-4xl font-extrabold tabular-nums text-white">
              {solvedChallenges.length} / {totalLessons}
            </p>
            <p className="mt-3 text-xs text-[#8A94CC]">Terverifikasi mesin interpreter PHP</p>
          </div>

          <div className="surface-glass-panel rounded-2xl p-6">
            <p className="text-xs font-semibold text-[#B8C0EB]">Kuis Paham Lulus</p>
            <p className="mt-2 font-display text-4xl font-extrabold tabular-nums text-white">
              {passedQuizzes.length} / {totalLessons}
            </p>
            <p className="mt-3 text-xs text-[#8A94CC]">Minimal 2/3 jawaban konseptual benar</p>
          </div>
        </div>

        {/* Mastery Certificate Banner when 100% */}
        {masteryPct === 100 && (
          <div className="surface-card-luminous mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#FF9F3F]/60 p-6">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#FF9F3F]/15">
                <Award className="h-7 w-7 text-[#FF9F3F]" />
              </div>
              <div>
                <h2 className="font-display text-xl font-bold text-white">
                  Selamat! Seluruh 26 Bab PHP → Laravel Telah Dikuasai
                </h2>
                <p className="mt-1 text-sm text-[#D6DCFA]">
                  Kamu sudah menuntaskan fondasi web, logika PHP, keamanan PDO, OOP/MVC, hingga
                  arsitektur Laravel. Saatnya bangun proyek nyatamu di komputer lokal!
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Phase Breakdown Matrix */}
        <div className="mt-12 space-y-6">
          <h2 className="font-display text-2xl font-bold text-white">Rincian Progres per Fase</h2>

          {CURRICULUM_PHASES.map((phase) => {
            const done = phase.lessons.filter(
              (l) => hydrated && progress.lessons[l.id]?.completed
            ).length;
            const pct = Math.round((done / phase.lessons.length) * 100);

            return (
              <div
                key={phase.id}
                className="surface-glass-panel rounded-2xl p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <span className="font-mono-code text-xs font-bold text-[#FF9F3F]">
                      FASE {phase.number}
                    </span>
                    <h3 className="font-display text-xl font-bold text-white">{phase.title}</h3>
                  </div>
                  <span className="font-mono-code text-sm font-bold tabular-nums text-white">
                    {done}/{phase.lessons.length} ({pct}%)
                  </span>
                </div>

                <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-[#050A32]">
                  <div
                    className="h-2 rounded-full bg-gradient-to-r from-[#EC482C] to-[#FF9F3F] transition-all duration-300"
                    style={{ width: `${pct}%` }}
                  />
                </div>

                <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                  {phase.lessons.map((lesson) => {
                    const lp = hydrated ? progress.lessons[lesson.id] : undefined;
                    return (
                      <Link
                        key={lesson.id}
                        href={`/belajar/${phase.slug}/${lesson.slug}`}
                        className="flex items-center justify-between gap-3 rounded-xl border border-[rgba(196,206,255,0.14)] bg-[#060B36]/80 px-4 py-3 text-xs transition-all hover:border-[#EC482C]/70 hover:bg-[#141A64]/65"
                      >
                        <div className="min-w-0">
                          <p className="truncate font-semibold text-white">
                            {lesson.order}. {lesson.title}
                          </p>
                          <p className="mt-0.5 text-[11px] tabular-nums text-[#8A94CC]">
                            {lp?.quizTotal
                              ? `Kuis ${lp.quizScore}/${lp.quizTotal}`
                              : "Belum kuis"}{" "}
                            · {lp?.challengeSolved ? "Tantangan OK" : "Belum latihan"}
                          </p>
                        </div>
                        <CheckCircle2
                          className={`h-4 w-4 shrink-0 ${
                            lp?.completed ? "text-[#FF9F3F]" : "text-[#8A94CC]/30"
                          }`}
                        />
                      </Link>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* Collected Personal Notes */}
        <div className="mt-14 border-t border-[rgba(196,206,255,0.16)] pt-10">
          <h2 className="font-display text-2xl font-bold text-white">
            Catatan Pemahaman Saya ({lessonsWithNotes.length})
          </h2>
          {lessonsWithNotes.length === 0 ? (
            <div className="surface-glass-panel mt-4 rounded-2xl p-6 text-sm text-[#B8C0EB]">
              <p>Belum ada catatan pribadi yang ditulis di halaman materi.</p>
              <Link
                href="/belajar/php-nol-dan-dasar/cara-kerja-web-dan-php"
                className="mt-3 inline-flex items-center gap-1.5 font-semibold text-[#FF9F3F] hover:text-[#FFCF8B]"
              >
                <span>Mulai dari Bab 01</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          ) : (
            <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
              {lessonsWithNotes.map(({ phase, lesson }) => (
                <Link
                  key={lesson.id}
                  href={`/belajar/${phase.slug}/${lesson.slug}`}
                  className="surface-glass-panel rounded-2xl p-5 transition-all hover:border-[#FF9F3F]/60"
                >
                  <p className="font-mono-code text-xs text-[#FF9F3F]">
                    Fase {phase.number} · {lesson.title}
                  </p>
                  <p className="mt-2 whitespace-pre-line text-sm text-[#E4E9FF]">
                    {progress.lessons[lesson.id]?.notes}
                  </p>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
