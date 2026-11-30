/* Search: one place for the site's address, its names, the words it wants
   to be found for, and the structured data (schema.org JSON-LD) that tells
   Google and AI search what the studio is. The keyword research behind it
   is in sm/SEO_keyword_research.md. */

import { EMAIL, PHONE, SOCIALS } from "./site";
import { SERVICES } from "./services";
import { FOUNDER } from "./pages";

/* the live host: the www host does not resolve, so this is canonical */
export const SITE_URL = "https://dreamwithmorpheus.com";

export const BRAND = "studio morpheus.";
/* every way people write the name: the brand cluster from the research */
export const ALT_NAMES = [
  "Studio Morpheus",
  "Morpheus Studio",
  "Morpheus Creative Agency",
  "Morpheus Creative Studio",
  "Dream with Morpheus",
  "morpheus.",
];

/* the studio is in Ahmedabad (Gujarat), founded 2024, a team of 2 to 10 */
export const CITY = "Ahmedabad";
export const DEFAULT_TITLE = "studio morpheus. | Branding & Creative Agency in Ahmedabad";
/* descriptions stay under ~155 characters, where Google cuts them */
export const DEFAULT_DESCRIPTION =
  "studio morpheus. is a branding and creative agency in Ahmedabad, India: branding, design, social media, film, illustration, marketing and web.";

/* the share card (app/opengraph-image.png) for any page without its own */
const SHARE = { url: "/opengraph-image.png", width: 1200, height: 630, alt: "studio morpheus. Branding and creative agency in Ahmedabad, India" };

/* Google ignores the keywords tag; other engines and tools still read it,
   and it keeps the target list next to the copy that uses it */
export const KEYWORDS = [
  "studio morpheus",
  "studio morpheus ahmedabad",
  "branding agency in Ahmedabad",
  "creative agency in Ahmedabad",
  "social media agency in Ahmedabad",
  "branding agency in Gujarat",
  "morpheus studio",
  "dream with morpheus",
  "morpheus creative agency",
  "branding agency in India",
  "creative agency in India",
  "branding and design studio India",
  "brand identity design agency India",
  "social media marketing agency India",
  "media production house India",
  "illustration studio India",
  "brand strategy consulting India",
  "website design agency India",
];

const ORG_ID = `${SITE_URL}/#organization`;
const FOUNDER_ID = `${SITE_URL}/studio#founder`;

/* the studio, on every page: an organisation that is also a professional
   service, with its founder, contact points, profiles and what it offers */
export const organizationSchema = () => ({
  "@context": "https://schema.org",
  "@type": ["Organization", "ProfessionalService"],
  "@id": ORG_ID,
  name: BRAND,
  alternateName: ALT_NAMES,
  url: SITE_URL,
  logo: `${SITE_URL}/icon.png`,
  image: `${SITE_URL}/opengraph-image.png`,
  description: DEFAULT_DESCRIPTION,
  slogan: "Dream bigger. We'll make it happen.",
  email: EMAIL,
  telephone: PHONE.label.replace(/\s/g, ""),
  address: { "@type": "PostalAddress", addressLocality: "Ahmedabad", addressRegion: "Gujarat", addressCountry: "IN" },
  areaServed: [
    { "@type": "City", name: "Ahmedabad" },
    { "@type": "State", name: "Gujarat" },
    { "@type": "Country", name: "India" },
    "Worldwide",
  ],
  foundingDate: "2024",
  foundingLocation: { "@type": "Place", name: "Ahmedabad, Gujarat, India" },
  numberOfEmployees: { "@type": "QuantitativeValue", minValue: 2, maxValue: 10 },
  founder: { "@type": "Person", "@id": FOUNDER_ID, name: FOUNDER.name, alternateName: "Sakshi Bhatt", jobTitle: FOUNDER.role },
  sameAs: SOCIALS.map((s) => s.href),
  knowsAbout: SERVICES.map((s) => s.name),
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Creative services",
    itemListElement: SERVICES.map((s) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: s.name, description: s.about, provider: { "@id": ORG_ID } },
    })),
  },
});

export const websiteSchema = () => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  url: SITE_URL,
  name: BRAND,
  alternateName: ALT_NAMES,
  publisher: { "@id": ORG_ID },
  inLanguage: "en-IN",
});

export const breadcrumbSchema = (items) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map(([name, path], i) => ({
    "@type": "ListItem",
    position: i + 1,
    name,
    item: `${SITE_URL}${path}`,
  })),
});

export const founderSchema = () => ({
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": FOUNDER_ID,
  name: FOUNDER.name,
  alternateName: "Sakshi Bhatt",
  jobTitle: FOUNDER.role,
  image: `${SITE_URL}${FOUNDER.photo}`,
  worksFor: { "@id": ORG_ID },
  description: FOUNDER.story[0],
});

export const workListSchema = (work) => ({
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: `Work by ${BRAND}`,
  url: `${SITE_URL}/work`,
  isPartOf: { "@id": `${SITE_URL}/#website` },
  mainEntity: {
    "@type": "ItemList",
    itemListElement: work.map((w, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: `${SITE_URL}/work/${w.slug}`,
      name: w.title,
    })),
  },
});

export const projectSchema = (w) => ({
  "@context": "https://schema.org",
  "@type": "CreativeWork",
  name: w.title,
  headline: w.title,
  url: `${SITE_URL}/work/${w.slug}`,
  image: `${SITE_URL}${w.cover}`,
  description: w.intro,
  genre: w.client,
  keywords: w.services.join(", "),
  creator: { "@id": ORG_ID },
  ...(w.year ? { dateCreated: String(w.year) } : {}),
});

/* A page's metadata: its own title, description and canonical address,
   with the share card filled in. (Next replaces, not merges, openGraph per
   page, so the shared fields are repeated here.) */
export const pageMeta = ({ title, description, path, image }) => ({
  title,
  description,
  alternates: { canonical: path },
  openGraph: {
    type: "website",
    siteName: BRAND,
    locale: "en_IN",
    url: path,
    title: `${title} | ${BRAND}`,
    description,
    images: [image ? { url: image, alt: title } : SHARE],
  },
  twitter: { card: "summary_large_image", title: `${title} | ${BRAND}`, description, images: [image || SHARE.url] },
});
