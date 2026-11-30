"use client";

import { useEffect, useRef } from "react";

import { mountReveal } from "@/lib/reveal";
import WorkCard from "@/components/ui/WorkCard/WorkCard";
import { WORK } from "@/content/work";
import { WORK_HERO } from "@/content/pages";
import "./WorkLibrary.css";

/* The work library: a quiet heading, then every project as a large card,
   two to a row. The picture is the card; under it, the client in the blue
   and the project's headline. The whole card is one link into the project.

   The heading is deliberately small next to the cards: the portfolio is the
   hero of this page, as the brief asks. */
export default function WorkLibrary() {
  const ref = useRef(null);
  useEffect(() => mountReveal(ref.current), []);

  return (
    <div ref={ref}>
      <header className="wk-head theme-paper">
        <p className="label wk-label">{WORK_HERO.label}</p>
        <h1 className="section-title wk-title">
          {WORK_HERO.title}
          <span className="wk-dot">.</span>
        </h1>
        <p className="wk-lead">{WORK_HERO.lead}</p>
      </header>

      <section className="wk-grid-wrap theme-paper" aria-label="All projects">
        <ul className="wk-grid">
          {WORK.map((w, i) => (
            <li key={w.slug} data-reveal>
              <WorkCard work={w} eager={i < 2} />
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
