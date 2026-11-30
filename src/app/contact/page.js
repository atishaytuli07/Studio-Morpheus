import JsonLd from "@/components/seo/JsonLd";
import { pageMeta, breadcrumbSchema, SITE_URL } from "@/content/seo";
import { Suspense } from "react";

import PageReady from "@/components/layout/PageReady/PageReady";
import Nav from "@/components/layout/Nav/Nav";
import Cursor from "@/components/layout/Cursor/Cursor";
import Footer from "@/components/layout/Footer/Footer";
import PageHero from "@/components/sections/PageHero/PageHero";
import Contact from "@/components/sections/Contact/Contact";
import { CONTACT_HERO } from "@/content/pages";

export const metadata = pageMeta({
  title: "Contact: Branding Agency in Ahmedabad",
  description:
    "Start a branding, design, social media or film project with studio morpheus., a creative agency in Ahmedabad. Email sakshi@dreamwithmorpheus.com.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <main>
      <PageReady />
      <JsonLd
        data={[
          { "@context": "https://schema.org", "@type": "ContactPage", name: "Contact studio morpheus.", url: `${SITE_URL}/contact`, about: { "@id": `${SITE_URL}/#organization` } },
          breadcrumbSchema([["Home", "/"], ["Contact", "/contact"]]),
        ]}
      />
      <Nav />
      <PageHero {...CONTACT_HERO} />
      {/* reads ?service= (a service card's link), so it waits for the URL */}
      <Suspense>
        <Contact />
      </Suspense>
      <Footer label="[ न्योता ]" />
      <Cursor />
    </main>
  );
}
