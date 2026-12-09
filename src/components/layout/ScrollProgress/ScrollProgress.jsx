"use client";

import { useEffect, useRef } from "react";
import { useLenis } from "lenis/react";
import { wordmarkLanded } from "@/lib/loaderGate";
import "./ScrollProgress.css";

/* A thin rail on the right edge that shows where you are on the page, in
   place of the hidden native scrollbar. The thumb only ever moves by
   transform, written straight to the element on Lenis's own scroll tick:
   no React state, no re-render. Drag the thumb to scroll. */
export default function ScrollProgress() {
  const railRef = useRef(null);
  const thumbRef = useRef(null);
  const size = useRef({ rail: 0, thumb: 0 });

  const paint = (lenis) => {
    const rail = railRef.current;
    const thumb = thumbRef.current;
    if (!rail || !thumb || !lenis) return;
    const limit = lenis.limit;
    // nothing to scroll: no rail
    rail.classList.toggle("is-empty", limit < 4);
    const railH = rail.clientHeight;
    const thumbH = Math.max(28, (railH * window.innerHeight) / (limit + window.innerHeight));
    if (size.current.thumb !== thumbH || size.current.rail !== railH) {
      size.current = { rail: railH, thumb: thumbH };
      thumb.style.height = `${thumbH}px`;
    }
    const p = limit > 0 ? Math.min(1, Math.max(0, lenis.scroll / limit)) : 0;
    thumb.style.transform = `translate3d(0, ${p * (railH - thumbH)}px, 0)`;
  };

  const lenis = useLenis(paint);

  // hidden while the home loader plays; shown once it has handed over
  useEffect(() => {
    let live = true;
    wordmarkLanded().then(() => live && railRef.current?.classList.add("is-ready"));
    return () => {
      live = false;
    };
  }, []);

  // first paint, and again when the page or the window changes size
  useEffect(() => {
    if (!lenis) return;
    const update = () => paint(lenis);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(document.body);
    window.addEventListener("resize", update);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", update);
    };
  }, [lenis]);

  // drag the thumb: the page follows the pointer
  useEffect(() => {
    const thumb = thumbRef.current;
    if (!thumb || !lenis) return;
    let start = null;
    const down = (e) => {
      start = { y: e.clientY, scroll: lenis.scroll };
      thumb.setPointerCapture(e.pointerId);
      thumb.classList.add("is-drag");
      e.preventDefault();
    };
    const move = (e) => {
      if (!start) return;
      const { rail, thumb: t } = size.current;
      const travel = rail - t;
      if (travel <= 0) return;
      const to = start.scroll + ((e.clientY - start.y) / travel) * lenis.limit;
      lenis.scrollTo(to, { immediate: true });
    };
    const up = () => {
      start = null;
      thumb.classList.remove("is-drag");
    };
    thumb.addEventListener("pointerdown", down);
    thumb.addEventListener("pointermove", move);
    thumb.addEventListener("pointerup", up);
    thumb.addEventListener("pointercancel", up);
    return () => {
      thumb.removeEventListener("pointerdown", down);
      thumb.removeEventListener("pointermove", move);
      thumb.removeEventListener("pointerup", up);
      thumb.removeEventListener("pointercancel", up);
    };
  }, [lenis]);

  return (
    <div className="sp" ref={railRef} aria-hidden="true">
      <div className="sp-thumb" ref={thumbRef} />
    </div>
  );
}
