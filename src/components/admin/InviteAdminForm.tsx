"use client";

import { useActionState, useState } from "react";
import { inviteAdminAction, type ActionResult } from "@/app/admin/actions";

const initial: ActionResult = { ok: false };

export function InviteAdminForm() {
  const [state, formAction, pending] = useActionState(inviteAdminAction, initial);
  const [copied, setCopied] = useState(false);

  return (
    <form action={formAction} className="space-y-4">
      <div>
        <label htmlFor="inviteEmail" className="mb-1.5 block text-sm font-medium text-white/80">
          Email
        </label>
        <input
          id="inviteEmail"
          name="email"
          type="email"
          required
          autoComplete="off"
          className="w-full rounded-xl border border-white/15 bg-[#0f0f0f] px-4 py-3 text-sm text-white outline-none ring-[#04e885] focus:ring-2"
        />
      </div>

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

      {state?.ok && state.link ? (
        <div className="space-y-2">
          <input
            readOnly
            value={state.link}
            aria-label="Invite link"
            onFocus={(e) => e.currentTarget.select()}
            className="w-full rounded-xl border border-white/15 bg-[#0f0f0f] px-4 py-3 font-mono text-xs text-white/80"
          />
          <button
            type="button"
            onClick={async () => {
              await navigator.clipboard.writeText(state.link ?? "");
              setCopied(true);
            }}
            className="rounded-full border border-white/15 px-4 py-2 text-xs font-semibold text-white hover:bg-white/10"
          >
            {copied ? "Copied" : "Copy link"}
          </button>
        </div>
      ) : null}

      <button
        type="submit"
        disabled={pending}
        className="inline-flex items-center justify-center rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#111] hover:bg-white/90 disabled:opacity-60"
      >
        {pending ? "Creating…" : "Create invite link"}
      </button>
    </form>
  );
}
