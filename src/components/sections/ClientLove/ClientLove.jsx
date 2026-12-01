"use client";

import { useEffect, useRef, useState } from "react";

import SectionHeading from "@/components/ui/SectionHeading";
import { TESTIMONIAL_RUN } from "@/content/testimonials";
import "./ClientLove.css";

/* a plain horizontal arrow for the row's two buttons */
const Arrow = ({ back }) => (
  <svg className="t3-arrow" viewBox="0 0 16 16" aria-hidden="true" style={back ? { transform: "scaleX(-1)" } : undefined}>
    <path d="M2.5 8h10.5M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.5" />
  </svg>
);

/* A pair of drawn quote marks (the display face may not carry the curly
   glyphs at this weight, and a fallback would show) */
const Marks = ({ className }) => (
  <svg className={className} viewBox="0 0 28 22" aria-hidden="true">
    <path d="M0 22V12.5C0 5.6 3.6 1.4 10.8 0l1.2 3.6C8.6 4.6 6.9 6.7 6.8 10H12v12H0Zm16 0V12.5C16 5.6 19.6 1.4 26.8 0L28 3.6c-3.4 1-5.1 3.1-5.2 6.4H28v12H16Z" />
  </svg>
);

/* A video testimonial: just the video, the full height of the card, with
   a play button.
   Plays with sound and the browser's own controls once asked; nothing
   loads before that. */
function VideoCard({ item }) {
  const ref = useRef(null);
  const [on, setOn] = useState(false);
  const play = () => setOn(true);
  return (
    <figure className="t3-card t3-video">
      <div className="t3-frame">
        {on ? (
          <video ref={ref} src={item.src} poster={item.poster} controls playsInline autoPlay />
        ) : (
          <button type="button" className="t3-play" onClick={play} aria-label={`Play ${item.name}'s video`}>
            <img src={item.poster} alt="" loading="lazy" />
            <span className="t3-play-icon" aria-hidden="true">
              <svg viewBox="0 0 16 16">
                <path d="M5 3.5v9l7.5-4.5z" fill="currentColor" />
              </svg>
            </span>
          </button>
        )}
      </div>
    </figure>
  );
}

/* Client love: simple cards on bone, in one row that scrolls sideways
   (a swipe, a trackpad, or the two arrows). Two written words, then a
   video, and again. Same ground, same ink, same frame as the work cards. */
export default function ClientLove() {
  const trackRef = useRef(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  useEffect(() => {
    const t = trackRef.current;
    if (!t) return;
    const read = () => {
      const start = t.scrollLeft < 8;
      const end = t.scrollLeft + t.clientWidth > t.scrollWidth - 8;
      setEdge((p) => (p.start === start && p.end === end ? p : { start, end }));
    };
    read();
    t.addEventListener("scroll", read, { passive: true });
    window.addEventListener("resize", read);
    return () => {
      t.removeEventListener("scroll", read);
      window.removeEventListener("resize", read);
    };
  }, []);

  // one card's width (plus the gap) per press
  const go = (dir) => {
    const t = trackRef.current;
    const card = t?.querySelector(".t3-card");
    if (!t || !card) return;
    const gap = parseFloat(getComputedStyle(t).columnGap) || 0;
    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    t.scrollBy({ left: dir * (card.offsetWidth + gap), behavior: smooth ? "smooth" : "auto" });
  };

  return (
    <section className="t3 theme-paper" aria-labelledby="t3-title">
      <header className="t3-head">
        <div>
          <SectionHeading
            label="[ ०५ · क्लाइंट्स का प्यार ]"
            title={<span id="t3-title">Client love</span>}
          />
        </div>
        <div className="t3-arrows">
          <button type="button" onClick={() => go(-1)} disabled={edge.start} aria-label="Previous">
            <Arrow back />
          </button>
          <button type="button" onClick={() => go(1)} disabled={edge.end} aria-label="Next">
            <Arrow />
          </button>
        </div>
      </header>

      <div className="t3-track" ref={trackRef} tabIndex={0} aria-label="Client testimonials">
        {TESTIMONIAL_RUN.map((item, i) =>
          item.kind === "video" ? (
            <VideoCard item={item} key={i} />
          ) : (
            <figure className="t3-card t3-quote" key={i}>
              <Marks className="t3-marks" />
              <blockquote>
                <p>{item.quote}</p>
              </blockquote>
              <figcaption className="t3-author">
                <span className="t3-name">{item.name}</span>
                <span className="t3-role">{item.role}</span>
              </figcaption>
            </figure>
          )
        )}
      </div>
    </section>
  );
}
