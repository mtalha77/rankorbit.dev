/**
 * Real third-party proof: our verified Clutch review and rating.
 * Source: https://clutch.co/profile/rank-orbit-dev (5.0 overall). Update here if the profile changes.
 */
export function ClutchProof({ onDark = false, className = "" }: { onDark?: boolean; className?: string }) {
  const text = onDark ? "text-white" : "text-[#0C1013]";
  const muted = onDark ? "text-white/70" : "text-[#555555]";
  return (
    <figure className={`max-w-lg text-left ${className}`}>
      <blockquote className={`text-[17px] leading-[1.45] font-semibold sm:text-[19px] ${text}`}>
        “Rank Orbit Dev&apos;s project management is amazing.”
      </blockquote>
      <figcaption className={`mt-2 text-[14px] leading-[1.5] sm:text-[15px] ${muted}`}>
        Rickey Jasper II, Co-Founder, ALTR HOUSE.{" "}
        <a
          href="https://clutch.co/profile/rank-orbit-dev"
          target="_blank"
          rel="noopener noreferrer"
          className={`font-semibold underline underline-offset-4 ${onDark ? "text-[#05FF85]" : "text-[#049B56]"}`}
        >
          Verified Clutch review, 5.0 overall
        </a>
      </figcaption>
    </figure>
  );
}
