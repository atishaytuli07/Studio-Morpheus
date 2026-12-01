"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { mountReveal } from "@/lib/reveal";
import Button from "@/components/ui/Button";
import { ArrowIcon } from "@/components/ui/Icons";
import { media } from "@/content/work";
import "./Project.css";

/* One project, opened from the library like a sheet laid over it:

     · the bar     — the project's name on the left, a close square on the
                     right (back to all work; Escape does the same). It stays
                     at the top the whole way down.
     · the hero    — the cover, the full screen, framed;
     · the opening — the project in one large paragraph, then its facts;
     · the gallery — pictures in sequence, a full row or a pair;
     · the story   — the write-up, in a narrow column;
     · next        — the following project, one click on. */
export default function Project({ work, next }) {
  const ref = useRef(null);
  const router = useRouter();

  useEffect(() => mountReveal(ref.current), []);

  // Escape closes the sheet, as the close square does
  useEffect(() => {
    const onKey = (e) => {
      if (e.key !== "Escape" || e.defaultPrevented || document.fullscreenElement) return;
      if (e.target.closest?.("input, textarea, select, video, [contenteditable]")) return;
      router.push("/work");
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [router]);

  const facts = [
    ["Client", work.client],
    ["Services", work.services.join(", ")],
    work.year && ["Year", work.year],
  ].filter(Boolean);

  return (
    <article className="pj" ref={ref} aria-labelledby="pj-title">
      {/* ---------- the bar ---------- */}
      <div className="pj-bar">
        <p className="pj-pill">{work.client}</p>
        <Link className="pj-close" href="/work" aria-label="Close, back to all work">
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path d="M3.5 3.5l9 9M12.5 3.5l-9 9" fill="none" stroke="currentColor" strokeWidth="1.6" />
          </svg>
        </Link>
      </div>

      {/* ---------- the hero ---------- */}
      <figure className="pj-hero pj-media" style={media(work.cover).frame}>
        <img style={media(work.cover).img} src={work.cover} alt={`${work.title}: ${work.client} by studio morpheus.`} fetchPriority="high" />
      </figure>

      {/* ---------- the opening ---------- */}
      <section className="pj-open theme-paper">
        <h1 className="label pj-kicker" id="pj-title">
          {work.client} · {work.title}
        </h1>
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
        <div className="pj-story-col">
          <h2 className="label pj-story-label" id="pj-story-label">
            [ the story ]
          </h2>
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
          <h2 className="label" id="pj-next-label">
            [ next project ]
          </h2>
          <Button href="/work" variant="dark" className="pj-all">
            All work
          </Button>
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
