import Link from "next/link";
import { Footer } from "@/components/Footer/Footer";
import { sectionPaddingX } from "@/lib/design";

type ServiceSubPageStubProps = {
  title: string;
  description: string;
};

/**
 * Lightweight placeholder for Dedicated Team sub-service routes.
 * Full content will be filled in step by step.
 */
export function ServiceSubPageStub({
  title,
  description,
}: ServiceSubPageStubProps) {
  return (
    <>
      <section className="relative flex min-h-[70vh] w-full max-w-[100vw] flex-col justify-center bg-[#F7F6F2] py-24 dark:bg-[#0a0a0a]">
        <div
          className={`mx-auto w-full max-w-[100rem] ${sectionPaddingX.portfolio}`}
        >
          <p className="inline-flex h-8 items-center gap-2 rounded-full border border-zinc-300 bg-white/70 px-5 font-sans text-sm font-medium leading-none tracking-[-0.01em] text-[#22211F] dark:border-white/40 dark:bg-transparent dark:text-white sm:h-9 sm:px-6 sm:text-base">
            <span
              className="size-1.5 shrink-0 rounded-full bg-[#05FF85] sm:size-2"
              aria-hidden
            />
            Dedicated Development Team
          </p>
          <h1 className="mt-5 max-w-4xl font-sans text-3xl font-bold leading-[1.1] tracking-[0.02em] text-[#22211F] sm:text-4xl md:text-5xl lg:text-6xl dark:text-white">
            {title}
          </h1>
          <p className="mt-5 max-w-2xl font-sans text-base leading-[1.65] tracking-[-0.01em] text-[#757472] sm:text-lg md:text-xl dark:text-zinc-400">
            {description}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
            <Link
              href="/book"
              className="cssbuttons-io inline-flex h-12 w-full max-w-[280px] items-center justify-center px-7 text-[16px] font-semibold leading-none sm:h-14 sm:w-auto sm:min-w-[160px]"
            >
              <span>Book a Call</span>
            </Link>
            <Link
              href="/dedicated-development-team"
              className="inline-flex h-12 w-full max-w-[280px] items-center justify-center rounded-full border border-zinc-300 bg-white/70 px-7 text-[16px] font-medium text-[#22211F] transition-[background-color,border-color] duration-300 hover:border-zinc-400 hover:bg-white sm:h-14 sm:w-auto dark:border-white/25 dark:bg-transparent dark:text-white dark:hover:border-white/40 dark:hover:bg-white/[0.06]"
            >
              Back to Dedicated Team
            </Link>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}
