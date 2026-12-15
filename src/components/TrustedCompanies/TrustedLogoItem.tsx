import Image from "next/image";
import type { TrustedLogo } from "@/components/TrustedCompanies/trusted-logos";

type TrustedLogoItemProps = {
  logo: TrustedLogo;
};

/**
 * Identical fixed slot + true vertical center for every logo.
 * Scale is origin-centered so size tweaks don’t shift alignment.
 */
export function TrustedLogoItem({ logo }: TrustedLogoItemProps) {
  const scale = logo.scale ?? 1;
  const offsetY = logo.offsetY ?? 0;

  return (
    <div className="flex h-24 w-[12.5rem] shrink-0 items-center justify-center py-3 sm:h-28 sm:w-[14rem] sm:py-4 md:h-32 md:w-[15.5rem]">
      <div className="relative flex h-12 w-[10.5rem] items-center justify-center sm:h-14 sm:w-[12rem] md:h-14 md:w-[13rem]">
        <div
          className="relative h-10 w-full sm:h-11 md:h-12"
          style={{
            transform: `translateY(${offsetY}px) scale(${scale})`,
            transformOrigin: "center center",
          }}
        >
          <Image
            src={logo.src}
            alt={logo.name}
            fill
            sizes="208px"
            className="object-contain object-center opacity-80"
            unoptimized
          />
        </div>
      </div>
    </div>
  );
}
