import type { LucideIcon } from "lucide-react";
import { Facebook, Instagram, X, Youtube } from "lucide-react";

/** Pinterest mark — fill uses currentColor for hover */
function PinterestIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <path
        fill="currentColor"
        d="M12.04 0C5.408 0 .036 5.372.036 11.986c0 5.084 3.163 9.463 7.618 11.174-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.719-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.401.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.354-.629-2.758-1.378l-.749 2.848c-.269 1.045-1.004 2.352-1.498 3.146 1.123.345 2.306.535 3.55.535 6.607 0 11.985-5.365 11.985-11.987C24.025 5.372 18.647.001 12.04.001V0z"
      />
    </svg>
  );
}

const ICON_CLASS = "h-3 w-3 shrink-0";

const SOCIAL_LINKS: {
  href: string;
  label: string;
  Icon: LucideIcon | typeof PinterestIcon;
}[] = [
  {
    href: "https://www.facebook.com/profile.php?id=61590423808771",
    label: "Facebook",
    Icon: Facebook,
  },
  {
    href: "https://www.instagram.com/rankorbit.dev/",
    label: "Instagram",
    Icon: Instagram,
  },
  { href: "https://x.com/rankorbitdev", label: "X (Twitter)", Icon: X },
  {
    href: "https://www.pinterest.com/rankorbitdev/",
    label: "Pinterest",
    Icon: PinterestIcon,
  },
  {
    href: "https://www.youtube.com/channel/UC89yZhFeYTxv7JMxNBOn4cw",
    label: "YouTube",
    Icon: Youtube,
  },
];

export function SocialLinks() {
  return (
    <div className="flex flex-wrap gap-2">
      {SOCIAL_LINKS.map(({ label, href, Icon }) => (
        <a
          key={label}
          href={href}
          aria-label={label}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex cursor-pointer items-center justify-center rounded-full border border-white/30 bg-transparent px-3 py-1.5 transition-colors hover:border-[#05FF85]"
        >
          <span className="inline-flex text-zinc-400 transition-colors duration-200 group-hover:text-[#05FF85]">
            {Icon === PinterestIcon ? (
              <PinterestIcon className={ICON_CLASS} />
            ) : (
              <Icon className={ICON_CLASS} strokeWidth={2} aria-hidden />
            )}
          </span>
        </a>
      ))}
    </div>
  );
}
