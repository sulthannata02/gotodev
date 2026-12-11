"use client";

import { useRef } from "react";
import Link from "next/link";
import { ArrowRight, BookOpenCheck, Cpu, HardDrive, ShieldCheck } from "lucide-react";
import { getAllLessonsFlat } from "@/data/curriculum";
import { useScrollParallax } from "@/lib/motion/useScrollParallax";
import { useProgress } from "@/lib/progress/useProgress";

const PILLARS = [
  {
    icon: BookOpenCheck,
    title: "Analogi & Mental Model",
    desc: "Setiap materi dibuka dengan alasan mengapa konsep itu dibutuhkan dan visual alurnya sebelum masuk sintaks.",
  },
  {
    icon: Cpu,
    title: "Simulator PHP + Trace",
    desc: "Eksekusi kode PHP langsung di browser sambil mengintip isi variabel di memori langkah demi langkah.",
  },
  {
    icon: ShieldCheck,
    title: "Tantangan & Kuis Paham",
    desc: "Bukan baca pasif—tiap bab punya latihan perbaikan kode dan kuis konseptual berpenjelasan langsung.",
  },
  {
    icon: HardDrive,
    title: "Nol Login · Simpan Lokal",
    desc: "Semua progres kelulusan, skor kuis, dan catatan belajarmu aman tersimpan di localStorage browser.",
  },
];

export function MasteryGuaranteeSection() {
  const sectionRef = useRef<HTMLElement>(null);
  useScrollParallax(sectionRef, { mode: "section" });

  const { progress, hydrated } = useProgress();
  const totalLessons = getAllLessonsFlat().length;
  const completedCount = Object.values(progress.lessons).filter((l) => l.completed).length;
  const percent = totalLessons > 0 ? Math.round((completedCount / totalLessons) * 100) : 0;

  return (
    <section
      ref={sectionRef}
      className="relative z-20 border-t border-white/10 bg-[#070D3E] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <h2 className="font-display text-3xl font-bold tracking-[-0.02em] text-white sm:text-4xl">
              Dirancang Agar Paham, Bukan Sekadar Hafal
            </h2>
            <p className="mt-3 max-w-2xl text-base text-[#B8C0EB]">
              Empat tahap penguasaan yang konsisten di seluruh 26 bab dari nol pemrograman sampai
              siap membangun proyek Laravel.
            </p>
          </div>

          <Link
            href="/progres"
            className="inline-flex shrink-0 items-center gap-2 rounded-full border border-white/20 bg-white/[0.04] px-6 py-2.5 text-sm font-semibold text-white transition-all hover:border-[#FF9F3F] hover:bg-[#FF9F3F]/10 hover:text-[#FFCF8B]"
          >
            <span className="tabular-nums">
              {hydrated ? `Peta Progres (${percent}%)` : "Peta Progres"}
            </span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="parallax-guarantee-grid mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="surface-glass-panel rounded-2xl border border-white/12 p-6 transition-transform duration-300 hover:-translate-y-1 hover:border-white/25"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#FF9F3F]/12 ring-1 ring-[#FF9F3F]/30">
                  <Icon className="h-5 w-5 text-[#FF9F3F]" strokeWidth={1.75} />
                </span>
                <h3 className="mt-5 font-display text-lg font-bold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#B8C0EB]">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
