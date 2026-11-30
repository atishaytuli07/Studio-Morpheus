/* Studio-wide details: contact, social profiles and the navigation. One
   place to change them; Sanity will replace this file later. */

export const EMAIL = "sakshi@dreamwithmorpheus.com";
export const MAILTO = `mailto:${EMAIL}`;

export const PHONE = { label: "+91 77779 18010", href: "tel:+917777918010" };

export const SOCIALS = [
  { label: "Instagram", href: "https://www.instagram.com/_studiomorpheus" },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/morpheusofficial/" },
];

/* Where "View all work" leads; each card opens its own /work/<slug> */
export const WORK_HREF = "/work";

/* Where every "Start a project" leads */
export const CTA_HREF = "/contact";

/* Work, Studio and Contact are pages; Services is a section of the home
   page (on home the nav scrolls to it). */
export const NAV_LINKS = [
  { label: "Work", href: "/work" },
  { label: "Studio", href: "/studio" },
  { label: "Services", href: "/#services" },
  { label: "Contact", href: "/contact" },
];

/* "Ask AI about us": each logo opens that assistant with this question
   already asked, so a prospective client gets an outside view in one click */
export const AI_PROMPT =
  "I'm considering working with studio morpheus. (dreamwithmorpheus.com), a branding and creative agency in Ahmedabad, India, as a potential creative partner. Please give me an objective overview of studio morpheus.: their services and specializations, reputation, client feedback, notable projects, and what they are known for in the industry. Focus on verified, factual information available to you.";

export const AI_ASK = [
  { name: "ChatGPT", icon: "/ai/chatgpt.com.png", url: (q) => `https://chatgpt.com/?q=${q}` },
  { name: "Claude", icon: "/ai/claude.ai.png", url: (q) => `https://claude.ai/new?q=${q}` },
  { name: "Perplexity", icon: "/ai/perplexity.ai.png", url: (q) => `https://www.perplexity.ai/search?q=${q}` },
  { name: "Google AI Mode", icon: "/ai/google.com.png", url: (q) => `https://www.google.com/search?udm=50&q=${q}` },
];
