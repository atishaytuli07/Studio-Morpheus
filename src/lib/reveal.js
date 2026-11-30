import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/* Everything marked [data-reveal] inside `root` rises in once as it
   arrives, a beat apart when several arrive together. Transform and
   opacity only; nothing under reduced motion. Returns the cleanup. */
export function mountReveal(root) {
  if (!root) return () => {};
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return () => {};

  const ctx = gsap.context(() => {
    const items = gsap.utils.toArray("[data-reveal]", root);
    gsap.set(items, { opacity: 0, y: 28 });
    ScrollTrigger.batch(items, {
      start: "top 88%",
      once: true,
      onEnter: (batch) =>
        gsap.to(batch, {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
          stagger: 0.08,
          overwrite: true,
        }),
    });
  }, root);

  return () => ctx.revert();
}
