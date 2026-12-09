"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { useLenis } from "lenis/react";

import { WORDMARK_GLYPHS, WORDMARK_VIEWBOX } from "@/lib/wordmark";
import { openLoaderLanded, openLoaderReveal, arrivedInSite } from "@/lib/loaderGate";
import "./Loader.css";

/* Performance is the design constraint here — the loader is the first thing
   anyone sees, and every refresh plays it. So nothing in it repaints:

   · the fill is one small layer per letter, revealed by two opposing
     transforms (the window slides up, the letter inside slides down by the
     same amount, so it stays put). The previous version moved SVG clip
     rects, which repainted the whole wordmark every frame — measured at one
     full paint per frame.
   · the mark is laid out at the hero's size and starts scaled DOWN, so it is
     rasterised once at full resolution and never blurs or re-rasters.
   · the glide and the fade run on the compositor (Web Animations), so the
     hydration and hero start-up happening underneath cannot stall them. */

const [, , WM_W, WM_H] = WORDMARK_VIEWBOX.split(" ").map(Number);
const INK_TOP = 14.58;
const INK_BOTTOM = 81.74;
const INK_H = INK_BOTTOM - INK_TOP;
const pct = (n, of) => `${(n / of) * 100}%`;

/* each letter's column: from its own origin to the next letter's */
const CELLS = WORDMARK_GLYPHS.map((g, i) => ({
  glyph: g,
  x: g.tx,
  w: (WORDMARK_GLYPHS[i + 1]?.tx ?? WM_W) - g.tx,
}));

/* timing */
const COUNT_TO = 100; // the count runs 000 → 100
const MIN_COUNT = 1.1; // s — the count never finishes faster than this
const MAX_WAIT = 2.5; // s — and never waits on the network longer than this
const TRAVEL = 1100; // ms — centre → the hero's wordmark
/* Motion values follow Emil Kowalski's rules.
   · The glide is on-screen movement, but NOT a symmetric in-out. Every
     symmetric in-out — the old expo (0.87, 0, 0.13, 1) and Emil's strong
     (0.77, 0, 0.175, 1) alike — covers only ~5% of the distance in the first
     quarter of the time, so the hand-off from the count read as a pause.
     This curve has a gentle take-off and a long soft landing: 16% by the
     first quarter (measured), and still no bump on arrival.
   · Everything entering or leaving uses a strong ease-out, never ease-in:
     ease-in delays the first movement, the moment the eye is on it. */
const GLIDE = "cubic-bezier(0.5, 0, 0.15, 1)";
const EASE_OUT = "cubic-bezier(0.23, 1, 0.32, 1)";
const SMOOTH = "cubic-bezier(0.45, 0, 0.55, 1)";
const MOVE = "cubic-bezier(0.77, 0, 0.175, 1)"; // on-screen movement

/* the notes' opening: they arrive together in the centre at one size, part
   to the two corners, then the count grows to its full size and starts */
const NOTE_IN = 100; // ms — fade in, gathered
const SPLIT_AT = 500; // ms — part to the corners
const SPLIT = 600;
const GROW_AT = 1000; // ms — the count grows, and starts ticking
const GROW = 550;
const NOTE_GAP = 12; // px between the two while gathered

/* how wide the mark reads while centred: the page's side padding
   (--pad, clamp(1.25rem, 4vw, 4rem)) either side, capped at 72rem */
const centredWidth = () => {
  const vw = window.innerWidth;
  const pad = Math.min(64, Math.max(20, vw * 0.04));
  return Math.min(vw - pad * 2, 1152);
};

let played = false; // once per page load; a client-side return skips it

/* Once per visit, not once per page load: coming back to home from the
   studio or contact page (a full load) should not sit through the count
   again. The boot script reads the same key, so the black never paints. */
const SEEN_KEY = "l2-seen";
const seenThisVisit = () => {
  try {
    return sessionStorage.getItem(SEEN_KEY) === "1";
  } catch {
    return false;
  }
};

const Glyph = ({ glyph }) => (
  <path
    d={glyph.d}
    transform={`translate(${glyph.tx} 0)`}
    fillRule={glyph.evenodd ? "evenodd" : undefined}
  />
);

export default function Loader() {
  const ref = useRef(null);
  const markRef = useRef(null);
  const lenis = useLenis();
  const lenisRef = useRef(null);
  const lockedRef = useRef(false);

  /* Lenis can arrive after this component's first effect: keep the latest
     instance, and stop it on arrival if the loader is still up. */
  useEffect(() => {
    lenisRef.current = lenis;
    if (lockedRef.current) lenis?.stop();
  }, [lenis]);

  useEffect(() => {
    const root = ref.current;
    const mark = markRef.current;
    if (!root || !mark) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // hidden, never removed: the node is React's, and React removes it
    if (reduced || played || seenThisVisit() || arrivedInSite()) {
      root.style.display = "none";
      window.__l2Unlock?.();
      openLoaderReveal(false);
      openLoaderLanded(false);
      return;
    }
    played = true;

    // the boot script already swallows input; this keeps Lenis quiet too
    window.scrollTo(0, 0);
    lockedRef.current = true;
    lenisRef.current?.stop();

    const unlock = () => {
      lockedRef.current = false;
      window.__l2Unlock?.();
      lenisRef.current?.start();
    };

    /* Lay the mark out exactly on the hero's wordmark, then park it in the
       centre with a transform. Landing is then just "transform: none". */
    const target = document.querySelector(".h2-wordmark-svg");
    let centred = "none";
    const place = () => {
      const r = target?.getBoundingClientRect();
      if (!r) return;
      Object.assign(mark.style, {
        left: `${r.left}px`,
        top: `${r.top}px`,
        width: `${r.width}px`,
        height: `${r.height}px`,
      });
      // centre the INK, not the box — the viewBox carries air above the caps
      const s = centredWidth() / r.width;
      const inkMid = ((INK_TOP + INK_BOTTOM) / 2 / WM_H) * r.height;
      const tx = window.innerWidth / 2 - r.left - (s * r.width) / 2;
      const ty = window.innerHeight / 2 - r.top - s * inkMid;
      centred = `translate3d(${tx}px, ${ty}px, 0) scale(${s})`;
      mark.style.transform = centred;
    };
    place();
    window.addEventListener("resize", place);

    const num = root.querySelector(".l2-num");
    const cells = [...root.querySelectorAll(".l2-cell")].map((cell) => ({
      cell,
      inner: cell.firstElementChild,
    }));

    /* The notes are laid out at their corners, the count at full size, and
       parked in the centre with transforms (FLIP): every step of the opening
       is a compositor transform, and the count only ever scales DOWN from
       the size it was rasterised at, so it never blurs. */
    const status = root.querySelector(".l2-status");
    const count = root.querySelector(".l2-count");
    const aim = () => {
      status.style.transform = count.style.transform = "none";
      const a = status.getBoundingClientRect();
      const b = count.getBoundingClientRect();
      const s =
        parseFloat(getComputedStyle(status).fontSize) /
        parseFloat(getComputedStyle(count).fontSize);
      // the count scales from its bottom-right corner (see Loader.css)
      const w = a.width + NOTE_GAP + b.width * s;
      const x0 = (window.innerWidth - w) / 2;
      const dy = a.top + a.height / 2 - (b.bottom - (b.height * s) / 2);
      status.style.transform = "";
      count.style.transform = "";
      return {
        status: `translate3d(${x0 - a.left}px, 0, 0)`,
        count: `translate3d(${x0 + w - b.right}px, ${dy}px, 0) scale(${s})`,
        corner: `translate3d(0, ${dy}px, 0) scale(${s})`,
      };
    };
    const at = aim();
    const running = [];
    const play = (el, frames, opts) => {
      const anim = el.animate(frames, { fill: "both", ...opts });
      running.push(anim);
      return anim;
    };
    // arrive, gathered in the centre
    [status, count].forEach((el) =>
      play(el, [{ opacity: 0 }, { opacity: 1 }], {
        delay: NOTE_IN,
        duration: 500,
        easing: EASE_OUT,
      })
    );
    // part to the corners
    play(status, [{ transform: at.status }, { transform: "none" }], {
      delay: SPLIT_AT,
      duration: SPLIT,
      easing: MOVE,
    });
    play(count, [{ transform: at.count }, { transform: at.corner }], {
      delay: SPLIT_AT,
      duration: SPLIT,
      easing: MOVE,
    });
    // the count grows to its full size in the corner
    play(count, [{ transform: at.corner }, { transform: "none" }], {
      delay: GROW_AT,
      duration: GROW,
      easing: EASE_OUT,
      fill: "forwards",
    });

    const state = { p: 0 };
    let lastLabel = "";
    const paint = () => {
      const label = String(Math.round(state.p)).padStart(3, "0");
      if (label !== lastLabel) num.textContent = lastLabel = label;
      // letter i fills across its own slice of the count, bottom to top
      cells.forEach(({ cell, inner }, i) => {
        const hidden = 1 - gsap.utils.clamp(0, 1, (state.p / COUNT_TO) * cells.length - i);
        cell.style.transform = `translate3d(0, ${hidden * 100}%, 0)`;
        inner.style.transform = `translate3d(0, ${-hidden * 100}%, 0)`;
      });
    };
    paint();

    // the page is "ready" when it has loaded — or when we stop waiting
    const ready = new Promise((resolve) => {
      if (document.readyState === "complete") resolve();
      else window.addEventListener("load", resolve, { once: true });
      setTimeout(resolve, MAX_WAIT * 1000);
    });

    // in: the mark surfaces out of the black
    const intro = gsap.to(mark, { opacity: 1, duration: 0.8, ease: "power3.out", delay: 0.1 });

    /* Most of the count runs on its own clock, decelerating into a hold at
       86. Ease-OUT, not in-out: an in-out count crawls through its first
       numbers, exactly when someone first looks at it, and reads as slow.
       This one leaps off zero and settles — which reads as "nearly there"
       while the page finishes loading. */
    const lead = gsap.to(state, {
      p: COUNT_TO * 0.86,
      delay: GROW_AT / 1000,
      duration: MIN_COUNT,
      ease: "power3.out",
      onUpdate: paint,
    });

    let finished = false;
    let tail = null;

    const land = () => {
      openLoaderLanded(Boolean(target));
      unlock();
      // the hero's own letters are already on underneath: a quick crossfade
      running.push(
        mark.animate([{ opacity: 1 }, { opacity: 0 }], {
          duration: 250,
          easing: EASE_OUT,
          fill: "forwards",
        })
      );
      running[running.length - 1].onfinish = () => {
        root.style.display = "none";
      };
    };

    const glide = () => {
      window.removeEventListener("resize", place);
      // nothing may have moved the page under the black, but be sure: the
      // mark is aimed at the hero's wordmark as it sits at the very top
      window.scrollTo(0, 0);
      place(); // layout has settled by now — re-aim before leaving

      // the letters are full: their layers can go before the mark moves
      cells.forEach(({ cell, inner }) => {
        cell.style.willChange = inner.style.willChange = "auto";
      });

      const move = mark.animate([{ transform: centred }, { transform: "none" }], {
        duration: TRAVEL,
        easing: GLIDE,
        fill: "forwards",
      });
      // the black lifts under the moving mark; the hero comes up beneath
      const lift = root.querySelector(".l2-ground").animate([{ opacity: 1 }, { opacity: 0 }], {
        delay: TRAVEL * 0.45,
        duration: TRAVEL * 0.75,
        easing: SMOOTH,
        fill: "forwards",
      });
      running.push(move, lift);
      setTimeout(() => openLoaderReveal(Boolean(target)), TRAVEL * 0.45);
      move.onfinish = land;
    };

    const finish = () => {
      if (finished) return;
      finished = true;
      try {
        sessionStorage.setItem(SEEN_KEY, "1");
      } catch {
        /* storage blocked: it simply plays again next time */
      }
      tail = gsap
        .timeline()
        .to(state, { p: COUNT_TO, duration: 0.35, ease: "power2.out", onUpdate: paint })
        // the notes step aside before the mark moves — quicker than they
        // came, and eased out: leaving is the system responding
        .add(() => {
          [status, count].forEach((el) =>
            play(el, [{ opacity: 1 }, { opacity: 0 }], { duration: 250, easing: EASE_OUT })
          );
        }, "+=0.1")
        .add(glide, "+=0.15");
    };

    Promise.all([ready, new Promise((r) => lead.eventCallback("onComplete", r))]).then(finish);

    return () => {
      // StrictMode's rehearsal unmount lands here mid-count: let the real
      // mount play it rather than treating it as already seen
      if (!finished) played = false;
      window.removeEventListener("resize", place);
      intro.kill();
      lead.kill();
      tail?.kill();
      running.forEach((a) => a.cancel());
      lockedRef.current = false;
      lenisRef.current?.start();
    };
  }, []);

  return (
    <div
      className="l2"
      ref={ref}
      aria-hidden="true"
      // a page change inside the site: never painted, not even for a frame
      // (the page transition takes its picture before any effect runs)
      style={arrivedInSite() ? { display: "none" } : undefined}
    >
      {/* the ground: black, lifted at the centre — faded, not flat */}
      <div className="l2-ground" />

      <div className="l2-mark" ref={markRef}>
        {/* the ghost: the whole word, waiting */}
        <svg className="l2-ghost" viewBox={WORDMARK_VIEWBOX} preserveAspectRatio="none">
          {WORDMARK_GLYPHS.map((g, i) => (
            <Glyph key={i} glyph={g} />
          ))}
        </svg>

        {/* the fill: one window per letter over its ink band. The window
            slides up out of the floor while its content slides down by the
            same amount, so the letter stays still and fills from below. */}
        {CELLS.map((c, i) => (
          <span
            className="l2-cell"
            key={i}
            style={{
              left: pct(c.x, WM_W),
              width: pct(c.w, WM_W),
              top: pct(INK_TOP, WM_H),
              height: pct(INK_H, WM_H),
            }}
          >
            <span className="l2-cell-in">
              <svg
                viewBox={`${c.x} ${INK_TOP} ${c.w} ${INK_H}`}
                preserveAspectRatio="none"
              >
                <Glyph glyph={c.glyph} />
              </svg>
            </span>
          </span>
        ))}
      </div>

      {/* the studio's own secondary tagline, verbatim from the old site.
          It replaced "studio morpheus. loading": the wordmark already says
          the name and the count already says loading. */}
      <p className="l2-meta l2-status">Dream bigger. We&apos;ll make it happen.</p>
      <p className="l2-meta l2-count">
        <span className="l2-num">000</span>
      </p>
    </div>
  );
}
