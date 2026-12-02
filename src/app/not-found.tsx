import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-start justify-center px-6 py-20">
      <p className="font-mono-code text-sm font-bold text-[#FF9F3F]">404 · HALAMAN TIDAK DITEMUKAN</p>
      <h1 className="mt-3 font-display text-4xl font-extrabold text-white">
        Jalur Belajar Ini Tidak Ditemukan
      </h1>
      <p className="mt-4 text-base text-[#B8C0EB]">
        Pastikan alamat materi sudah benar, atau kembali ke daftar kurikulum lengkap GotoDev.
      </p>
      <Link
        href="/kurikulum"
        className="mt-8 inline-flex items-center gap-2 bg-[#EC482C] px-6 py-3 text-sm font-semibold text-white hover:bg-[#F7593D]"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Kembali ke Kurikulum</span>
      </Link>
    </div>
  );
}
