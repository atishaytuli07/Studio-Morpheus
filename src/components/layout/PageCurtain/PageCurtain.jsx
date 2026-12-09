"use client";

import { useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useLenis } from "lenis/react";

import { setCurtainBusy } from "@/lib/curtain";
import { BrandMark } from "@/components/ui/Icons";

import "./PageCurtain.css";

/* The page transition. One sheet the size of the screen, in the colour of
   the page being left, and nothing else moves:

     cover — the sheet fades in over the page (navy over navy, bone over
             bone), so the page dissolves into its own ground
     load  — the next page is routed to and built under the sheet, and the
             sheet waits until the browser has painted it and its frames
             are steady again (home's canvas and pinned sections cost a few
             heavy frames to set up; they happen where nobody sees them)
     lift  — the sheet slides up off the screen, uncovering the new page

   Only opacity and transform on one fixed layer: the cheapest thing a
   browser can animate. Links are caught on the way down, before a Next
   <Link> routes; the contact sheet catches its own links first. Reduced
   motion, new tabs and other sites are left alone. */

const COVER_MS = 140;
const LIFT_MS = 620;

// the first full-width painted ground under the middle of the screen
const ground = () => {
  let el = document.elementFromPoint(window.innerWidth / 2, window.innerHeight / 2);
  while (el && el !== document.documentElement) {
    const bg = getComputedStyle(el).backgroundColor;
    const opaque = bg && bg !== "transparent" && !/rgba\([^)]*,\s*0\)$/.test(bg);
    if (opaque && el.getBoundingClientRect().width >= window.innerWidth * 0.9) return bg;
    el = el.parentElement;
  }
  return "rgb(0, 36, 89)";
};

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

// whether a computed rgb() colour is a dark one
const dark = (rgb) => {
  const [r, g, b] = (rgb.match(/\d+/g) || [0, 36, 89]).map(Number);
  return 0.299 * r + 0.587 * g + 0.114 * b < 128;
};

// resolves once two frames in a row come in on time (or after 250ms)
const steady = () =>
  new Promise((resolve) => {
    const start = performance.now();
    let last = start;
    let good = 0;
    const tick = (t) => {
      good = t - last < 20 ? good + 1 : 0;
      last = t;
      if (good >= 2 || t - start > 250) resolve();
      else requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });

// the pictures on the first screen, decoded (never longer than 150ms)
const firstScreen = () => {
  const imgs = [...document.querySelectorAll("main img")].filter((i) => {
    const r = i.getBoundingClientRect();
    return r.bottom > 0 && r.top < window.innerHeight && r.width > 0;
  });
  return Promise.race([Promise.all(imgs.map((i) => i.decode().catch(() => {}))), wait(150)]);
};

export default function PageCurtain() {
  const ref = useRef(null);
  const busy = useRef(false);
  const arrived = useRef(null);
  const router = useRouter();
  const path = usePathname();
  const lenis = useLenis();

  // the new page has committed: let whoever is waiting know
  useEffect(() => {
    arrived.current?.();
  }, [path]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const onClick = async (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = e.target.closest?.("a[href]");
      if (!a || (a.target && a.target !== "_self") || a.hasAttribute("download")) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || url.pathname === location.pathname) return;
      // "start a project" opens the contact sheet over the page instead
      if (url.pathname === "/contact" && !a.closest("dialog")) return;

      e.preventDefault();
      e.stopPropagation();
      if (busy.current) return;
      busy.current = true;
      setCurtainBusy(true);

      const el = ref.current;
      const bg = ground();
      el.style.setProperty("--pc-bg", bg);
      el.style.setProperty("--pc-fg", dark(bg) ? "#eeede4" : "#002459");
      el.className = "pc is-cover";

      // routing starts halfway through the fade: building the next page
      // takes longer than the rest of the fade, so it is never seen early
      const committed = new Promise((r) => (arrived.current = r));
      await wait(COVER_MS / 2);
      router.push(url.pathname + url.search, { scroll: false });
      // a slow line: if the next page is not here soon, the mark turns in
      // the middle of the sheet, so the wait reads as loading, not frozen
      const slow = setTimeout(() => el.classList.add("is-wait"), 450);
      await Promise.all([Promise.race([committed, wait(8000)]), wait(COVER_MS / 2)]);
      clearTimeout(slow);
      arrived.current = null;

      // the top of the new page, or the section the link names (home's
      // services), placed while the sheet still covers it
      const section = url.hash ? document.getElementById(decodeURIComponent(url.hash.slice(1))) : null;
      const place = () => {
        if (lenis) lenis.scrollTo(section ?? 0, { immediate: true, force: true });
        else window.scrollTo(0, section ? section.getBoundingClientRect().top + window.scrollY : 0);
      };
      await steady();
      place();
      if (section) window.history.replaceState(window.history.state, "", url.hash);
      await firstScreen();
      await steady();
      // pinned sections add their scroll length as they set up, which
      // moves a section further down: place it again once that has settled
      if (section) {
        place();
        await steady();
      }

      el.classList.add("is-lift");
      await wait(LIFT_MS);
      el.className = "pc";
      busy.current = false;
      setCurtainBusy(false);
    };

    // capture, on window: before Next's <Link> routes on its own
    window.addEventListener("click", onClick, true);
    return () => window.removeEventListener("click", onClick, true);
  }, [router, lenis]);

  return (
    <div ref={ref} className="pc" aria-hidden="true">
      <BrandMark className="pc-mark" />
    </div>
  );
}
