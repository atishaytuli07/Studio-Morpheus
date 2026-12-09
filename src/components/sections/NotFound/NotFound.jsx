import Link from "next/link";
import { BrandMark } from "@/components/ui/Icons";
import Button from "@/components/ui/Button";
import "./NotFound.css";

/* the close's dream, already blurred and darkened in the file */
const DREAM_SOFT = "/services/dream-close-soft.webp";

/* Links back into the home page's sections: here there is no section to
   scroll to, so they go home first. */
const LINKS = [
  { label: "Work", href: "/work" },
  { label: "Studio", href: "/studio" },
  { label: "Contact", href: "/contact" },
];

const LINES = [
  ["This", "page", "is"],
  ["still", "a", "dream."],
];

/* The 404: one screen in the close's language. The line comes into focus
   word by word as the page opens (the close does it on scroll, here it
   plays once), over the same dream, with the last full stop in the accent
   blue. Then the way back: the site's button and three quick links.

   Plain links, not client-side routing: home is entered fresh, so the
   loader and the hero play as they do for anyone arriving. */
export default function NotFound() {
  let i = 0;
  return (
    <main className="nf">
      <div className="nf-dream" aria-hidden="true">
        <img src={DREAM_SOFT} alt="" loading="lazy" />
      </div>

      <header className="nf-bar">
        {/* a full load on purpose, so home opens with its loader (above) */}
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
        <a className="nf-brand" href="/" aria-label="studio morpheus. Home">
          <BrandMark className="nf-mark" />
          morpheus
        </a>
        <p className="label nf-code">error 404</p>
      </header>

      <section className="nf-body" aria-labelledby="nf-title">
        <p className="label nf-label">page not found</p>
        <h1 className="nf-line" id="nf-title" aria-label={LINES.map((l) => l.join(" ")).join(" ")}>
          {LINES.map((line, l) => (
            <span className="nf-row" key={l}>
              {line.map((word) => {
                const last = word.endsWith(".");
                const text = last ? (
                  <>
                    {word.slice(0, -1)}
                    <span className="nf-dot">.</span>
                  </>
                ) : (
                  word
                );
                return (
                  <span className="nf-word" key={word} style={{ "--i": i++ }}>
                    <span className="nf-word-sharp">{text}</span>
                    <span
                      className={last ? "nf-word-soft has-dot" : "nf-word-soft"}
                      data-w={last ? word.slice(0, -1) : word}
                      aria-hidden="true"
                    />
                  </span>
                );
              })}
            </span>
          ))}
        </h1>

        <div className="nf-foot">
          <p className="nf-text">
            It may have moved, or we haven&apos;t made it real yet. Everything else is one step back.
          </p>
          <nav className="nf-links" aria-label="Pages">
            {LINKS.map((l) => (
              <Link key={l.href} href={l.href}>
                {l.label}
              </Link>
            ))}
          </nav>
          <Button href="/" className="nf-cta">
            Back to the studio
          </Button>
        </div>
      </section>
    </main>
  );
}
