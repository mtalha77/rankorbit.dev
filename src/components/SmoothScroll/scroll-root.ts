/** Attribute on the portfolio overflow scroller (Lenis or native). */
export const SCROLL_ROOT_ATTR = "data-portfolio-scroll-root";

/** Nested page scroll element — Lenis wrapper on desktop, plain div on mobile. */
export function getScrollRoot(): HTMLElement | null {
  if (typeof document === "undefined") return null;
  return document.querySelector<HTMLElement>(`[${SCROLL_ROOT_ATTR}]`);
}

export function scrollRootTo(
  top: number,
  behavior: ScrollBehavior = "smooth",
) {
  const root = getScrollRoot();
  if (!root) return;
  root.scrollTo({ top: Math.max(0, top), behavior });
}

export function scrollRootToElement(
  el: HTMLElement,
  offset = 0,
  behavior: ScrollBehavior = "smooth",
) {
  const root = getScrollRoot();
  if (!root) {
    el.scrollIntoView({ behavior, block: "start" });
    return;
  }
  const top =
    el.getBoundingClientRect().top -
    root.getBoundingClientRect().top +
    root.scrollTop +
    offset;
  root.scrollTo({ top: Math.max(0, top), behavior });
}
