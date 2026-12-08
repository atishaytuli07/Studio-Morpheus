"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

import { media, blurOf } from "@/content/work";
import "./WorkCard.css";

/* One project as a card: the picture is the card; under it the client in
   the blue and the project's headline. The whole card is one link into the
   project. Used by the Work library and by home's selected work, so the two
   are always the same thing. `headingLevel` keeps each page's outline.

   On hover (a real pointer only, never under reduced motion) the picture
   goes soft and the project's clip plays, muted, in a small square over it,
   with two frosted tags either side (the service, the year):
     · the soft picture is a pre-blurred copy cross-fading in, so nothing
       is blurred while it moves (opacity only);
     · the clip loads on the first hover, not with the page, and pauses the
       moment the pointer leaves. */
export default function WorkCard({ work, eager = false, headingLevel = 2 }) {
  const Heading = `h${headingLevel}`;
  const m = media(work.cover);
  const videoRef = useRef(null);
  const [armed, setArmed] = useState(false); // the clip's src is set
  const [playing, setPlaying] = useState(false);
  // read inside the load callback, where state could be a render behind
  const hovering = useRef(false);
  // a real pointer, and motion welcome: asked at the moment of hovering
  const canPreview = () =>
    Boolean(work.preview) &&
    window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const enter = () => {
    if (!canPreview()) return;
    hovering.current = true;
    setArmed(true);
    setPlaying(true);
    const v = videoRef.current;
    if (v && v.readyState > 0) v.play().catch(() => {});
  };

  // leaving stops the clip and its download: the next hover asks again
  const leave = () => {
    hovering.current = false;
    setPlaying(false);
    setArmed(false);
    const v = videoRef.current;
    if (v) {
      v.pause();
      v.removeAttribute("src");
      v.load();
    }
  };

  /* first hover: the src arrives with this render, and with preload="none"
     nothing loads until play() asks for it, so ask once it is armed */
  useEffect(() => {
    if (armed && hovering.current) videoRef.current?.play().catch(() => {});
  }, [armed]);

  // once the clip knows its length, start it from the project's moment
  const onLoaded = () => {
    const v = videoRef.current;
    if (!v) return;
    v.currentTime = work.preview.start || 0;
    if (hovering.current) v.play().catch(() => {});
  };

  return (
    <Link
      className={`wk-card${playing ? " is-previewing" : ""}`}
      href={`/work/${work.slug}`}
      onPointerEnter={enter}
      onPointerLeave={leave}
    >
      <figure className="wk-media" style={m.frame}>
        <img
          style={m.img}
          src={work.cover}
          alt={`${work.client}: ${work.services.join(", ").toLowerCase()} by studio morpheus.`}
          loading={eager ? "eager" : "lazy"}
          fetchPriority={eager ? "high" : undefined}
        />
        {work.preview && (
          <>
            <img className="wk-soft" style={m.img} src={blurOf(work.cover)} alt="" aria-hidden="true" loading="lazy" />
            <span className="wk-clip" aria-hidden="true">
              <video
                ref={videoRef}
                src={armed ? work.preview.src : undefined}
                muted
                loop
                playsInline
                preload="none"
                onLoadedMetadata={onLoaded}
              />
            </span>
            {/* two frosted tags either side of the clip: what, and when */}
            <span className="wk-tag wk-tag--l" aria-hidden="true">{work.services[0]}</span>
            {work.year && (
              <span className="wk-tag wk-tag--r" aria-hidden="true">©{work.year}</span>
            )}
          </>
        )}
      </figure>
      <p className="wk-client">{work.client}</p>
      <Heading className="wk-name">{work.title}</Heading>
    </Link>
  );
}
