import { MAILTO } from "@/content/site";

/* One brief everywhere: the contact page and the "Start a project" sheet
   ask the same five things, in this order: what is needed, the dream, a
   name, an email to answer, and when. */
export const BRIEF_STARTS = ["As soon as possible", "In the next one to three months", "Later"];

/* under the send button, on both forms */
export const BRIEF_SEND_NOTE = "We only use your email to write back to you.";

/* after it is sent, and if it is not */
export const BRIEF_SENT = "Thank you. Your brief is with Sakshi.";
export const briefSentLine = (email) => `She will write back to ${email}.`;
export const BRIEF_FAILED = "That didn't go through.";

export const BRIEF_LIMITS = { name: 120, email: 254, message: 5000 };

/* the brief as plain lines: the same words in the email the site sends and
   in the mail-app fallback */
export function briefSubject({ picked = [], name = "" }) {
  const what = picked.length ? `New project: ${picked.join(", ")}` : "New project";
  return name.trim() ? `${what} (${name.trim()})` : what;
}

export function briefBody({ picked = [], message = "", name = "", email = "", start = "" }) {
  return [
    message.trim() || "I'd love to talk about a project.",
    "",
    picked.length ? `What we need: ${picked.join(", ")}` : null,
    start ? `When: ${start}` : null,
    name.trim() ? `From: ${name.trim()}` : null,
    email.trim() ? `Email: ${email.trim()}` : null,
  ]
    .filter((l) => l !== null)
    .join("\n");
}

/* if the site cannot send it, the same brief opens in their own mail app */
export function briefMailto(brief) {
  const body = `Hi Sakshi,\n\n${briefBody(brief)}`;
  return `${MAILTO}?subject=${encodeURIComponent(briefSubject(brief))}&body=${encodeURIComponent(body)}`;
}
