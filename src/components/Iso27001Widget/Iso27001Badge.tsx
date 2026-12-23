import Image from "next/image";
import { ISO_BADGE_SCALE, ISO_BADGE_SRC } from "./constants";

type Iso27001BadgeProps = {
  widgetSize: number;
};

export function Iso27001Badge({ widgetSize }: Iso27001BadgeProps) {
  const badgeSize = Math.round(widgetSize * ISO_BADGE_SCALE);

  return (
    <div
      className="absolute left-1/2 top-1/2 z-[2] -translate-x-1/2 -translate-y-1/2 drop-shadow-[0_8px_24px_rgba(0,0,0,0.45)]"
      style={{ width: badgeSize, height: badgeSize }}
    >
      <Image
        src={ISO_BADGE_SRC}
        alt="ISO 27001 certificate held by parent company Rank Orbit LLC"
        width={badgeSize}
        height={badgeSize}
        className="h-full w-full object-contain"
        draggable={false}
        priority={false}
      />
    </div>
  );
}
