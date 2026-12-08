import { MAILTO } from "@/content/site";

/* A brief, written as an email: the subject names what is needed, the body
   carries the visitor's words. Opening it hands the message to their own
   mail app, addressed to the studio. Nothing is sent or stored by the site. */
export function briefMailto({ picked = [], message = "", name = "", brand = "", start = "" }) {
  const subject = picked.length ? `New project: ${picked.join(", ")}` : "New project";
  const body = [
    "Hi Sakshi,",
    "",
    message.trim() || "I'd love to talk about a project.",
    "",
    picked.length ? `What we need: ${picked.join(", ")}` : null,
    start ? `When: ${start}` : null,
    brand.trim() ? `Brand: ${brand.trim()}` : null,
    name.trim() ? `From: ${name.trim()}` : null,
  ]
    .filter((l) => l !== null)
    .join("\n");
  return `${MAILTO}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
