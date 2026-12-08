"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import ClientMarquee from "@/components/ui/ClientMarquee/ClientMarquee";
import TextLink from "@/components/ui/TextLink";
import { CTA_HREF } from "@/content/site";
import { BADGE, PROCESS, STATEMENT, WHAT_WE_DO } from "@/content/copy";
import "./WhatWeDo.css";

gsap.registerPlugin(ScrollTrigger);

/* Real service names only. Each character is placed on its own angular
   step: even spacing regardless of glyph width, which a textPath cannot
   guarantee. */
const BADGE_CHARS = [...BADGE];
const BADGE_STEP = 360 / BADGE_CHARS.length;

/* What we do, said once and in order: the statement, then two columns
   that back it (the words, how we work) split on the page's middle line,
   and who for along the foot. No picture: the section is the studio
   talking, and the work grid below it carries the images.

   It used to carry ten things (label, justified caps statement, disc, two
   justified paragraphs, figure, tagline, borrowed quote, facts ticker, the
   index) in a staggered grid, in seven type styles. The ticker repeated the
   hero's own facts and the quote was someone else's line; both went. The
   statement is now the site's heading voice — Medium, sentence case, left
   set — rather than the one bold, justified, all-caps block on the page. */
export default function WhatWeDo() {
  const ref = useRef(null);

  useEffect(() => {
    const section = ref.current;
    if (!section) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      section.classList.add("is-static");
      return;
    }

    // the badge's spin and the client names' run pause off screen
    const seen = new IntersectionObserver(
      ([entry]) => section.classList.toggle("is-idle", !entry.isIntersecting),
      { rootMargin: "10% 0px" }
    );
    seen.observe(section);

    const ctx = gsap.context(() => {
      /* each word carries a clipped overlay in the full ink over a lighter
         base, and the clip opens as you scroll: a progress state, not a
         one-shot reveal */
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: ".m2-statement",
          start: "top 80%",
          end: "bottom 45%",
          scrub: true,
        },
      });
      gsap.utils.toArray(".m2-fill", section).forEach((fill, i) => {
        tl.to(fill, { clipPath: "inset(0 0% 0 0)", duration: 1 }, i * 0.6);
      });

      // the columns rise in together, a beat apart, as they arrive
      gsap.fromTo(
        ".m2-badge",
        { opacity: 0, y: 14 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.06,
          scrollTrigger: { trigger: section, start: "top 70%", once: true },
        }
      );
      gsap.fromTo(
        ".m2-words, .m2-body .cl2, .m2-col--steps",
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
          stagger: 0.08,
          scrollTrigger: { trigger: ".m2-body", start: "top 80%", once: true },
        }
      );
    }, section);

    return () => {
      seen.disconnect();
      ctx.revert();
    };
  }, []);

  const words = STATEMENT.split(" ");

  return (
    <section className="m2 theme-paper" id="what-we-do" ref={ref}>
      {/* the head: the statement where every section title starts, the
          disc on the right edge */}
      <div className="m2-head">
        <h2 className="m2-statement" aria-label={STATEMENT}>
          {words.map((word, i) => (
            // the space lives OUTSIDE the inline-block, or it collapses
            <span key={i} aria-hidden="true">
              <span className="m2-word">
                <span className="m2-base">{word}</span>
                <span className="m2-fill" data-w={word} />
              </span>{" "}
            </span>
          ))}
        </h2>

        <div className="m2-badge" aria-hidden="true">
          {/* the ring spins; each letter sits at its own angle, pushed out to
              38% of the badge */}
          <div className="m2-badge-ring">
            {BADGE_CHARS.map((ch, i) => (
              <span
                key={i}
                style={{ transform: `rotate(${i * BADGE_STEP}deg) translateY(-38%)` }}
              >
                {ch === " " ? "\u00a0" : ch}
              </span>
            ))}
          </div>
          <span className="m2-badge-disc" />
        </div>
      </div>

      {/* two columns on the page's middle line (where the "See all" links
          start), each opening on its label. The clients close the first
          column, level with the foot of the steps beside it. */}
      <div className="m2-body">
        <div className="m2-col m2-col--words">
          <div className="m2-words">
            <p className="label m2-label">what we do</p>
            <div className="m2-text">
              {WHAT_WE_DO.map((text) => (
                <p key={text}>{text}</p>
              ))}
            </div>
          </div>
          <ClientMarquee />
        </div>

        <div className="m2-col m2-col--steps">
          <p className="label m2-label">how we work</p>
          <ol className="m2-process" aria-label="How we work">
            {PROCESS.map((step, i) => (
              <li key={step.title}>
                <span className="m2-process-n">{String(i + 1).padStart(2, "0")}</span>
                <span className="m2-process-title">{step.title}</span>
                <span className="m2-process-line">{step.line}</span>
              </li>
            ))}
          </ol>
          {/* having said how, the next step: opens the brief (the contact
              sheet catches every link to /contact). Out of flow on wide
              screens, in the section's own bottom air, so nothing moves */}
          <TextLink href={CTA_HREF} size="sm" className="m2-cta">
            Tell us about your dream
          </TextLink>
        </div>
      </div>
    </section>
  );
}
