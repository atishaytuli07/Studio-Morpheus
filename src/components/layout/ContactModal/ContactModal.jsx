"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { useLenis } from "lenis/react";

import TextLink from "@/components/ui/TextLink";
import { EMAIL, MAILTO, PHONE } from "@/content/site";
import { SERVICES } from "@/content/services";
import { NEXT_STEPS } from "@/content/pages";
import {
  BRIEF_FAILED,
  BRIEF_LIMITS,
  BRIEF_SEND_NOTE,
  BRIEF_SENT,
  BRIEF_STARTS,
  briefMailto,
  briefSentLine,
} from "@/lib/brief";
import { useBriefSender } from "@/lib/useBriefSender";
import "./ContactModal.css";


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
  const [message, setMessage] = useState("");
  const [email, setEmail] = useState("");
  const [trap, setTrap] = useState("");
  const { status, send: post, reset } = useBriefSender();
  const brief = { picked, message, name, email, start };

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
        // a sent brief is done: the next open starts with an empty one
        if (status === "sent") {
          setPicked([]);
          setStart("");
          setName("");
          setMessage("");
          setEmail("");
          reset();
        }
      },
      reduce ? 0 : 340
    );
  }, [lenis, status, reset]);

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
    if (status !== "sending") post(brief, trap);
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

            {status === "sent" ? (
              <div className="cm-form cm-done" role="status">
                <p className="cm-done-title">{BRIEF_SENT}</p>
                <p className="cm-done-line">{briefSentLine(email)}</p>
              </div>
            ) : (
            <form className="cm-form" onSubmit={send}>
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

              <label className="cm-field">
                <span className="cm-q">Tell us about the dream</span>
                <textarea
                  rows={3}
                  required
                  maxLength={BRIEF_LIMITS.message}
                  placeholder="The brand, the idea, the timeline."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
              </label>

              <label className="cm-field">
                <span className="cm-q">Your name</span>
                <input
                  type="text"
                  autoComplete="name"
                  maxLength={BRIEF_LIMITS.name}
                  placeholder="So we know who we're talking to"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </label>

              <label className="cm-field">
                <span className="cm-q">Your email</span>
                <input
                  type="email"
                  required
                  autoComplete="email"
                  maxLength={BRIEF_LIMITS.email}
                  placeholder="Where we write back"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </label>

              {/* only bots fill this in; hidden from people and screen readers */}
              <input
                className="cm-trap"
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                value={trap}
                onChange={(e) => setTrap(e.target.value)}
              />

              <fieldset className="cm-set">
                <legend className="cm-q">When would you like to start?</legend>
                <div className="cm-options">
                  {BRIEF_STARTS.map((s) => (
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
                <button type="submit" className="cm-submit" disabled={status === "sending"}>
                  {status === "sending" ? "Sending…" : "Send"}
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M2 12h19M14 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="1.6" />
                  </svg>
                </button>
                {status === "error" ? (
                  <p className="cm-hint cm-hint--error" role="alert">
                    {BRIEF_FAILED} Try again, or <a href={briefMailto(brief)}>send it from your email app</a>.
                  </p>
                ) : (
                  <p className="cm-hint">{BRIEF_SEND_NOTE}</p>
                )}
              </div>
            </form>
            )}
          </div>
        </section>

        {/* ---------- or, directly ---------- */}
        <section className="cm-sheet cm-direct" aria-label="Reach us directly">
          <p className="label">Or reach us directly</p>
          <div className="cm-direct-links">
            <TextLink href={MAILTO} size="sm">{EMAIL}</TextLink>
            <TextLink href={PHONE.href} size="sm">{PHONE.label}</TextLink>
          </div>
        </section>
      </div>
    </dialog>
  );
}
