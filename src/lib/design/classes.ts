/**
 * Exact Tailwind class strings already duplicated in the codebase.
 * Import these instead of re-copying — appearance must stay identical.
 */

/** Hire connect form fields (hire-connect-form + hire-connect-provider) */
export const csdHireFieldClass =
  "mt-2 h-11 w-full rounded-[14px] border border-[#555555]/20 bg-white px-4 text-[15px] text-[#0C1013] outline-none transition placeholder:text-[#B7BCB9] focus:border-[#05FF85] focus:shadow-[0_0_0_3px_rgba(5,255,133,0.35)] sm:h-12";

/** Scope modal fields (scope-form) — slightly taller / 16px type */
export const csdScopeFieldClass =
  "h-12 w-full rounded-[14px] border border-[#555555]/20 bg-white px-4 text-[16px] text-[#0C1013] outline-none transition duration-200 placeholder:text-[#B7BCB9] focus:border-[#05FF85] focus:shadow-[0_0_0_3px_rgba(5,255,133,0.35)]";

/**
 * Dominant CSD filled pill CTA (className passed to OpenConnectButton / OpenScopeButton).
 * Kept as a reference string — call sites still pass their own className for layout.
 */
export const csdPrimaryPillCtaClass =
  "inline-flex h-12 w-full max-w-md cursor-pointer items-center justify-center gap-2 rounded-full bg-[#0C1013] px-5 text-[14px] font-medium text-white transition hover:bg-[#05FF85] hover:text-[#0C1013] sm:w-auto sm:max-w-none sm:px-6 sm:text-[15px]";
