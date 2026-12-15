"use client";

import { useActionState } from "react";
import {
  changePasswordAction,
  type ActionResult,
} from "@/app/admin/actions";
import { PasswordField } from "@/components/admin/PasswordField";

const initial: ActionResult = { ok: false };

export function ChangePasswordForm() {
  const [state, formAction, pending] = useActionState(
    changePasswordAction,
    initial,
  );

  return (
    <form action={formAction} className="space-y-5">
      <PasswordField
        id="currentPassword"
        name="currentPassword"
        label="Current password"
        required
        autoComplete="current-password"
      />
      <PasswordField
        id="newPassword"
        name="newPassword"
        label="New password"
        required
        minLength={8}
        autoComplete="new-password"
      />
      <PasswordField
        id="confirmPassword"
        name="confirmPassword"
        label="Confirm new password"
        required
        minLength={8}
        autoComplete="new-password"
      />

      {state?.message ? (
        <p
          className={`rounded-xl px-4 py-3 text-sm ${
            state.ok
              ? "border border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
              : "border border-red-500/30 bg-red-500/10 text-red-300"
          }`}
        >
          {state.message}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={pending}
        className="inline-flex items-center justify-center rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#111] hover:bg-white/90 disabled:opacity-60"
      >
        {pending ? "Updating…" : "Update password"}
      </button>
    </form>
  );
}
