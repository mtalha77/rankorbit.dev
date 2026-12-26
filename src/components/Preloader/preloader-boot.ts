/** Runs synchronously in <head> before body paint — must stay inline, no imports. */
export const PRELOADER_BOOT_SCRIPT = `(function(){
  try {
    var path = window.location.pathname;
    var isHome = path === "/" || path === "";
    if (!isHome) return;
    // Phones skip the loading screen: it kept the page hidden for seconds on
    // slow connections. Larger screens still get it on the first visit.
    var isPhone = window.matchMedia && window.matchMedia("(max-width: 767px)").matches;
    if (isPhone || localStorage.getItem("alux_preloader_seen_once") === "yes") {
      document.documentElement.classList.add("alux-preloader-seen");
    } else {
      document.documentElement.classList.add("alux-loader-lock", "alux-preloader-active");
    }
  } catch (e) {
    document.documentElement.classList.add("alux-loader-lock", "alux-preloader-active");
  }
})();`;

/** No-op when preloader is disabled (production / main). */
export const PRELOADER_BOOT_SCRIPT_DISABLED = `(function(){
  try {
    document.documentElement.classList.add("alux-preloader-seen");
    document.documentElement.classList.remove("alux-loader-lock", "alux-preloader-active");
  } catch (e) {}
})();`;

/** Critical rules that must apply before the main CSS bundle loads. */
export const PRELOADER_CRITICAL_CSS = `
html.alux-loader-lock,
html.alux-loader-lock body {
  overflow: hidden !important;
  height: 100% !important;
}
/* opacity (not visibility:hidden) so images/videos still load under the overlay */
html.alux-preloader-active:not(.alux-preloader-seen) #app-shell {
  opacity: 0 !important;
  pointer-events: none !important;
}
html.alux-preloader-seen #alux-preloader {
  display: none !important;
  visibility: hidden !important;
  opacity: 0 !important;
  pointer-events: none !important;
}
`;
