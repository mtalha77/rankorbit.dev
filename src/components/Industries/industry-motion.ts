/** Tweakable motion for Industries sticky storytelling. */
export const industryMotion = {
  /** Scroll distance per industry in the pin track (vh) — longer = clearer one-by-one */
  trackVhPerItem: 90,
  /** Image rise / exit duration (seconds) */
  imageDuration: 0.95,
  /** After a step change, ignore further advances until this settles (ms) */
  stepLockMs: 1100,
  /** Soft deceleration for plate travel */
  imageEase: [0.16, 1, 0.3, 1] as const,
  /** Off-screen travel for enter/exit (% of plate) — clipped inside the card */
  imageScreenTravelVh: 110,
  /** Text blur ↔ sharp duration (seconds) */
  textDuration: 0.85,
  /** Active text waits for image to start moving first */
  textEnterDelay: 0.22,
  /** Inactive text clears quickly so only one reads at a time */
  textExitDuration: 0.45,
  /** Inactive / entering text blur (px) */
  textBlur: 12,
  /** Inactive text opacity while blurred */
  inactiveOpacity: 0,
  /** Subtle Y on text enter (px) */
  textRiseY: 14,
  ease: [0.16, 1, 0.3, 1] as const,
  /** Mobile stacked cards — stagger so each arrives after the last */
  mobileStagger: 0.2,
  mobileDuration: 0.85,
} as const;
