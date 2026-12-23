import Image from "next/image";

export function HireClientReview() {
  return (
    <div className="relative z-20 -mt-28 -mb-28 px-4 sm:-mt-32 sm:-mb-32 sm:px-8">
      <figure className="relative mx-auto max-w-7xl overflow-hidden rounded-[24px] bg-[#555555] px-5 py-5 shadow-[0_28px_60px_-28px_rgba(12,16,19,0.35)] sm:rounded-[28px] sm:px-8 sm:py-6 lg:px-12 lg:py-7">
        <span
          aria-hidden
          className="pointer-events-none absolute top-2 left-4 font-feature text-[72px] leading-none text-white/25 select-none sm:top-3 sm:left-7 sm:text-[88px]"
        >
          “
        </span>

        <blockquote className="relative font-feature text-[16px] leading-[1.5] text-white sm:text-[18px] lg:text-[20px]">
          “I tried managing freelancers myself to keep costs down. One build
          dragged on for almost two years — buggy, fragile, and never really
          launch-ready. Rank Orbit Dev put a senior team on it and shipped a cleaner
          product in three months. Same budget slice, far better software.”
        </blockquote>

        <div className="mt-5 border-t border-white/25 pt-4 sm:mt-6 sm:pt-5">
          <figcaption className="flex items-center gap-3">
            <Image
              src="/custom-software/avatars/avatar-1.jpg"
              alt="Rickey Jasper"
              width={112}
              height={112}
              className="size-10 rounded-full object-cover ring-2 ring-white/35 sm:size-12"
            />
            <div className="min-w-0">
              <p className="font-heading text-[15px] leading-tight font-bold tracking-[-0.02em] text-white sm:text-[16px]">
                Rickey Jasper
              </p>
              <p className="mt-0.5 text-[12px] text-white/80 sm:text-[13px]">
                Co-Founder, ALTR House
              </p>
            </div>
            <Image
              src="/custom-software/altr-house-logo.png"
              alt="ALTR House"
              width={96}
              height={36}
              className="ml-auto h-6 w-auto object-contain brightness-0 invert sm:h-7"
            />
          </figcaption>
        </div>
      </figure>
    </div>
  );
}
