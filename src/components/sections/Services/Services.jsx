"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";

import { ArrowSwap } from "@/components/ui/Icons";
import { SERVICES, SERVICES_INTRO } from "@/content/services";
import TextLink from "@/components/ui/TextLink";
import "./Services.css";

const clamp = (n, lo, hi) => Math.min(hi, Math.max(lo, n));

/* Each card's scatter, measured from Mandelo: [x %, y %, degrees]. At the
   start of the pass every card sits at its own offset and tilt; they all
   straighten together to a neat row at the middle of the pass, then scatter
   again the mirrored way. The pattern repeats down the row. */
const SCATTER = [
  [30, 12, 7],
  [-20, 14, -12],
  [27, -14, -5],
  [-21, 17, -10],
  [26, -15, 10],
];
const SCALE_FROM = 0.84; // the cards grow to full size across the pass
/* scroll per pixel the row travels: above 1 the row moves a little slower
   than the page, so each card is there long enough to see */
const PACE = 1.4; // Mandelo's is 2.3; ours shorter, so the hold never drags

/* Services: a held bone stage with the title in the middle, and the nine
   disciplines passing over it as one row of cards while the page scrolls
   (Mandelo's "Selected work"). The row arrives scattered, every card at
   its own angle, straightens into a neat line as it crosses, and scatters
   again as it leaves. A ring at the foot fills with the pass and names the
   card in the middle.

   Transform only, one read and one write per frame, nothing measured
   while scrolling. Each card opens the contact page with its discipline
   already chosen. Under reduced motion it is a plain row you swipe. */
/* the pinned pass: the section is held while the row of cards moves
   across it, scattered at the ends and in a neat row at the middle.
   Returns its own teardown. */
function startHold(section, track, ring, count) {
  const cards = [...track.querySelectorAll(".s4-card")];
  let travel = 0; // px the row moves across the whole pass
  let top = 0; // the section's top in the page
  let span = 1; // scroll distance the stage is held for
  let centres = []; // each card's centre within the row, at rest
  let vw = 1;
  let raf = 0;
  let last = -1;

  // measured once, and again on resize: never while scrolling
  const measure = () => {
    vw = window.innerWidth;
    track.style.transform = "none";
    cards.forEach((c) => (c.style.transform = "none"));
    travel = Math.max(0, track.scrollWidth - vw);
    centres = cards.map((c) => c.offsetLeft + c.offsetWidth / 2);
    // the hold is as long as the row's travel, so the cards move with
    // the scroll at about the page's own speed
    section.style.height = `${window.innerHeight + travel * PACE}px`;
    top = section.getBoundingClientRect().top + window.scrollY;
    span = Math.max(1, section.offsetHeight - window.innerHeight);
    last = -1;
    frame();
  };

  const frame = () => {
    raf = 0;
    const p = clamp((window.scrollY - top) / span, 0, 1);
    if (p === last) return;
    last = p;
    const x = -p * travel;
    track.style.transform = `translate3d(${x.toFixed(1)}px, 0, 0)`;

    // +1 scattered at the start, 0 a neat row at the middle, -1 the
    // mirrored scatter at the end (linear, as Mandelo's)
    const f = 1 - 2 * p;
    const scale = SCALE_FROM + (1 - SCALE_FROM) * p;
    let nearest = 0;
    let best = Infinity;
    cards.forEach((card, i) => {
      const [sx, sy, sr] = SCATTER[i % SCATTER.length];
      card.style.transform =
        `translate3d(${(sx * f).toFixed(2)}%, ${(sy * f).toFixed(2)}%, 0) ` +
        `rotate(${(sr * f).toFixed(2)}deg) scale(${scale.toFixed(4)})`;
      const d = Math.abs(centres[i] + x - vw / 2);
      if (d < best) {
        best = d;
        nearest = i;
      }
    });

    // the ring fills with the pass; the number is the card in the middle
    ring?.style.setProperty("--p", p.toFixed(4));
    if (count)
      count.textContent = String(nearest + 1).padStart(2, "0");
  };

  const onScroll = () => {
    if (!raf) raf = requestAnimationFrame(frame);
  };

  // the cards are layers only while the stage is near the screen
  const near = new IntersectionObserver(
    ([e]) => section.classList.toggle("is-live", e.isIntersecting),
    { rootMargin: "25% 0px" },
  );
  near.observe(section);

  /* resizes are batched to one frame, and a change of height alone (a
     phone's toolbar sliding in and out mid-scroll) is ignored: it would
     re-set the section's length under the finger */
  let cancelled = false;
  let lastW = window.innerWidth;
  let rq = 0;
  const onResize = () => {
    if (
      window.innerWidth === lastW &&
      window.matchMedia("(pointer: coarse)").matches
    )
      return;
    lastW = window.innerWidth;
    cancelAnimationFrame(rq);
    rq = requestAnimationFrame(measure);
  };
  const remeasure = () => !cancelled && measure();

  measure();
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onResize);
  // images and fonts can change the row's width after the first measure
  window.addEventListener("load", remeasure);
  document.fonts?.ready.then(remeasure);

  return () => {
    cancelled = true;
    cancelAnimationFrame(raf);
    cancelAnimationFrame(rq);
    near.disconnect();
    window.removeEventListener("scroll", onScroll);
    window.removeEventListener("resize", onResize);
    window.removeEventListener("load", remeasure);
    // nothing of the hold stays behind for the swipe row
    section.style.height = "";
    section.classList.remove("is-live");
    track.style.transform = "";
    cards.forEach((c) => (c.style.transform = ""));
    ring?.style.removeProperty("--p");
  };
}

export default function Services() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const ringRef = useRef(null);
  const countRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    /* The same three cases the CSS lays out as a plain swipe row: no hold.
       Watched, not read once: crossing the breakpoint (a window resized,
       a tablet turned) switches between the hold and the row, and leaving
       the hold clears everything it wrote inline. */
    const swipe = window.matchMedia(
      "(prefers-reduced-motion: reduce), (max-width: 700px), (pointer: coarse)"
    );
    let stopHold = null;
    const apply = () => {
      stopHold?.();
      stopHold = null;
      section.classList.toggle("is-static", swipe.matches);
      if (!swipe.matches)
        stopHold = startHold(section, track, ringRef.current, countRef.current);
    };
    apply();
    swipe.addEventListener("change", apply);

    return () => {
      swipe.removeEventListener("change", apply);
      stopHold?.();
    };
  }, []);

  return (
    <>
      <section
        className="s4 theme-paper"
        id="services"
        ref={sectionRef}
        aria-labelledby="s4-title"
      >
        <div className="s4-stage">
          {/* the title, in the middle of the held screen; the cards pass over it */}
          <div className="s4-head">
            <div>
              <h2 className="section-title" id="s4-title">
                Services
              </h2>
            </div>
            <p className="s4-intro">{SERVICES_INTRO}</p>
          </div>

          <ul className="s4-track" ref={trackRef}>
            {SERVICES.map((s, i) => (
              <li className="s4-card" key={s.name}>
                <Link
                  className="s4-link"
                  href={`/contact?service=${encodeURIComponent(s.name)}`}
                  aria-label={`${s.name}: start a project`}
                >
                  <img
                    src={`/services/photo/service-${i + 1}.jpg`}
                    alt={`${s.name} by studio morpheus.`}
                    loading="lazy"
                  />
                  <span className="s4-shade" aria-hidden="true" />
                  <span className="s4-foot">
                    <span className="s4-text">
                      <span className="s4-name">{s.name}</span>
                      <span className="s4-line">{s.line}</span>
                    </span>
                    <ArrowSwap />
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          {/* the pass, as a ring: fills as the row crosses; the number is the
            card in the middle */}
          <div className="s4-ring" ref={ringRef} aria-hidden="true">
            <svg viewBox="0 0 48 48">
              <circle className="s4-ring-track" cx="24" cy="24" r="21" />
              <circle
                className="s4-ring-fill"
                cx="24"
                cy="24"
                r="21"
                pathLength="1"
              />
            </svg>
            <span ref={countRef}>01</span>
          </div>
        </div>
      </section>

      {/* after the pass: every discipline, written out, on the studio page.
        Outside the section, whose height the pass sets. */}
      <div className="s4-more theme-paper">
        <TextLink href="/services" count={SERVICES.length}>
          See all services
        </TextLink>
      </div>
    </>
  );
}
