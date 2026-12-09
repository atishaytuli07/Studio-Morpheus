"use client";

import WorkCard from "@/components/ui/WorkCard/WorkCard";
import { LibraryBar, LibraryHead, LibraryList, useLibraryView } from "@/components/ui/Library/Library";
import { WORK, media } from "@/content/work";
import { WORK_HERO } from "@/content/pages";

/* The work library: a quiet, centred heading, then every project, two ways:
     · Grid (the default): each project as a large card, two to a row, on
       the page's gutter and middle line. The picture is the card.
     · List: each project as one big line, the client's name at display
       size (components/ui/Library).
   The work is simply there: no reveal on this page, so nothing that has
   already been seen is hidden and brought back.

   The heading is deliberately small next to the work: the portfolio is the
   hero of this page, as the brief asks. */
const ITEMS = WORK.map((w) => {
  const m = media(w.cover);
  return {
    key: w.slug,
    href: `/work/${w.slug}`,
    name: w.client,
    meta: `${w.services.join(", ")}${w.year ? ` · ${w.year}` : ""}`,
    src: w.cover,
    frame: m.frame,
    imgStyle: m.img,
  };
});

export default function WorkLibrary() {
  const [view, show] = useLibraryView();

  return (
    <div>
      <LibraryHead {...WORK_HERO} />

      <section className="lib-grid-wrap theme-paper" aria-label="All projects">
        <LibraryBar label="all projects" count={WORK.length} view={view} onView={show} groupLabel="Show the work as" />

        {view === "grid" ? (
          <ul className="lib-grid">
            {WORK.map((w, i) => (
              <li key={w.slug}>
                <WorkCard work={w} eager={i < 2} />
              </li>
            ))}
          </ul>
        ) : (
          <LibraryList items={ITEMS} />
        )}
      </section>
    </div>
  );
}
