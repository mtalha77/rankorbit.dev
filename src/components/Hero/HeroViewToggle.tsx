import Link from "next/link";

type HeroViewToggleProps = {
  activeTab: "home" | "projects";
  forceDark: boolean;
};

/** Existing Home / Projects toggle — preserved for non-home hero contexts. */
export function HeroViewToggle({ activeTab, forceDark }: HeroViewToggleProps) {
  return (
    <div
      role="tablist"
      aria-label="View toggle"
      className={`relative mx-auto flex w-full max-w-md rounded-full p-1 font-sans text-sm font-medium shadow-lg sm:w-auto sm:max-w-none ${
        forceDark
          ? "bg-zinc-800 ring-1 ring-white/10"
          : "bg-zinc-200 ring-1 ring-zinc-300 dark:bg-zinc-800 dark:ring-white/10"
      }`}
    >
      <Link
        href="/"
        role="tab"
        aria-selected={activeTab === "home"}
        className={`relative z-10 block w-1/2 rounded-full py-2 text-center uppercase tracking-wide transition-colors sm:w-24 ${
          activeTab === "home"
            ? "text-black"
            : forceDark
              ? "text-zinc-400 hover:text-zinc-300"
              : "text-zinc-600 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-300"
        }`}
      >
        Home
      </Link>
      <Link
        href="/projects"
        role="tab"
        aria-selected={activeTab === "projects"}
        className={`relative z-10 block w-1/2 rounded-full py-2 text-center uppercase tracking-wide transition-colors sm:w-24 ${
          activeTab === "projects"
            ? "text-black"
            : forceDark
              ? "text-zinc-400 hover:text-zinc-300"
              : "text-zinc-600 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-300"
        }`}
      >
        Projects
      </Link>
      <span
        className="absolute top-1 bottom-1 rounded-full bg-white transition-all duration-200 ease-out"
        style={{
          left: activeTab === "home" ? "4px" : "calc(50% + 2px)",
          width: "calc(50% - 6px)",
        }}
        aria-hidden
      />
    </div>
  );
}
