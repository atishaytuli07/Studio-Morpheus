"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { useLenis } from "lenis/react";

import TextLink from "@/components/ui/TextLink";
import { EMAIL, MAILTO, PHONE } from "@/content/site";
import { SERVICES } from "@/content/services";
import { NEXT_STEPS } from "@/content/pages";
import { briefMailto } from "@/lib/brief";
import "./ContactModal.css";

const STARTS = ["As soon as possible", "In the next one to three months", "Later"];

/* "Start a project", wherever it is clicked, opens here, over the page the
   visitor is on: the page dims, a navy sheet holds the brief, and a second,
   smaller sheet under it has the email and the phone.

   Any link to /contact is caught (the nav, the footer, the service cards
   with their ?service=…), so the /contact page still exists for search
   and for a link opened in a new tab; on that page itself nothing is
   caught. A native <dialog>: focus stays inside, Escape closes it, and
   the page behind is inert. */
export default function ContactModal() {
  const ref = useRef(null);
  const lenis = useLenis();
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [picked, setPicked] = useState([]);
  const [start, setStart] = useState("");
  const [name, setName] = useState("");
  const [brand, setBrand] = useState("");
  const [message, setMessage] = useState("");

  const show = useCallback(
    (service) => {
      const d = ref.current;
      if (!d || d.open) return;
      if (service && SERVICES.some((s) => s.name === service)) setPicked([service]);
      d.showModal();
      d.scrollTop = 0;
      lenis?.stop();
      document.documentElement.classList.add("cm-lock");
      // the next frame, so the closed state paints first and it animates
      requestAnimationFrame(() => setOpen(true));
    },
    [lenis]
  );

  const hide = useCallback(() => {
    const d = ref.current;
    if (!d || !d.open) return;
    setOpen(false);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.setTimeout(
      () => {
        d.close();
        document.documentElement.classList.remove("cm-lock");
        lenis?.start();
      },
      reduce ? 0 : 220
    );
  }, [lenis]);

  // catch every link to the contact page, except on the contact page itself
  useEffect(() => {
    if (path === "/contact") return;
    const onClick = (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = e.target.closest?.("a[href]");
      if (!a || a.target === "_blank" || a.closest("dialog")) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || url.pathname !== "/contact") return;
      // caught on the way down, before a Next <Link> can route to the page
      e.preventDefault();
      e.stopPropagation();
      show(url.searchParams.get("service"));
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [path, show]);

  // leaving the page (a link inside, the back button) never leaves it open
  useEffect(() => {
    const d = ref.current;
    if (d?.open) {
      d.close();
      document.documentElement.classList.remove("cm-lock");
      lenis?.start();
    }
  }, [path, lenis]);

  const toggle = (s) => setPicked((p) => (p.includes(s) ? p.filter((x) => x !== s) : [...p, s]));

  const send = (e) => {
    e.preventDefault();
    // a mailto: link opens the mail app; it is not a page navigation
    window.location.href = briefMailto({ picked, message, name, brand, start });
  };

  return (
    <dialog
      ref={ref}
      className={`cm${open ? " is-open" : ""}`}
      aria-labelledby="cm-title"
      data-lenis-prevent
      // Escape: the same way out as the close button
      onCancel={(e) => {
        e.preventDefault();
        hide();
      }}
      // a click on the dimmed page around the sheets closes it
      onClick={(e) => e.target === e.currentTarget && hide()}
    >
      <div className="cm-wrap" onClick={(e) => e.target === e.currentTarget && hide()}>
        {/* ---------- the brief ---------- */}
        <section className="cm-sheet">
          <header className="cm-top">
            <p className="label">Start a project</p>
            <button type="button" className="cm-close" onClick={hide}>
              Close
            </button>
          </header>

          <div className="cm-grid">
            <div className="cm-intro">
              <h2 className="cm-title" id="cm-title">
                Tell us about the dream.
              </h2>
              <p className="cm-note">{NEXT_STEPS[0].line}</p>
              <p className="cm-note">
                Or <a href={MAILTO}>email us</a> directly.
              </p>
            </div>

            <form className="cm-form" onSubmit={send}>
              <label className="cm-field">
                <span className="cm-q">Your name</span>
                <input
                  type="text"
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </label>

              <label className="cm-field">
                <span className="cm-q">Brand or company</span>
                <input
                  type="text"
                  autoComplete="organization"
                  value={brand}
                  onChange={(e) => setBrand(e.target.value)}
                />
              </label>

              <label className="cm-field">
                <span className="cm-q">What&apos;s the dream?</span>
                <textarea
                  rows={3}
                  placeholder="The brand, the idea, the timeline."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
              </label>

              <fieldset className="cm-set">
                <legend className="cm-q">What do you need?</legend>
                <div className="cm-options cm-options--grid">
                  {SERVICES.map((s) => (
                    <label className="cm-option" key={s.name}>
                      <input
                        type="checkbox"
                        checked={picked.includes(s.name)}
                        onChange={() => toggle(s.name)}
                      />
                      <span>{s.name}</span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <fieldset className="cm-set">
                <legend className="cm-q">When would you like to start?</legend>
                <div className="cm-options">
                  {STARTS.map((s) => (
                    <label className="cm-option cm-option--radio" key={s}>
                      <input
                        type="radio"
                        name="cm-start"
                        checked={start === s}
                        onChange={() => setStart(s)}
                      />
                      <span>{s}</span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <div className="cm-send">
                <button type="submit" className="cm-submit">
                  Send
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M2 12h19M14 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="1.6" />
                  </svg>
                </button>
                <p className="cm-hint">Opens your email app with the brief written in.</p>
              </div>
            </form>
          </div>
        </section>

        {/* ---------- or, directly ---------- */}
        <section className="cm-sheet cm-direct" aria-label="Reach us directly">
          <p className="label">Or reach us directly</p>
          <div className="cm-direct-links">
            <TextLink href={MAILTO}>{EMAIL}</TextLink>
            <TextLink href={PHONE.href}>{PHONE.label}</TextLink>
          </div>
        </section>
      </div>
    </dialog>
  );
}
