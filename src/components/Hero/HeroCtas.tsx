import Link from "next/link";
import { Magnetic } from "@/components/motion/Magnetic";

/**
 * Figma hero CTA pair — bright green static + gradient swipe on hover.
 * Only Explore Our Work keeps a white border.
 */
export function HeroCtas() {
  return (
    <div className="mt-8 flex w-full flex-col items-center justify-center gap-3 sm:mt-10 sm:flex-row sm:gap-4 md:mt-12">
      <Magnetic className="w-full max-w-[300px] justify-center sm:w-auto">
        <Link
          href="/book"
          className="cssbuttons-io inline-flex h-12 w-full max-w-[300px] items-center justify-center px-7 text-[16px] leading-none font-semibold tracking-[-0.01em] shadow-[0_8px_20px_rgba(5,0,21,0.3),inset_0_1px_1px_rgba(255,255,255,.16),inset_0_-2px_6px_rgba(0,0,0,.22)] sm:h-14 sm:w-auto sm:min-w-[200px] sm:px-9 sm:text-[18px]"
        >
          <span>Start Your Project</span>
        </Link>
      </Magnetic>

      <Link
        href="/projects"
        className="cssbuttons-io-outline inline-flex h-12 w-full max-w-[300px] items-center justify-center border-white px-7 text-[16px] leading-none font-medium tracking-[-0.01em] text-white sm:h-14 sm:w-auto sm:min-w-[200px] sm:px-9 sm:text-[18px]"
      >
        <span>Explore Our Work</span>
      </Link>
    </div>
  );
}
