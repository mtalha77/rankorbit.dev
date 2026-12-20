"use client";

import { useActionState } from "react";
import { acceptInviteAction, type ActionResult } from "@/app/admin/actions";
import { PasswordField } from "@/components/admin/PasswordField";

const initial: ActionResult = { ok: false };

export function AcceptInviteForm({ token, email }: { token: string; email: string }) {
  const [state, formAction, pending] = useActionState(acceptInviteAction, initial);

  return (
    <form action={formAction} className="space-y-5">
      <input type="hidden" name="token" value={token} />
      <div>
        <p className="text-xs font-medium uppercase tracking-wide text-white/40">Email</p>
        <p className="mt-1 text-sm text-white">{email}</p>
      </div>
      <input type="text" name="username" value={email} autoComplete="username" readOnly hidden />
      <PasswordField id="password" name="password" label="Password (12+ characters)" required minLength={12} autoComplete="new-password" />
      <PasswordField id="confirmPassword" name="confirmPassword" label="Confirm password" required minLength={12} autoComplete="new-password" />

      {state?.message ? (
        <p className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
          {state.message}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={pending}
        className="w-full rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#111] hover:bg-white/90 disabled:opacity-60"
      >
        {pending ? "Saving…" : "Create admin account"}
      </button>
    </form>
  );
}
