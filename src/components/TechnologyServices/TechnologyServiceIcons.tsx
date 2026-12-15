import Image from "next/image";
import type { TechnologyServiceIconId } from "@/components/TechnologyServices/technology-services-content";

/** Cleaned Figma icon badges (60×60). */
export const SERVICE_ICON_SRC: Record<TechnologyServiceIconId, string> = {
  code: "/services/code.svg",
  rocket: "/services/rocket.svg",
  users: "/services/users.svg",
  dashboard: "/services/dashboard.svg",
  layers: "/services/layers.svg",
  ai: "/services/ai.svg",
  rescue: "/services/rescue.svg",
};

type TechnologyServiceIconProps = {
  id: TechnologyServiceIconId;
};

/** Service card icon badge from /public/services. */
export function TechnologyServiceIcon({ id }: TechnologyServiceIconProps) {
  return (
    <Image
      src={SERVICE_ICON_SRC[id]}
      alt=""
      width={64}
      height={64}
      className="size-full object-contain"
      unoptimized
      aria-hidden
    />
  );
}
