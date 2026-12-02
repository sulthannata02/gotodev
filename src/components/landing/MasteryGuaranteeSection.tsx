"use client";

import Link from "next/link";
import { ArrowRight, BookOpenCheck, Cpu, HardDrive, ShieldCheck } from "lucide-react";
import { getAllLessonsFlat } from "@/data/curriculum";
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
  const { progress, hydrated } = useProgress();
  const totalLessons = getAllLessonsFlat().length;
  const completedCount = Object.values(progress.lessons).filter((l) => l.completed).length;
  const percent = totalLessons > 0 ? Math.round((completedCount / totalLessons) * 100) : 0;

  return (
    <section className="border-t border-[rgba(196,206,255,0.12)] bg-[#070D3E] py-20">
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
            className="inline-flex shrink-0 items-center gap-2 border border-[rgba(196,206,255,0.28)] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:border-[#FF9F3F] hover:text-[#FF9F3F]"
          >
            <span className="tabular-nums">
              {hydrated ? `Peta Progres (${percent}%)` : "Peta Progres"}
            </span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="border border-[rgba(196,206,255,0.14)] bg-[#131861] p-6"
              >
                <Icon className="h-6 w-6 text-[#FF9F3F]" strokeWidth={1.75} />
                <h3 className="mt-4 font-display text-lg font-bold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#B8C0EB]">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
