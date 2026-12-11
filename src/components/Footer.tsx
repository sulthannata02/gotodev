import Link from "next/link";
import { Terminal } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative z-20 border-t border-white/10 bg-[#040826] py-12 text-sm text-[#8A94CC]">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-6 sm:flex-row sm:items-center lg:px-10">
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[#181E72] ring-1 ring-white/10">
            <Terminal className="h-3.5 w-3.5 text-[#FF9F3F]" />
          </span>
          <span className="font-display font-bold text-white">
            GotoDev<span className="text-[#EC482C]">*</span>
          </span>
          <span className="text-[#8A94CC]">
            · Kurikulum PHP Dasar ke Laravel — Tanpa Login, Progres Lokal Browser.
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-6">
          <Link href="/kurikulum" className="transition-colors hover:text-white">
            Kurikulum
          </Link>
          <Link href="/playground" className="transition-colors hover:text-white">
            Simulasi PHP
          </Link>
          <Link href="/kurikulum#jembatan" className="transition-colors hover:text-white">
            Jembatan Laravel
          </Link>
          <Link href="/progres" className="transition-colors hover:text-white">
            Backup Progres
          </Link>
        </div>
      </div>
    </footer>
  );
}
