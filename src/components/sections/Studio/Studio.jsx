"use client";

import { useEffect, useRef } from "react";

import { mountParallax } from "@/lib/parallax";
import { mountReveal } from "@/lib/reveal";
import Button from "@/components/ui/Button";
import SectionHeading from "@/components/ui/SectionHeading";
import { FOUNDER } from "@/content/pages";
import { PROCESS } from "@/content/copy";
import { SERVICES } from "@/content/services";
import "./Studio.css";

const n2 = (i) => String(i + 1).padStart(2, "0");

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
          <p className="label">[ 01 · the founder ]</p>
          <h2 className="st-title" id="st-founder-title" data-reveal>
            {FOUNDER.title.slice(0, -1)}
            <span className="st-dot">.</span>
          </h2>
          {FOUNDER.story.map((p, i) => (
            <p className={i === 0 ? "st-p st-lead" : "st-p"} key={p.slice(0, 24)} data-reveal>
              {p}
            </p>
          ))}
          <p className="st-sign" data-reveal>
            <span>{FOUNDER.name}</span>
            <span className="label">{FOUNDER.role}</span>
          </p>
        </div>
      </section>

      {/* ---------- how we work ---------- */}
      <section className="st-how" aria-labelledby="st-how-title">
        <div className="st-head">
          <SectionHeading
            label="[ 02 · how we work ]"
            title={
              <span id="st-how-title">
                One team, from the first{" "}
                <br />
                idea to the final frame<span className="st-dot">.</span>
              </span>
            }
          />
        </div>
        <ol className="st-steps">
          {PROCESS.map((step, i) => (
            <li key={step.title} data-reveal>
              <span className="st-n">{n2(i)}</span>
              <span className="st-step-title">{step.title}</span>
              <span className="st-step-line">{step.line}</span>
            </li>
          ))}
        </ol>
      </section>

      {/* ---------- what we do ---------- */}
      <section className="st-do theme-paper" aria-labelledby="st-do-title">
        <div className="st-head st-head--split">
          <div>
            <SectionHeading
              label="[ 03 · what we do ]"
              title={
                <span id="st-do-title">
                  Nine disciplines,{" "}
                  <br />
                  one studio<span className="st-dot">.</span>
                </span>
              }
            />
          </div>
          <Button href="/#services" variant="dark" className="st-do-btn">
            See the services
          </Button>
        </div>
        <ol className="st-list">
          {SERVICES.map((s, i) => (
            <li key={s.name} data-reveal>
              <span className="st-n">{n2(i)}</span>
              <span className="st-name">{s.name}</span>
              <span className="st-about">{s.about}</span>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
