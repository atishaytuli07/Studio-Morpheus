"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

import { useQueryParam } from "@/lib/useQueryParam";
import "./Library.css";

/* The parts of a library page, shared by /work and /services so the two
   are one design: the centred heading, the bar (how many, and Grid /
   List), and the list view. Each page brings its own grid cards.

   The view is kept in the address (?view=list), so it can be shared. */

/* The heading: label, the page's title with its blue full stop, a lead.
   On bone by default; `tone="navy"` for the studio page, which opens on
   the navy like home. `meta` adds a centred row of facts under the lead. */
export function LibraryHead({ label, title, lead, meta, tone = "paper" }) {
  return (
    <header className={tone === "navy" ? "lib-head lib-head--navy" : "lib-head theme-paper"}>
      <p className="label lib-label">{label}</p>
      <h1 className="section-title lib-title">
        {title}
        <span className="lib-dot">.</span>
      </h1>
      <p className="lib-lead">{lead}</p>
      {meta && (
        <dl className="lib-facts">
          {meta.map(([k, v]) => (
            <div key={k}>
              <dt className="label">{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      )}
    </header>
  );
}

/* Which view is on. The address says which to open with; a click on Grid
   / List then decides, and writes it back to the address without a page
   change. */
export function useLibraryView() {
  const asked = useQueryParam("view") === "list" ? "list" : "grid";
  const [chosen, setChosen] = useState(null);
  const view = chosen ?? asked;
  const show = (v) => {
    if (v === view) return;
    setChosen(v);
    window.history.replaceState(null, "", v === "list" ? "?view=list" : window.location.pathname);
  };
  return [view, show];
}

/* the bar over the items: how many on the left, how to see them on the
   right, a hairline under both */
export function LibraryBar({ label, count, view, onView, groupLabel }) {
  return (
    <div className="lib-bar">
      <p className="label lib-count">
        {label} <sup>({count})</sup>
      </p>
      <div className="lib-views" role="group" aria-label={groupLabel}>
        {["grid", "list"].map((v) => (
          <button
            type="button"
            key={v}
            className="lib-view"
            aria-pressed={view === v}
            onClick={() => onView(v)}
          >
            {v === "grid" ? "Grid" : "List"}
          </button>
        ))}
      </div>
    </div>
  );
}

/* ---------- the list ----------
   Each item as one big line, its name at display size. Pointing at a line
   fills it navy edge to edge, its words in bone, and its picture follows
   the pointer. On a touch screen, where nothing hovers, each line carries
   a small picture of its own.
   items: { key, href, name, meta, src, frame, imgStyle, ariaLabel? } */

export function LibraryList({ items }) {
  const listRef = useRef(null);
  const peekRef = useRef(null);

  /* The picture follows the pointer on a soft lag (transform only, one
     frame loop that runs only while it is catching up), and shows the
     item under the pointer. All of it is set on the elements directly:
     moving along the list never re-renders it. */
  useEffect(() => {
    const list = listRef.current;
    const peek = peekRef.current;
    if (!list || !peek) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let x = 0;
    let y = 0;
    let tx = 0;
    let ty = 0;
    let raf = 0;
    let first = true;
    let shown = null;

    const place = () => {
      // to the right of the pointer, or to its left near the right edge
      const w = peek.offsetWidth;
      const h = peek.offsetHeight;
      const right = tx + 32 + w < window.innerWidth - 16;
      const gx = right ? tx + 32 : tx - 32 - w;
      const gy = Math.min(Math.max(ty - h / 2, 16), window.innerHeight - h - 16);
      if (first || still) {
        x = gx;
        y = gy;
        first = false;
      } else {
        x += (gx - x) * 0.18;
        y += (gy - y) * 0.18;
      }
      peek.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      raf = Math.abs(gx - x) + Math.abs(gy - y) > 0.5 ? requestAnimationFrame(place) : 0;
    };

    const show = (slug) => {
      if (slug === shown) return;
      shown = slug;
      peek.classList.toggle("is-on", Boolean(slug));
      for (const el of peek.children) {
        const on = el.dataset.slug === slug;
        // each picture is fetched the first time its line is pointed at,
        // not all twelve at once
        const img = el.firstElementChild;
        if (on && !img.getAttribute("src")) img.src = img.dataset.src;
        el.classList.toggle("is-on", on);
      }
    };

    const move = (e) => {
      tx = e.clientX;
      ty = e.clientY;
      if (!raf) raf = requestAnimationFrame(place);
      show(e.target.closest?.(".lib-row")?.dataset.slug ?? null);
    };
    const enter = (e) => {
      first = true;
      move(e);
    };
    const leave = () => show(null);

    list.addEventListener("pointerenter", enter);
    list.addEventListener("pointermove", move);
    list.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(raf);
      list.removeEventListener("pointerenter", enter);
      list.removeEventListener("pointermove", move);
      list.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <>
      <ol className="lib-list" ref={listRef}>
        {items.map((it) => (
          <li key={it.key}>
            <Link href={it.href} className="lib-row" data-slug={it.key} aria-label={it.ariaLabel}>
              {/* touch screens: the picture lives in the line */}
              <span className="lib-row-thumb" style={it.frame} aria-hidden="true">
                <img src={it.src} alt="" loading="lazy" style={it.imgStyle} />
              </span>
              <span className="lib-row-name">{it.name}</span>
              <span className="lib-row-meta">{it.meta}</span>
              {/* the navy fill holds a bone copy of the same words, so the
                  words and the fill change together, frame for frame */}
              <span className="lib-row-fill" aria-hidden="true">
                <span className="lib-row-name">{it.name}</span>
                <span className="lib-row-meta">{it.meta}</span>
              </span>
            </Link>
          </li>
        ))}
      </ol>

      {/* the picture that follows the pointer (a real pointer only) */}
      <div className="lib-peek" ref={peekRef} aria-hidden="true">
        {items.map((it) => (
          <span key={it.key} className="lib-peek-img" data-slug={it.key} style={it.frame}>
            <img data-src={it.src} alt="" style={it.imgStyle} decoding="async" />
          </span>
        ))}
      </div>
    </>
  );
}
