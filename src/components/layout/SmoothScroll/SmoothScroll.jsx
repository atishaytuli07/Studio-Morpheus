"use client";

import { ReactLenis } from "lenis/react";

import ScrollSync from "./ScrollSync";

const MOBILE_BREAKPOINT = 1000;

/* How the scroll feels. `lerp` is the share of the remaining distance the
   page covers each frame: at 0.1 every wheel notch kept gliding for about
   half a second, which read as weight, not smoothness. 0.14 settles in
   about a third of a second: still smooth, but it answers the hand.
   (Lenis ignores `duration` and `easing` when `lerp` is set, so they went.)

   Touch is left to the phone: its own momentum is the smoothest scroll a
   finger can have, and replacing it (syncTouch) made it feel sticky. */
const SHARED = {
  orientation: "vertical",
  smoothWheel: true,
  syncTouch: false,
  infinite: false,
  wheelMultiplier: 1,
  touchMultiplier: 1,
};

const OPTIONS = { ...SHARED, lerp: 0.14 };

/* Lenis smooth scrolling for the whole site (mouse and trackpad; touch
   keeps the phone's own scroll), with ScrollTrigger kept in step. */
export default function SmoothScroll({ children }) {
  return (
    <ReactLenis root options={OPTIONS}>
      <ScrollSync />
      {children}
    </ReactLenis>
  );
}
