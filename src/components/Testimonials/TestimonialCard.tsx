import type { StackTestimonial } from "@/components/Testimonials/testimonial-content";
import { customSoftwareColors } from "@/lib/design";

type TestimonialCardProps = {
  item: StackTestimonial;
  className?: string;
};

/** Single testimonial card — quote + avatar attribution (Figma). */
export function TestimonialCard({ item, className = "" }: TestimonialCardProps) {
  return (
    <article
      className={`flex w-full flex-col rounded-[1.5rem] bg-white p-7 shadow-[0_18px_50px_-20px_rgba(12,16,19,0.28)] dark:bg-[#141414] dark:shadow-[0_18px_50px_-20px_rgba(0,0,0,0.65)] sm:rounded-[1.75rem] sm:p-8 md:p-9 ${className}`}
    >
      <span
        aria-hidden
        className="font-sans text-[2.75rem] font-bold leading-none tracking-tight sm:text-[3.25rem]"
        style={{ color: customSoftwareColors.accent }}
      >
        “
      </span>

      <blockquote className="-mt-1 border-0 p-0 sm:-mt-2">
        <p className="font-sans text-[1.0625rem] font-semibold leading-[1.45] tracking-[-0.02em] text-[#0C1013] dark:text-white sm:text-[1.1875rem] sm:leading-[1.5] md:text-[1.25rem]">
          {item.quote}
        </p>
      </blockquote>

      <div className="mt-8 border-t border-[#E8E6E1] pt-5 dark:border-white/10 sm:mt-10 sm:pt-6">
        <div className="flex items-center gap-3.5">
          <div
            className="flex size-12 shrink-0 items-center justify-center rounded-full font-sans text-sm font-bold tracking-tight text-white sm:size-[3.25rem] sm:text-base"
            style={{ backgroundColor: item.avatarColor }}
            aria-hidden
          >
            {item.initials}
          </div>
          <div className="min-w-0">
            <p className="font-sans text-base font-bold leading-tight tracking-[-0.02em] text-[#0C1013] dark:text-white sm:text-[1.0625rem]">
              {item.name}
            </p>
            <p className="mt-1 font-sans text-sm font-medium leading-snug text-[#757472] dark:text-zinc-400 sm:text-[0.9375rem]">
              {item.role}
            </p>
            {item.source ? (
              <a
                href={item.source.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1.5 inline-flex items-center gap-1.5 font-sans text-[13px] font-semibold text-[#049B56] underline-offset-4 hover:underline dark:text-[#05FF85]"
              >
                <span aria-hidden>★</span>
                {item.source.label}
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </article>
  );
}
