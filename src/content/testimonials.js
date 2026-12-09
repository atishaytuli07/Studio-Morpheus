/* PLACEHOLDER COPY: swap for real, permissioned client quotes before
   launch. Cards alternate navy and paper in this order. */
export const TESTIMONIALS = [
  {
    quote:
      "Sakshi understood the brand before we could explain it ourselves. Every asset since has fallen into place.",
    name: "Placeholder Client",
    role: "Brand lead",
  },
  {
    quote:
      "They turned a scattered feed into a voice people actually follow. Engagement doubled inside a quarter.",
    name: "Placeholder Client",
    role: "Founder",
  },
  {
    quote:
      "From first concept to final cut the production was calm, fast and precise. The film still opens doors.",
    name: "Placeholder Client",
    role: "Marketing director",
  },
  {
    quote:
      "Strategy, design and delivery from one studio. No hand-offs, no excuses. Exactly what they promise.",
    name: "Placeholder Client",
    role: "Co-founder",
  },
  {
    quote:
      "They asked better questions than we did. The brand finally sounds like us, only clearer.",
    name: "Placeholder Client",
    role: "Managing partner",
  },
];

/* PLACEHOLDER DATA: invented for review. Replace with clients who have
   agreed to be named before launch.
   `logo`: the client's mark, one colour, in /public/clients/ (an SVG drawn
   in navy #002459 reads best). Until one is added, the strip shows the
   name's initial in a small disc beside the name. */
export const CLIENTS = [
  { name: "Northwind", logo: null },
  { name: "Halcyon & Co", logo: null },
  { name: "Atlas Foods", logo: null },
  { name: "Kiro Studio", logo: null },
  { name: "Verde Living", logo: null },
  { name: "Monsoon Records", logo: null },
  { name: "Plinth", logo: null },
  { name: "Aurum Hotels", logo: null },
];

/* PLACEHOLDER VIDEO: the studio's reel stands in for client video
   testimonials until real ones are filmed. Each needs the client's video,
   a still for the poster, their name and role, and their permission. */
export const VIDEO_TESTIMONIALS = [
  /* PROTOTYPE ONLY: two client-testimonial reels from Instagram, used to
     judge the layout. They are another company's customers, not
     morpheus clients: replace with the studio's own before launch. */
  { src: "/testimonials/testimonial-1.mp4", poster: "/testimonials/testimonial-1.jpg", name: "Placeholder Client", role: "Homeowner" },
  { src: "/testimonials/testimonial-2.mp4", poster: "/testimonials/testimonial-2.jpg", name: "Placeholder Client", role: "Homeowners" },
];

/* the run of cards: two written, then a video, and again */
export const TESTIMONIAL_RUN = (() => {
  const run = [];
  let v = 0;
  TESTIMONIALS.forEach((t, i) => {
    run.push({ kind: "quote", ...t });
    if (i % 2 === 1 && v < VIDEO_TESTIMONIALS.length) run.push({ kind: "video", ...VIDEO_TESTIMONIALS[v++] });
  });
  return run;
})();
