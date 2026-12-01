"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/* Every section title rises into place the first time it scrolls into
   view: a short lift and fade, transform and opacity only. The hidden
   start state exists only once this has run (html.tr-on), so without
   script, or under reduced motion, titles simply show. */
const TITLES = ".section-title, .fq-title, .st-title";

export default function TitleReveal() {
  const path = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const root = document.documentElement;
    const titles = [...document.querySelectorAll(TITLES)];
    // anything already on screen is left as it is: no flash on arrival
    const below = titles.filter((t) => t.getBoundingClientRect().top > window.innerHeight * 0.9);
    below.forEach((t) => t.classList.add("tr-wait"));
    root.classList.add("tr-on");

    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add("tr-in");
          io.unobserve(e.target);
        }),
      { rootMargin: "0px 0px -12% 0px" }
    );
    below.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, [path]);

  return null;
}
