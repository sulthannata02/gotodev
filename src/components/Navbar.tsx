"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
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

  const continueHref = progress.lastVisitedPath || "/belajar/php-nol-dan-dasar/cara-kerja-web-dan-php";
  const ctaLabel =
    hydrated && completedCount > 0
      ? `Progres ${completedCount}/${totalLessons}`
      : hydrated && progress.lastVisitedPath
        ? "Lanjut Belajar"
        : "Mulai Belajar";

  return (
    <header className="sticky top-0 z-40 border-b border-[rgba(196,206,255,0.12)] bg-[#050A32]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
        <Link
          href="/"
          className="font-display text-lg font-bold tracking-tight text-white transition-opacity hover:opacity-90"
        >
          GotoDev<span className="text-[#EC482C]">*</span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Navigasi utama">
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
                className={`text-sm font-medium transition-colors underline-offset-8 ${
                  isActive
                    ? "text-white underline decoration-[#EC482C] decoration-2"
                    : "text-[#B8C0EB] hover:text-white"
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
            className="tabular-nums border border-[rgba(196,206,255,0.28)] px-5 py-2 text-sm font-medium text-white transition-colors hover:border-[#EC482C] hover:bg-[#EC482C]/10"
          >
            {ctaLabel}
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center border border-[rgba(196,206,255,0.24)] p-2 text-white md:hidden"
          aria-label={mobileOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-[rgba(196,206,255,0.14)] bg-[#070D3E] px-6 py-5 md:hidden">
          <nav className="flex flex-col gap-4" aria-label="Navigasi seluler">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="text-base font-medium text-[#D6DCFA] hover:text-white"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href={continueHref}
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex w-full items-center justify-center bg-[#EC482C] px-5 py-3 text-sm font-semibold text-white"
            >
              {ctaLabel}
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
