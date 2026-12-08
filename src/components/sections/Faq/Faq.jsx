import Link from "next/link";

import { FAQ } from "@/content/faq";
import { CTA_HREF } from "@/content/site";
import "./Faq.css";

/* Questions people ask, answered on the page. The same opening as every
   section (the title on the left, a short line on the right), then one
   hairline row per question across the page: the question in the left
   half, its answer opening in the right half, on the middle line the
   "What we do" columns and the "See all" links share. Native <details>, so
   it works by keyboard and without script, and every answer is real text
   in the page for search and AI answers to read. */
export default function Faq() {
  return (
    <section className="fq theme-paper" aria-labelledby="fq-title">
      <header className="fq-head">
        <h2 className="section-title" id="fq-title">
          Questions
        </h2>
        <p className="fq-intro">
          What people ask before we start. Anything else,{" "}
          <Link href={CTA_HREF}>write to us</Link>.
        </p>
      </header>

      <div className="fq-list">
        {FAQ.map((item) => (
          <details className="fq-item" key={item.q}>
            <summary>
              <span className="fq-q">{item.q}</span>
              <span className="fq-plus" aria-hidden="true" />
            </summary>
            <p className="fq-a">{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
