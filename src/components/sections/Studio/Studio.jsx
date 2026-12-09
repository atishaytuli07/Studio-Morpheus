"use client";

import { useEffect, useRef } from "react";

import { mountParallax } from "@/lib/parallax";
import { mountReveal } from "@/lib/reveal";
import Process from "@/components/sections/Process/Process";
import { FOUNDER } from "@/content/pages";
import { SERVICES } from "@/content/services";
import "./Studio.css";

// the nine disciplines as rows: each one's name and what it is
const DISCIPLINES = {
  label: "what we do",
  title: "Nine disciplines, one studio",
  steps: SERVICES.map((s) => ({ title: s.name, line: s.about })),
};

/* The studio page's body, in three movements: who started it (bone), how
   the studio works (navy), what it does (bone). The same grounds, label,
   heading and hairline rows as the home page; nothing new to learn. */
export default function Studio() {
  const ref = useRef(null);

  useEffect(() => {
    const root = ref.current;
    const stopReveal = mountReveal(root);
    const stopParallax = mountParallax(root);
    return () => {
      stopReveal();
      stopParallax();
    };
  }, []);

  return (
    <div ref={ref}>
      {/* ---------- the founder ---------- */}
      <section className="st-founder theme-paper" aria-labelledby="st-founder-title">
        <figure className="st-portrait" data-reveal>
          <img
            src={FOUNDER.photo}
            alt={`${FOUNDER.name}, ${FOUNDER.role} of studio morpheus.`}
            data-speed="0.14"
          />
        </figure>

        <div className="st-story">
          <p className="label">the founder</p>
          <h2 className="st-title" id="st-founder-title" data-reveal>
            {FOUNDER.title.slice(0, -1)}
            <span className="st-dot">.</span>
          </h2>
          {FOUNDER.story.map((p, i) => (
            <p className="st-p" key={p.slice(0, 24)} data-reveal>
              {p}
            </p>
          ))}
          <p className="st-sign" data-reveal>
            <span>{FOUNDER.name}</span>
            <span>{FOUNDER.role}</span>
          </p>
        </div>
      </section>

      {/* ---------- how we work (shared with /services) ---------- */}
      <Process />

      {/* ---------- what we do: the nine, the heading held beside them ---------- */}
      <Process
        tone="paper"
        sticky
        content={DISCIPLINES}
        id="st-do-title"
        sectionId="what-we-do"
        link={{ href: "/services", label: "See the services" }}
      />
    </div>
  );
}
