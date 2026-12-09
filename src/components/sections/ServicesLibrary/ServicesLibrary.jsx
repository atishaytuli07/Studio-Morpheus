"use client";

import Link from "next/link";

import { LibraryBar, LibraryHead, LibraryList, useLibraryView } from "@/components/ui/Library/Library";
import { SERVICES } from "@/content/services";
import { SERVICES_HERO } from "@/content/pages";
import "@/components/ui/WorkCard/WorkCard.css";
import "./ServicesLibrary.css";

/* The services library: the same page as /work (components/ui/Library),
   for the nine disciplines. Grid: a card each, three to a row, the
   picture, the discipline and its line. List: each discipline as one big
   line, its picture following the pointer.
   Every service opens the contact sheet with that service already picked
   (/contact?service=…, caught by components/layout/ContactModal). */
const href = (s) => `/contact?service=${encodeURIComponent(s.name)}`;
const photo = (i) => `/services/photo/service-${i + 1}.jpg`;
const n = (i) => String(i + 1).padStart(2, "0");

const ITEMS = SERVICES.map((s, i) => ({
  key: s.name,
  href: href(s),
  name: s.name,
  meta: s.line,
  src: photo(i),
  ariaLabel: `${s.name}: start a project`,
}));

export default function ServicesLibrary() {
  const [view, show] = useLibraryView();

  return (
    <div>
      <LibraryHead {...SERVICES_HERO} />

      <section className="lib-grid-wrap theme-paper" aria-label="All services">
        <LibraryBar label="all services" count={SERVICES.length} view={view} onView={show} groupLabel="Show the services as" />

        {view === "grid" ? (
          <ul className="lib-grid lib-grid--3">
            {SERVICES.map((s, i) => (
              <li key={s.name}>
                <Link className="wk-card sv-card" href={href(s)} aria-label={`${s.name}: start a project`}>
                  <figure className="wk-media sv-media">
                    <img
                      src={photo(i)}
                      alt={`${s.name} by studio morpheus.`}
                      loading={i < 3 ? "eager" : "lazy"}
                      fetchPriority={i < 3 ? "high" : undefined}
                    />
                  </figure>
                  <p className="wk-client">{n(i)}</p>
                  <h2 className="wk-name">{s.name}</h2>
                  <p className="sv-line">{s.line}</p>
                </Link>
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
