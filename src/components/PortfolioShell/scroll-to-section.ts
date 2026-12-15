/** One-shot nav intent: scroll to section after route change, then clear. Not in the URL. */
export const SCROLL_TO_SECTION_KEY = "portfolio-scroll-to";

export function setScrollToSection(id: string) {
  sessionStorage.setItem(SCROLL_TO_SECTION_KEY, id);
}

export function clearScrollToSection() {
  sessionStorage.removeItem(SCROLL_TO_SECTION_KEY);
}

export function takeScrollToSection() {
  const id = sessionStorage.getItem(SCROLL_TO_SECTION_KEY);
  if (id) sessionStorage.removeItem(SCROLL_TO_SECTION_KEY);
  return id;
}

export function peekScrollToSection() {
  return sessionStorage.getItem(SCROLL_TO_SECTION_KEY);
}
