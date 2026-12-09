"use client";

import { useEffect, useRef, useState } from "react";

import { mountReveal } from "@/lib/reveal";
import { ArrowSwap } from "@/components/ui/Icons";
import { EMAIL, MAILTO, PHONE, SOCIALS } from "@/content/site";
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
import { useQueryParam } from "@/lib/useQueryParam";
import { SERVICES } from "@/content/services";
import { NEXT_STEPS } from "@/content/pages";
import "./Contact.css";

/* The contact page's body, on bone: how to reach the studio on the left,
   a short brief on the right, and what happens after, underneath.

   The brief is sent from the site (/api/brief). If that fails, the same
   brief can still go from the visitor's own mail app. */
export default function Contact() {
  const ref = useRef(null);
  // a service card (home) links here as /contact?service=Branding: that
  // discipline starts out chosen, until the visitor picks for themselves
  const asked = useQueryParam("service");
  const [touched, setTouched] = useState(null);
  const picked = touched ?? (asked && SERVICES.some((s) => s.name === asked) ? [asked] : []);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [start, setStart] = useState("");
  const [email, setEmail] = useState("");
  const [trap, setTrap] = useState("");
  const { status, send: post } = useBriefSender();
  const brief = { picked, message, name, email, start };

  useEffect(() => mountReveal(ref.current), []);

  const toggle = (s) => setTouched(picked.includes(s) ? picked.filter((x) => x !== s) : [...picked, s]);

  const send = (e) => {
    e.preventDefault();
    if (status !== "sending") post(brief, trap);
  };

  return (
    <section className="ct theme-paper" ref={ref} aria-label="Get in touch">
      <div className="ct-grid">
        {/* ---------- reach us ---------- */}
        <div className="ct-reach">
          <p className="label">write to us</p>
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
        {status === "sent" ? (
          <div className="ct-brief ct-done" role="status">
            <p className="label">brief sent</p>
            <p className="ct-done-title">{BRIEF_SENT}</p>
            <p className="ct-done-line">{briefSentLine(email)}</p>
          </div>
        ) : (
        <form className="ct-brief" onSubmit={send} data-reveal>
          <p className="label">start a brief</p>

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
              required
              maxLength={BRIEF_LIMITS.message}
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
              maxLength={BRIEF_LIMITS.name}
              placeholder="So we know who we're talking to"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </label>

          <label className="ct-field">
            <span className="ct-q">Your email</span>
            <input
              className="ct-input"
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
            className="ct-trap"
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            value={trap}
            onChange={(e) => setTrap(e.target.value)}
          />

          {/* one choice, drawn as the chips above. Toggle buttons, not a
              radio group: picking the chosen one again clears it, which a
              radio cannot do, and each chip is a plain Tab stop */}
          <fieldset className="ct-field">
            <legend className="ct-q">When would you like to start?</legend>
            <div className="ct-chips">
              {BRIEF_STARTS.map((s) => (
                <button
                  type="button"
                  key={s}
                  className="ct-chip"
                  aria-pressed={start === s}
                  onClick={() => setStart((c) => (c === s ? "" : s))}
                >
                  {s}
                </button>
              ))}
            </div>
          </fieldset>

          <div className="ct-send">
            <button type="submit" className="button button--dark" disabled={status === "sending"}>
              {status === "sending" ? "Sending…" : "Send the brief"}
              <ArrowSwap />
            </button>
            {status === "error" ? (
              <p className="ct-note ct-note--error" role="alert">
                {BRIEF_FAILED} Try again, or <a href={briefMailto(brief)}>send it from your email app</a>.
              </p>
            ) : (
              <p className="ct-note">{BRIEF_SEND_NOTE}</p>
            )}
          </div>
        </form>
        )}
      </div>

      {/* ---------- what happens next ---------- */}
      <div className="ct-next">
        <p className="label">what happens next</p>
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
