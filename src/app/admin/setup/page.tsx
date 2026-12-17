import type { Metadata } from "next";
import { AcceptInviteForm } from "@/components/admin/AcceptInviteForm";
import { findValidInvite } from "@/lib/auth/admin-invites";
import { NOINDEX } from "@/lib/seo/metadata";

export const metadata: Metadata = { title: "Admin setup", robots: NOINDEX };
export const dynamic = "force-dynamic";

export default async function AdminSetupPage({
  searchParams,
}: {
  searchParams: Promise<{ token?: string }>;
}) {
  const { token = "" } = await searchParams;
  const invite = await findValidInvite(token);

  return (
    <div className="relative flex min-h-full flex-col items-center justify-center px-4 py-12">
      <div className="mx-auto w-full max-w-md rounded-3xl border border-white/10 bg-[#141414] p-7 sm:p-9">
        <div className="mb-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/40">
            Rank Orbit
          </p>
          <h1 className="mt-2 font-heading text-3xl font-bold tracking-tight text-white">
            Set up admin account
          </h1>
        </div>
        {invite ? (
          <AcceptInviteForm token={token} email={invite.email} />
        ) : (
          <p className="text-center text-sm text-white/60">
            This invite link is invalid, already used or expired. Ask an admin for a new one.
          </p>
        )}
      </div>
    </div>
  );
}
