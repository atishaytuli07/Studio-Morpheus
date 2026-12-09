"use client";

import { useEffect, useRef } from "react";

import { mountReveal } from "@/lib/reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import TextLink from "@/components/ui/TextLink";
import { PROCESS } from "@/content/copy";
import "@/components/sections/Studio/Studio.css";

const n2 = (i) => String(i + 1).padStart(2, "0");

/* Numbered rows under a heading, split on the page's middle line: the
   heading on the left, the rows from the middle line, as home's "What we
   do" sits. By default, how we work (the four steps).
     tone="paper"  on bone (otherwise the navy ground it sits on)
     content       { label, title, steps: [{ title, line }] }
     link          { href, label }: a link under the heading
     sticky        the heading stays in view beside a long list
     standalone    reveals itself (the studio page's own reveal covers it
                   there) */
const HOW = {
  label: "how we work",
  title: "One team, from the first idea to the final frame",
  steps: PROCESS,
};

export default function Process({
  standalone = false,
  tone,
  content = HOW,
  id = "st-how-title",
  sectionId,
  link,
  sticky = false,
}) {
  const ref = useRef(null);

  useEffect(() => {
    if (!standalone) return;
    return mountReveal(ref.current);
  }, [standalone]);

  const cls = ["st-how", tone === "paper" && "st-how--paper theme-paper", sticky && "st-how--sticky"]
    .filter(Boolean)
    .join(" ");

  return (
    <section className={cls} id={sectionId} aria-labelledby={id} ref={ref}>
      <div className="st-head">
        <SectionHeading
          label={content.label}
          title={
            <span id={id}>
              {content.title}
              <span className="st-dot">.</span>
            </span>
          }
        />
        {link && (
          <TextLink href={link.href} size="sm" className="st-head-link">
            {link.label}
          </TextLink>
        )}
      </div>
      <ol className="st-steps">
        {content.steps.map((step, i) => (
          <li key={step.title} data-reveal>
            <span className="st-n">{n2(i)}</span>
            <span className="st-step-title">{step.title}</span>
            <span className="st-step-line">{step.line}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}
