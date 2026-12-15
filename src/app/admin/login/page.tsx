import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { LoginForm } from "@/components/admin/LoginForm";

export default function AdminLoginPage() {
  return (
    <div className="relative flex min-h-full flex-col items-center justify-center px-4 py-12">
      <Link
        href="/"
        className="group absolute top-6 left-4 inline-flex items-center gap-2.5 rounded-2xl border border-white/10 bg-[#141414] px-3.5 py-2.5 text-sm font-medium text-white/75 shadow-[0_12px_40px_-20px_rgba(0,0,0,0.8)] transition hover:border-[#2ecc71]/45 hover:bg-[#2ecc71]/10 hover:text-white sm:top-8 sm:left-8"
      >
        <span className="inline-flex size-8 items-center justify-center rounded-full bg-white/8 text-white/80 transition group-hover:bg-[#2ecc71]/20 group-hover:text-[#2ecc71]">
          <ArrowLeft className="size-4" aria-hidden />
        </span>
        Back to site
      </Link>

      <div className="mx-auto w-full max-w-md rounded-3xl border border-white/10 bg-[#141414] p-7 sm:p-9">
        <div className="mb-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/40">
            Rank Orbit
          </p>
          <h1 className="mt-2 font-heading text-3xl font-bold tracking-tight text-white">
            Admin login
          </h1>
          <p className="mt-2 text-sm text-white/50">
            Sign in to manage blogs.
          </p>
        </div>
        <LoginForm />
      </div>
    </div>
  );
}
