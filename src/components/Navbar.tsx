"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Sparkles, Terminal, X } from "lucide-react";
import { useState } from "react";
import { getAllLessonsFlat } from "@/data/curriculum";
import { useProgress } from "@/lib/progress/useProgress";

const NAV_LINKS = [
  { href: "/kurikulum", label: "Kurikulum" },
  { href: "/playground", label: "Simulasi PHP" },
  { href: "/kurikulum#jembatan", label: "Jembatan Laravel" },
  { href: "/progres", label: "Peta Progres" },
];

export function Navbar() {
  const pathname = usePathname();
  const { progress, hydrated } = useProgress();
  const [mobileOpen, setMobileOpen] = useState(false);

  const totalLessons = getAllLessonsFlat().length;
  const completedCount = Object.values(progress.lessons).filter((l) => l.completed).length;

  const continueHref =
    progress.lastVisitedPath || "/belajar/php-nol-dan-dasar/cara-kerja-web-dan-php";
  const ctaLabel =
    hydrated && completedCount > 0
      ? `Progres ${completedCount}/${totalLessons}`
      : hydrated && progress.lastVisitedPath
        ? "Lanjut Belajar"
        : "Mulai Belajar";

  return (
    <header className="sticky top-0 z-40 border-b border-[rgba(196,206,255,0.1)] bg-[#050A32]/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3.5 lg:px-10">
        <Link
          href="/"
          className="group inline-flex items-center gap-2.5 font-display text-lg font-bold tracking-tight text-white transition-opacity hover:opacity-95"
        >
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#181E72] ring-1 ring-white/15 transition-colors group-hover:bg-[#EC482C]">
            <Terminal className="h-4 w-4 text-[#FF9F3F] transition-colors group-hover:text-white" />
          </span>
          <span>
            GotoDev<span className="text-[#EC482C]">*</span>
          </span>
        </Link>

        {/* Centered floating glass navigation pill */}
        <nav
          className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] p-1 md:flex"
          aria-label="Navigasi utama"
        >
          {NAV_LINKS.map((item) => {
            const baseHref = item.href.split("#")[0];
            const isActive =
              item.href === "/kurikulum#jembatan"
                ? false
                : pathname === baseHref || (baseHref !== "/" && pathname.startsWith(baseHref));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-4 py-1.5 text-sm font-medium transition-all ${
                  isActive
                    ? "bg-[#EC482C] text-white shadow-[0_4px_16px_rgba(236,72,44,0.4)]"
                    : "text-[#B8C0EB] hover:bg-white/[0.06] hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Link
            href={completedCount > 0 ? "/progres" : continueHref}
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.05] px-5 py-2 text-sm font-semibold tabular-nums text-white transition-all hover:border-[#FF9F3F] hover:bg-[#FF9F3F]/10 hover:text-[#FFCF8B]"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#FF9F3F]" />
            <span>{ctaLabel}</span>
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-xl border border-white/15 bg-white/[0.05] p-2 text-white md:hidden"
          aria-label={mobileOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#070D3E]/95 px-6 py-5 backdrop-blur-xl md:hidden">
          <nav className="flex flex-col gap-2" aria-label="Navigasi seluler">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-4 py-2.5 text-base font-medium text-[#D6DCFA] transition-colors hover:bg-white/[0.06] hover:text-white"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href={continueHref}
              onClick={() => setMobileOpen(false)}
              className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#EC482C] px-5 py-3 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(236,72,44,0.35)]"
            >
              <Sparkles className="h-4 w-4" />
              <span>{ctaLabel}</span>
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
