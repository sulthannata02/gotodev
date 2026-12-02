import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-[rgba(196,206,255,0.12)] bg-[#040826] py-10 text-sm text-[#8A94CC]">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-6 sm:flex-row sm:items-center lg:px-10">
        <div>
          <span className="font-display font-bold text-white">
            GotoDev<span className="text-[#EC482C]">*</span>
          </span>
          <span className="ml-3 text-[#8A94CC]">
            Kurikulum Terpadu PHP Dasar ke Laravel — Progres Lokal via Browser.
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-6">
          <Link href="/kurikulum" className="transition-colors hover:text-white">
            Kurikulum
          </Link>
          <Link href="/playground" className="transition-colors hover:text-white">
            Simulasi PHP
          </Link>
          <Link href="/progres" className="transition-colors hover:text-white">
            Backup Progres
          </Link>
        </div>
      </div>
    </footer>
  );
}
