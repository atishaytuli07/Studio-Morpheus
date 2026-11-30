import JsonLd from "@/components/seo/JsonLd";
import { pageMeta, founderSchema, breadcrumbSchema } from "@/content/seo";
import PageReady from "@/components/layout/PageReady/PageReady";
import Nav from "@/components/layout/Nav/Nav";
import Cursor from "@/components/layout/Cursor/Cursor";
import Footer from "@/components/layout/Footer/Footer";
import PageHero from "@/components/sections/PageHero/PageHero";
import Studio from "@/components/sections/Studio/Studio";
// import Close from "@/components/sections/Close/Close"; (paused, see below)
import { STUDIO_HERO } from "@/content/pages";

export const metadata = pageMeta({
  title: "About: Branding & Creative Studio in Ahmedabad",
  description:
    "Meet studio morpheus. (Morpheus Studio), a branding and creative studio in Ahmedabad, India, founded in 2024 by Sakshi Gopal Bhatt. Strategy, design, film.",
  path: "/studio",
});

/* The studio: who started it, how it works, what it does, then the close's
   line and the footer, as home ends. */
export default function StudioPage() {
  return (
    <main>
      <PageReady />
      <JsonLd data={[founderSchema(), breadcrumbSchema([["Home", "/"], ["Studio", "/studio"]])]} />
      <Nav />
      <PageHero {...STUDIO_HERO} />
      <Studio />
      {/* the close section, paused for now: <Close /> */}
      <Footer label="[ न्योता ]" />
      <Cursor />
    </main>
  );
}
