import { FAQ } from "@/content/faq";
import "./Faq.css";

/* Questions people ask, answered on the page: a centred heading, then one
   row per question that opens in place. Native <details>, so it works by
   keyboard and without script, and every answer is real text in the page
   for search and AI answers to read. */
export default function Faq() {
  return (
    <section className="fq theme-paper" aria-labelledby="fq-title">
      <div className="fq-head">
        <p className="label" lang="hi">[ ०६ · सवाल-जवाब ]</p>
        <h2 className="fq-title" id="fq-title">
          Questions? <span>We have answers.</span>
        </h2>
      </div>

      <div className="fq-list">
        {FAQ.map((item) => (
          <details className="fq-item" key={item.q}>
            <summary>
              <span className="fq-q">{item.q}</span>
              <svg className="fq-chev" viewBox="0 0 16 16" aria-hidden="true">
                <path d="M3.5 6l4.5 4.5L12.5 6" fill="none" stroke="currentColor" strokeWidth="1.6" />
              </svg>
            </summary>
            <p className="fq-a">{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
