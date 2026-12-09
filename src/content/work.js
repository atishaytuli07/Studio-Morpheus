/* Every project, in the order the Work page shows them. Home's selected
   work, the Work library and each project page all read this list; Sanity
   replaces it later.

   PLACEHOLDER, NOT FOR LAUNCH. The images in /work/placeholder are another
   agency's published client work (Landor: Kellogg's, Imperia, Orchestre de
   Chambre de Paris, West Loop, MYOM and others), used only to judge layout
   and colour. Every project below is marked `placeholder: true`, which keeps
   its page out of search (noindex), the sitemap and the structured data.
   Before launch: the studio's own images, names and write-ups replace all of
   it, and the flag comes off.

   Fields
     slug      the URL: /work/<slug>
     client    the small blue line over the headline (the client's name)
     title     the project's headline
     cover     the library card, the hero, home's card
     services  shown in the facts row
     year, live (optional) shown only when present
     intro     the large opening paragraph
     gallery   blocks in order: { full: src } or { pair: [src, src] }
     story     [{ heading, text: [paragraphs] }]
     preview   { src, start }: the muted clip that plays on the card's hover
     placeholder  true while the content is a stand-in                     */

/* the studio's real work, from its own Instagram posts. Only each post's
   cover (640px, square) can be taken from Instagram; the full-size files
   and the rest of each carousel should come from the studio. */
const R = "/work/real";
const REAL = {
  // the studio's own Instagram posts (square, 640px)
  pooch: `${R}/suit-up-pooch.jpg`,
  clayfolk: `${R}/clayfolk.jpg`,
  petfed: `${R}/petfed.jpg`,
  traya: `${R}/traya.jpg`,
  // full-size landscape posters for the cards and heroes
  poochCover: `${R}/pooch-cover.jpg`,
  poochDog: `${R}/pooch-dog.jpg`,
  clayfolkCover: `${R}/clayfolk-cover.jpg`,
  clayfolkHands: `${R}/clayfolk-hands.jpg`,
  petfedCover: `${R}/petfed-cover.jpg`,
  petfedStall: `${R}/petfed-stall.jpg`,
  trayaCover: `${R}/traya-cover.jpg`,
};

const P = "/work/placeholder";
const IMG = {
  script: `${P}/script.jpg`,
  myom: `${P}/myom.jpg`,
  imperia: `${P}/imperia.jpg`,
  orchestre: `${P}/orchestre.jpg`,
  bottle: `${P}/bottle.jpg`,
  brushes: `${P}/brushes.jpg`,
  westloop: `${P}/westloop.jpg`,
  dancers: `${P}/dancers.jpg`,
};

/* How each picture sits in a frame of another shape (a 3:2 card, the
   full-screen hero). Most are portrait, the frames landscape:
     · a flat-colour poster is shown whole ("contain") on its own edge
       colour, sampled from the file, so frame and poster read as one;
     · a photograph is cropped ("cover") round its focal point.
   Pictures not listed simply cover, centred. */
export const MEDIA = {
  // square posts in landscape frames: shown whole, the sides in their own edge colours
  [REAL.pooch]: { fit: "contain", bg: "linear-gradient(90deg, #e86420, #e25e1c)" },
  [REAL.clayfolk]: { fit: "contain", bg: "linear-gradient(90deg, #654a39, #3a2112)" },
  [REAL.petfed]: { fit: "contain", bg: "linear-gradient(90deg, #f3dbb0, #ead2a9)" },
  [REAL.traya]: { fit: "contain", bg: "linear-gradient(90deg, #ede5dd, #d9d0c7)" },
  [IMG.imperia]: { fit: "contain", bg: "#f9ebbe" },
  [IMG.orchestre]: { fit: "contain", bg: "linear-gradient(180deg, #000 0%, #000 25%, #030409 50%, #0b0e21 75%, #0f1837 100%)" },
  [IMG.myom]: { fit: "contain", bg: "#0282ff" },
  [IMG.script]: { pos: "50% 50%", bg: "#df001b" },
  [IMG.bottle]: { pos: "50% 78%", bg: "#c94f0c" },
  [IMG.brushes]: { pos: "50% 72%", bg: "#bb9d9f" },
  [IMG.westloop]: { pos: "50% 45%", bg: "#728384" },
  [IMG.dancers]: { pos: "50% 50%", bg: "#f5efd2" },
};

/* the pre-blurred copy of a picture, for the card's hover (made ahead of
   time in /blur beside it: an animated blur filter is too heavy) */
export const blurOf = (src) => src.replace(/\/([^/]+)$/, "/blur/$1");

/* The hover preview: a short muted clip per project. PLACEHOLDER: there are
   no project films yet, so every card previews the studio reel, each from a
   different moment. Replace `preview` per project with its own clip.
   Its own small copy (640px, silent, a keyframe every second so any
   moment starts quickly): under a third of the showreel's weight. */
const REEL = "/reel/reel-preview.mp4";
const reelAt = (t) => ({ src: REEL, start: t });

/* the frame's background and the picture's fit, for any src */
export const media = (src) => {
  const m = MEDIA[src] || {};
  return {
    frame: m.bg ? { background: m.bg } : undefined,
    img: { objectFit: m.fit || "cover", objectPosition: m.pos || "50% 50%" },
  };
};

const story = (brief, idea) => [
  { heading: "The brief", text: [brief] },
  { heading: "The idea", text: idea },
];

/* In library order: neighbours contrast (red beside blue, cream beside
   night, orange beside rose, a photograph beside a drawing). */
export const WORK = [
  /* ---- real projects (Instagram, _studiomorpheus) ---- */
  {
    slug: "suit-up-pooch",
    client: "Suit Up Pooch",
    title: "A launch campaign, playful and bold",
    cover: REAL.poochCover,
    services: ["Campaign", "Branding"],
    year: 2026,
    intro:
      "A launch campaign for Suit Up Pooch, a pet brand that makes tails wag and hearts smile. Playful, bold, and a lot of fun to build.",
    gallery: [{ full: REAL.poochDog }, { pair: [REAL.pooch, REAL.petfed] }],
    story: [{ heading: "The launch", text: ["Campaign branding for the brand's launch: warm orange, a hand-drawn mark and type with a wink, made to feel as friendly as the dogs it dresses."] }],
    preview: reelAt(2),
    live: "https://www.instagram.com/p/DdBAyy0F1qV/",
  },
  {
    slug: "clayfolk",
    client: "ClayFolk",
    title: "A brand, shaped by hand",
    cover: REAL.clayfolkCover,
    services: ["Branding", "Identity"],
    year: 2026,
    intro: "We got our hands a little dirty with this one. Meet ClayFolk: a brand for handmade clay, with a name and a look as tactile as the craft.",
    gallery: [{ full: REAL.clayfolkHands }, { pair: [REAL.clayfolk, REAL.clayfolkCover] }],
    story: [{ heading: "The idea", text: ["Rounded, soft-edged letters and earthy colour, so the identity feels made by hand, like everything ClayFolk makes."] }],
    preview: reelAt(8),
    live: "https://www.instagram.com/p/DdOwpe-l_1b/",
  },
  {
    slug: "suit-up-pooch-petfed",
    client: "Suit Up Pooch × PetFed",
    title: "Event branding for PetFed Bengaluru 2026",
    cover: REAL.petfedCover,
    services: ["Event Branding"],
    year: 2026,
    intro: "Suit Up Pooch at PetFed Bengaluru 2026: event branding that carried the brand from launch to the show floor.",
    gallery: [{ full: REAL.petfedStall }, { pair: [REAL.petfed, REAL.pooch] }],
    story: [{ heading: "The event", text: ["The launch identity, opened up for a city-scale pet festival: the skyline, bunting and the brand's warm palette, ready for banners, stalls and screens."] }],
    preview: reelAt(14),
    live: "https://www.instagram.com/p/DefB7kqF5qS/",
  },
  {
    slug: "traya-international",
    client: "Traya International",
    title: "Logo, identity and stationery",
    cover: REAL.trayaCover,
    services: ["Logo", "Brand Identity", "Stationery"],
    year: 2026,
    intro:
      "Logo and brand identity for Traya International, an export house, extended across a clean stationery system of visiting cards, letterheads and envelopes.",
    gallery: [{ pair: [REAL.traya, REAL.trayaCover] }],
    story: [{ heading: "The identity", text: ["A sharp, upright mark built on a triangle, set in a calm palette, so the company reads as established and trustworthy on every card and letter it sends."] }],
    preview: reelAt(20),
    live: "https://www.instagram.com/p/DehfuKel8mu/",
  },

  /* ---- placeholders (layout only, see the note at the top) ---- */
  {
    slug: "branding",
    client: "Branding",
    title: "An identity, from mark to merchandise",
    cover: IMG.script,
    services: ["Identity", "Packaging"],
    intro:
      "A brand is the promise people meet before they meet you. We shaped the mark, the colours and the voice together, then carried them onto everything the team hands over.",
    gallery: [{ pair: [IMG.imperia, IMG.myom] }, { full: IMG.dancers }],
    story: story("A new name needed to feel established on day one, and recognisable across a room.", [
      "One bold mark, one confident colour, and a system loose enough to live on fabric, print and screen without losing itself.",
    ]),
    preview: reelAt(1),
    placeholder: true,
  },
  {
    slug: "social-media",
    client: "Social Media",
    title: "A feed people stop for",
    cover: IMG.myom,
    services: ["Content", "Illustration"],
    intro:
      "Scrolling is fast; good content is faster. We built a feed with its own characters and rhythm, so people know the brand before they read its name.",
    gallery: [{ pair: [IMG.script, IMG.brushes] }, { full: IMG.westloop }],
    story: story("The brand posted often but nobody stopped. It needed a voice, not more volume.", [
      "Bold type, one loud colour and a steady rhythm of formats, so every post is recognisable at a glance.",
    ]),
    preview: reelAt(5),
    placeholder: true,
  },
  {
    slug: "brand-guidelines",
    client: "Design",
    title: "Brand guidelines, set in print",
    cover: IMG.imperia,
    services: ["Brand Guidelines", "Print"],
    intro:
      "Good guidelines make a brand easy to get right. We turned a growing set of rules into one printed book the whole team could pick up, read and use.",
    gallery: [{ full: IMG.dancers }, { pair: [IMG.orchestre, IMG.bottle] }],
    story: story("The brand was being used by more people every month, and every month it looked a little less like itself.", [
      "Fewer rules, shown rather than described: every page an example, every example a decision someone no longer has to make.",
    ]),
    preview: reelAt(9),
    placeholder: true,
  },
  {
    slug: "special-projects",
    client: "Special Projects",
    title: "A sound, given a shape",
    cover: IMG.orchestre,
    services: ["Identity", "Motion"],
    intro:
      "Some briefs don't fit a box. We gave a sound a visual form: lines like a stave, light like a note held in the air, made to move as well as it sits still.",
    gallery: [{ pair: [IMG.myom, IMG.imperia] }, { full: IMG.script }],
    story: story("An identity had to feel like music before anyone heard a note.", [
      "Five lines and two points of light: simple enough for a ticket, rich enough to animate on a screen.",
    ]),
    preview: reelAt(13),
    placeholder: true,
  },
  {
    slug: "media-production",
    client: "Media Production",
    title: "Photo and film, made in-house",
    cover: IMG.bottle,
    services: ["Photo", "Film"],
    intro:
      "From the first frame to the final cut, under one roof. We planned, shot and edited the campaign so every picture and every second of film told the same story.",
    gallery: [{ pair: [IMG.brushes, IMG.westloop] }, { full: IMG.dancers }],
    story: story("A launch needed pictures and film that felt as considered as the product itself.", [
      "One crew, one look: the same light and the same eye across the stills and the film, so the campaign holds together.",
    ]),
    preview: reelAt(17),
    placeholder: true,
  },
  {
    slug: "product-design",
    client: "Design",
    title: "Objects, designed to be held",
    cover: IMG.brushes,
    services: ["Product", "Colour"],
    intro:
      "Everyday objects can still feel special. We shaped a family of products in soft forms and quiet colours, each one different, all of them clearly related.",
    gallery: [{ pair: [IMG.bottle, IMG.script] }, { full: IMG.westloop }],
    story: story("A range needed to stand out on a shelf full of sameness.", [
      "One silhouette, five colours, a texture you notice with your thumb: a family, not a line-up.",
    ]),
    preview: reelAt(21),
    placeholder: true,
  },
  {
    slug: "marketing",
    client: "Marketing",
    title: "A neighbourhood, turned into a campaign",
    cover: IMG.westloop,
    services: ["Campaign", "Environmental"],
    intro:
      "A place is a brand too. We wrapped a neighbourhood in its own name, so the streets themselves told people where they were and why it was worth staying.",
    gallery: [{ full: IMG.dancers }, { pair: [IMG.myom, IMG.orchestre] }],
    story: story("A district needed people to come for one thing and stay for everything else.", [
      "A word that loops round buildings, banners and screens: one idea, everywhere you look.",
    ]),
    preview: reelAt(25),
    placeholder: true,
  },
  {
    slug: "illustration",
    client: "Illustrations",
    title: "Stories, drawn by hand",
    cover: IMG.dancers,
    services: ["Editorial", "Print"],
    intro:
      "Some ideas are better drawn than said. We illustrated a world of characters in one hand, so every scene feels like part of the same story.",
    gallery: [{ pair: [IMG.imperia, IMG.brushes] }, { full: IMG.westloop }],
    story: story("A message for everyone needed pictures that everyone could see themselves in.", [
      "Every character drawn by hand, then coloured so the crowd reads as one community.",
    ]),
    preview: reelAt(29),
    placeholder: true,
  },
];

export const findWork = (slug) => WORK.find((w) => w.slug === slug);

/* the project after this one, wrapping round to the first */
export const nextWork = (slug) => {
  const i = WORK.findIndex((w) => w.slug === slug);
  return WORK[(i + 1) % WORK.length];
};

/* home's selected work: four projects, two to a row, as on the Work page */
export const FEATURED = ["suit-up-pooch", "clayfolk", "suit-up-pooch-petfed", "social-media"];

/* what search may see: placeholder projects stay out until they are real */
export const PUBLIC_WORK = WORK.filter((w) => !w.placeholder);
