"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LogOut, UserRound } from "lucide-react";
import { logoutAction } from "@/app/admin/actions";

type AdminShellProps = {
  title: string;
  description?: string;
  children: React.ReactNode;
  actions?: React.ReactNode;
};

export function AdminShell({
  title,
  description,
  children,
  actions,
}: AdminShellProps) {
  const pathname = usePathname();
  const blogsActive =
    pathname === "/admin" || pathname.startsWith("/admin/blogs");
  const profileActive = pathname.startsWith("/admin/profile");

  return (
    <div className="flex min-h-full flex-col bg-[#0a0a0a] text-white md:flex-row">
      <aside className="sticky top-0 z-20 flex shrink-0 flex-col border-b border-white/10 bg-[#111] px-4 py-4 md:h-[100dvh] md:w-60 md:border-b-0 md:border-r md:py-6">
        <div className="flex items-center justify-between gap-3 md:block">
          <Link
            href="/admin"
            className="font-heading px-1 text-lg font-bold tracking-wide text-white md:px-2"
          >
            Rank Orbit Admin
          </Link>

          <form action={logoutAction} className="md:hidden">
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-full border border-red-500/35 bg-red-500/10 px-3 py-1.5 text-xs font-semibold text-red-300 transition hover:border-red-400/50 hover:bg-red-500/15"
            >
              <LogOut className="size-3.5" aria-hidden />
              Log out
            </button>
          </form>
        </div>

        <nav className="mt-4 flex flex-row flex-wrap gap-1 text-sm md:mt-8 md:flex-1 md:flex-col">
          <Link
            href="/admin"
            className={`rounded-xl px-3 py-2.5 font-medium transition ${
              blogsActive
                ? "bg-white/10 text-white"
                : "text-white/55 hover:bg-white/5 hover:text-white"
            }`}
          >
            Blogs
          </Link>
          <Link
            href="/blog"
            target="_blank"
            className="rounded-xl px-3 py-2.5 font-medium text-white/55 transition hover:bg-white/5 hover:text-white"
          >
            View site
          </Link>
        </nav>

        <div className="mt-4 space-y-2 border-t border-white/10 pt-4 md:mt-auto md:px-0">
          <Link
            href="/admin/profile"
            className={`flex w-full items-center gap-3 rounded-2xl border px-3 py-2.5 text-sm font-medium transition ${
              profileActive
                ? "border-[#2ecc71]/50 bg-[#2ecc71]/10 text-white"
                : "border-white/10 bg-[#0a0a0a] text-white/75 hover:border-white/20 hover:bg-white/5 hover:text-white"
            }`}
          >
            <span
              className={`inline-flex size-9 shrink-0 items-center justify-center rounded-full ${
                profileActive
                  ? "bg-[#2ecc71]/20 text-[#2ecc71]"
                  : "bg-white/10 text-white/80"
              }`}
            >
              <UserRound className="size-4" aria-hidden />
            </span>
            <span className="min-w-0">
              <span className="block leading-tight">Profile</span>
              <span className="block text-xs font-normal text-white/40">
                Account & password
              </span>
            </span>
          </Link>

          <form action={logoutAction} className="hidden md:block">
            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-red-500/35 bg-red-500/10 px-4 py-2.5 text-sm font-semibold text-red-300 transition hover:border-red-400/50 hover:bg-red-500/15 hover:text-red-200"
            >
              <LogOut className="size-4" aria-hidden />
              Log out
            </button>
          </form>
        </div>
      </aside>

      <main className="min-w-0 flex-1 px-5 py-8 sm:px-8 sm:py-10">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="font-heading text-3xl font-bold tracking-tight text-white">
              {title}
            </h1>
            {description ? (
              <p className="mt-2 max-w-2xl text-sm text-white/50">
                {description}
              </p>
            ) : null}
          </div>
          {actions}
        </div>
        {children}
      </main>
    </div>
  );
}
