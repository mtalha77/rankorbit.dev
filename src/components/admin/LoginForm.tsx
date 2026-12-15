"use client";

import { useActionState } from "react";
import { loginAction, type ActionResult } from "@/app/admin/actions";
import { PasswordField } from "@/components/admin/PasswordField";

const initial: ActionResult = { ok: false };

export function LoginForm() {
  const [state, formAction, pending] = useActionState(loginAction, initial);

  return (
    <form action={formAction} className="mx-auto w-full max-w-md space-y-5">
      <div>
        <label
          htmlFor="email"
          className="mb-1.5 block text-sm font-medium text-white/80"
        >
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="username"
          defaultValue="admin@rankorbit.dev"
          className="w-full rounded-xl border border-white/15 bg-[#0f0f0f] px-4 py-3 text-sm text-white outline-none ring-[#04e885] focus:ring-2"
        />
      </div>

      <PasswordField
        id="password"
        name="password"
        label="Password"
        required
        autoComplete="current-password"
      />

      {state?.message ? (
        <p className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
          {state.message}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={pending}
        className="inline-flex w-full items-center justify-center rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#111] transition hover:bg-white/90 disabled:opacity-60"
      >
        {pending ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}
