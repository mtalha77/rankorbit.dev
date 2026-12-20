import { AdminShell } from "@/components/admin/AdminShell";
import { ChangePasswordForm } from "@/components/admin/ChangePasswordForm";
import { InviteAdminForm } from "@/components/admin/InviteAdminForm";
import { requireAdminSession } from "@/lib/auth/session";

export default async function AdminProfilePage() {
  const session = await requireAdminSession();

  return (
    <AdminShell
      title="Profile"
      description="Manage your admin account. Password changes are saved in MongoDB."
    >
      <div className="max-w-lg space-y-6 rounded-2xl border border-white/10 bg-[#141414] p-5 sm:p-7">
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-white/40">
            Email
          </p>
          <p className="mt-1 text-sm text-white">{session.email}</p>
        </div>

        <div className="border-t border-white/10 pt-6">
          <h2 className="mb-4 text-base font-semibold text-white">
            Change password
          </h2>
          <ChangePasswordForm />
        </div>

        <div className="border-t border-white/10 pt-6">
          <h2 className="mb-1 text-base font-semibold text-white">
            Add an admin
          </h2>
          <p className="mb-4 text-sm text-white/50">
            Creates a one-time link that expires in 24 hours. The person opens it and sets their own password; for an existing admin, it sets a new one.
          </p>
          <InviteAdminForm />
        </div>
      </div>
    </AdminShell>
  );
}
