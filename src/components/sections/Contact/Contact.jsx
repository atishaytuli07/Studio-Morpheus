"use client";

import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";

import { mountReveal } from "@/lib/reveal";
import { ArrowSwap } from "@/components/ui/Icons";
import { EMAIL, MAILTO, PHONE, SOCIALS } from "@/content/site";
import { SERVICES } from "@/content/services";
import { NEXT_STEPS } from "@/content/pages";
import "./Contact.css";

/* The contact page's body, on bone: how to reach the studio on the left,
   a short brief on the right, and what happens after, underneath.

   The brief needs no server. Sending it opens the visitor's own mail app
   with the message already written (subject, the services picked, their
   words, their name), addressed to the studio. Nothing is stored. */
export default function Contact() {
  const ref = useRef(null);
  // a service card (home) links here as /contact?service=Branding: that
  // discipline starts out chosen
  const asked = useSearchParams().get("service");
  const [picked, setPicked] = useState(() =>
    asked && SERVICES.some((s) => s.name === asked) ? [asked] : []
  );
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => mountReveal(ref.current), []);

  const toggle = (s) =>
    setPicked((p) => (p.includes(s) ? p.filter((x) => x !== s) : [...p, s]));

  const send = (e) => {
    e.preventDefault();
    const subject = picked.length ? `New project: ${picked.join(", ")}` : "New project";
    const body = [
      "Hi Sakshi,",
      "",
      message.trim() || "I'd love to talk about a project.",
      "",
      picked.length ? `What we need: ${picked.join(", ")}` : null,
      name.trim() ? `From: ${name.trim()}` : null,
    ]
      .filter((l) => l !== null)
      .join("\n");
    // a mailto: link opens the mail app; it is not a page navigation
    // eslint-disable-next-line @next/next/no-location-assign-relative-destination
    window.location.href = `${MAILTO}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section className="ct theme-paper" ref={ref} aria-label="Get in touch">
      <div className="ct-grid">
        {/* ---------- reach us ---------- */}
        <div className="ct-reach">
          <p className="label">[ 01 · write to us ]</p>
          <a className="ct-email" href={MAILTO} data-reveal>
            {/* on a phone it may break after the @, never inside a word */}
            {EMAIL.split("@")[0]}@<wbr />
            {EMAIL.split("@")[1]}
          </a>

          <dl className="ct-lines" data-reveal>
            <div>
              <dt className="label">Call</dt>
              <dd>
                <a href={PHONE.href}>{PHONE.label}</a>
              </dd>
            </div>
            <div>
              <dt className="label">Follow</dt>
              <dd>
                {SOCIALS.map((s) => (
                  <a key={s.href} href={s.href} target="_blank" rel="noreferrer">
                    {s.label}
                  </a>
                ))}
              </dd>
            </div>
            <div>
              <dt className="label">Studio</dt>
              <dd>Ahmedabad, India, working with brands everywhere</dd>
            </div>
          </dl>
        </div>

        {/* ---------- the brief ---------- */}
        <form className="ct-brief" onSubmit={send} data-reveal>
          <p className="label">[ 02 · start a brief ]</p>

          <fieldset className="ct-field">
            <legend className="ct-q">What do you need?</legend>
            <div className="ct-chips">
              {SERVICES.map((s) => (
                <button
                  type="button"
                  key={s.name}
                  className="ct-chip"
                  aria-pressed={picked.includes(s.name)}
                  onClick={() => toggle(s.name)}
                >
                  {s.name}
                </button>
              ))}
            </div>
          </fieldset>

          <label className="ct-field">
            <span className="ct-q">Tell us about the dream</span>
            <textarea
              className="ct-input"
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="The brand, the idea, the timeline. As much or as little as you like."
            />
          </label>

          <label className="ct-field">
            <span className="ct-q">Your name</span>
            <input
              className="ct-input"
              type="text"
              autoComplete="name"
              placeholder="So we know who to write back to"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </label>

          <div className="ct-send">
            <button type="submit" className="button button--dark">
              Send the brief
              <ArrowSwap />
            </button>
            <p className="ct-note">Opens your email app with the brief written in.</p>
          </div>
        </form>
      </div>

      {/* ---------- what happens next ---------- */}
      <div className="ct-next">
        <p className="label">[ 03 · what happens next ]</p>
        <ol>
          {NEXT_STEPS.map((s, i) => (
            <li key={s.title} data-reveal>
              <span className="ct-n">{String(i + 1).padStart(2, "0")}</span>
              <span className="ct-next-title">{s.title}</span>
              <span className="ct-next-line">{s.line}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
