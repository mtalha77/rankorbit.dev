import Link from "next/link";
import { Magnetic } from "@/components/motion/Magnetic";
import { BOOK_HREF } from "@/components/Header/nav-links";

type CtaButtonProps = {
  className?: string;
  onNavigate?: () => void;
};

export function CtaButton({ className, onNavigate }: CtaButtonProps) {
  return (
    <Magnetic className={className?.includes("w-full") ? "w-full" : ""}>
      <Link
        href={BOOK_HREF}
        onClick={onNavigate}
        className={[
          "cssbuttons-io inline-flex h-[43px] min-w-[150px] cursor-pointer items-center justify-center px-4 text-[18px] font-medium tracking-[-0.02em] shadow-[0_8px_20px_rgba(5,0,21,0.3),inset_0_1px_1px_rgba(255,255,255,.16),inset_0_-2px_6px_rgba(0,0,0,.22)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00F387]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent",
          className ?? "",
        ].join(" ")}
      >
        <span className="whitespace-nowrap">Book a Call</span>
      </Link>
    </Magnetic>
  );
}
