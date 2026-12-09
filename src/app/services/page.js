import JsonLd from "@/components/seo/JsonLd";
import { pageMeta, breadcrumbSchema } from "@/content/seo";
import PageReady from "@/components/layout/PageReady/PageReady";
import Nav from "@/components/layout/Nav/Nav";
import Cursor from "@/components/layout/Cursor/Cursor";
import Footer from "@/components/layout/Footer/Footer";
import ServicesLibrary from "@/components/sections/ServicesLibrary/ServicesLibrary";
import Process from "@/components/sections/Process/Process";
import ClientLove from "@/components/sections/ClientLove/ClientLove";
import Invitation from "@/components/sections/Invitation/Invitation";

export const metadata = pageMeta({
  title: "Services: Branding, Design, Film & Marketing",
  description:
    "Branding, social media, media production, design, illustration, marketing, consulting, web and special projects by studio morpheus., a creative studio in Ahmedabad, India.",
  path: "/services",
});

/* The nine disciplines, as a grid or a list (each opens the contact sheet
   with that service picked); how a project runs; what clients say; then
   the invitation to start */
export default function ServicesPage() {
  return (
    <main>
      <PageReady />
      <JsonLd data={[breadcrumbSchema([["Home", "/"], ["Services", "/services"]])]} />
      <Nav tone="paper" />
      <ServicesLibrary />
      <Process standalone tone="paper" />
      <ClientLove />
      <Invitation />
      <Footer />
      <Cursor />
    </main>
  );
}
