"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import TextLink from "@/components/ui/TextLink";
import SectionHeading from "@/components/ui/SectionHeading";
import WorkCard from "@/components/ui/WorkCard/WorkCard";
import { WORK, FEATURED } from "@/content/work";
import { WORK_HREF } from "@/content/site";
import "./SelectedWork.css";

gsap.registerPlugin(ScrollTrigger);

const FEATURED_WORK = FEATURED.map((slug) => WORK.find((w) => w.slug === slug));

export default function SelectedWork() {
  const ref = useRef(null);

  useEffect(() => {
    const section = ref.current;
    if (!section) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      section.classList.add("is-static");
      return;
    }

    const ctx = gsap.context(() => {
      // one-shot rise per row as it arrives, the cards a beat apart
      gsap.fromTo(
        ".w2-card",
        { opacity: 0, y: 48 },
        {
          opacity: 1,
          y: 0,
          duration: 1.1,
          ease: "power3.out",
          stagger: 0.09,
          scrollTrigger: { trigger: ".w2-grid", start: "top 82%", once: true },
        }
      );
    }, section);


    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section className="w2 theme-paper" id="work" ref={ref}>
      <header className="w2-head">
        <div>
          <SectionHeading title="Selected work" />
        </div>
      </header>

      {/* the Work page's own cards, two to a row */}
      <ul className="w2-grid">
        {FEATURED_WORK.map((w) => (
          <li className="w2-card" key={w.slug}>
            <WorkCard work={w} headingLevel={3} />
          </li>
        ))}
      </ul>

      <TextLink href={WORK_HREF} count={WORK.length} className="w2-all">
        See all projects
      </TextLink>
    </section>
  );
}
