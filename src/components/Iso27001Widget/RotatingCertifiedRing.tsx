import Image from "next/image";
import { ISO_RING_SRC } from "./constants";

type RotatingCertifiedRingProps = {
  size: number;
};

export function RotatingCertifiedRing({ size }: RotatingCertifiedRingProps) {
  return (
    <Image
      src={ISO_RING_SRC}
      alt=""
      width={size}
      height={size}
      aria-hidden
      className="absolute inset-0 z-[1] h-full w-full animate-iso-ring-spin object-contain"
      draggable={false}
      priority={false}
    />
  );
}
