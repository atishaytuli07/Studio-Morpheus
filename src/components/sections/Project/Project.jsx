"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";

import { mountReveal } from "@/lib/reveal";
import TextLink from "@/components/ui/TextLink";
import { ArrowIcon } from "@/components/ui/Icons";
import { WORK, media } from "@/content/work";
import "./Project.css";

/* One project, opened from the library:

     · the title   — under the site's nav: the client and year, large, on
                     the left; the project's line and a scroll cue on the
                     right. Each line rises out of its own mask;
     · the cover   — the picture, the full screen, framed;
     · the opening — the project in one large paragraph, then its facts;
     · the gallery — pictures in sequence, a full row or a pair;
     · the story   — the write-up, in a narrow column;
     · next        — the following project, one click on. */
export default function Project({ work, next }) {
  const ref = useRef(null);

  useEffect(() => mountReveal(ref.current), []);

  const facts = [
    ["Client", work.client],
    ["Services", work.services.join(", ")],
    work.year && ["Year", work.year],
  ].filter(Boolean);

  return (
    <article className="pj" ref={ref} aria-labelledby="pj-title">
      {/* ---------- the title: the first screen is type ---------- */}
      <header className="pj-top theme-paper">
        <h1 className="pj-name" id="pj-title">
          <span className="pj-line">
            <span style={{ "--d": "0ms" }}>{work.client}</span>
          </span>
          {work.year && (
            <span className="pj-line">
              <span style={{ "--d": "90ms" }}>{work.year}</span>
            </span>
          )}
          <span className="pj-sr">: {work.title}</span>
        </h1>
        <div className="pj-side">
          <p className="pj-line pj-statement" aria-hidden="true">
            <span style={{ "--d": "260ms" }}>{work.title}</span>
          </p>
          <p className="pj-line pj-cue" aria-hidden="true">
            <span style={{ "--d": "380ms" }}>(Scroll)</span>
          </p>
        </div>
      </header>

      {/* ---------- the cover ---------- */}
      <figure className="pj-hero pj-media" style={media(work.cover).frame}>
        <img style={media(work.cover).img} src={work.cover} alt={`${work.title}: ${work.client} by studio morpheus.`} fetchPriority="high" />
      </figure>

      {/* ---------- the opening ---------- */}
      <section className="pj-open theme-paper">
        <p className="pj-intro" data-reveal>
          {work.intro}
        </p>
        <dl className="pj-facts" data-reveal>
          {facts.map(([k, v]) => (
            <div key={k}>
              <dt className="label">{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
          {work.live && (
            <div>
              <dt className="label">See it</dt>
              <dd>
                <a href={work.live} target="_blank" rel="noreferrer">
                  {work.live.includes("instagram.com") ? "On Instagram" : "Visit the site"}
                </a>
              </dd>
            </div>
          )}
        </dl>
      </section>

      {/* ---------- the gallery ---------- */}
      <section className="pj-gallery theme-paper" aria-label="Gallery">
        {work.gallery.map((block, i) =>
          block.full ? (
            <figure className="pj-media pj-full" key={i} style={media(block.full).frame} data-reveal>
              <img style={media(block.full).img} src={block.full} alt={`${work.client}: ${work.services.join(", ").toLowerCase()} by studio morpheus.`} loading="lazy" />
            </figure>
          ) : (
            <div className="pj-pair" key={i}>
              {block.pair.map((src) => (
                <figure className="pj-media" key={src} style={media(src).frame} data-reveal>
                  <img style={media(src).img} src={src} alt={`${work.client}: ${work.services.join(", ").toLowerCase()} by studio morpheus.`} loading="lazy" />
                </figure>
              ))}
            </div>
          )
        )}
      </section>

      {/* ---------- the story ---------- */}
      <section className="pj-story theme-paper" aria-labelledby="pj-story-label">
        {/* the title on the gutter, as every section opens; the text in a
            narrow reading column */}
        <h2 className="section-title pj-story-label" id="pj-story-label">
          The story
        </h2>
        <div className="pj-story-col">
          {work.story.map((part) => (
            <div className="pj-part" key={part.heading} data-reveal>
              <h3 className="pj-part-title">{part.heading}</h3>
              {part.text.map((t) => (
                <p key={t.slice(0, 24)}>{t}</p>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* ---------- next ---------- */}
      <section className="pj-next theme-paper" aria-labelledby="pj-next-label">
        <div className="pj-next-head">
          <h2 className="section-title" id="pj-next-label">
            Next project
          </h2>
          <TextLink href="/work" count={WORK.length} size="sm">
            All work
          </TextLink>
        </div>
        <Link className="pj-next-link" href={`/work/${next.slug}`}>
          <figure className="pj-media pj-next-media" style={media(next.cover).frame}>
            <img style={media(next.cover).img} src={next.cover} alt={`Next project: ${next.title}`} loading="lazy" />
          </figure>
          <span className="pj-next-caption">
            <span className="pj-next-text">
              <span className="pj-next-client">{next.client}</span>
              <span className="pj-next-title">{next.title}</span>
            </span>
            <ArrowIcon className="pj-next-arrow" strokeWidth={1.4} hidden />
          </span>
        </Link>
      </section>
    </article>
  );
}
