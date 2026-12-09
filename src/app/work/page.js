import JsonLd from "@/components/seo/JsonLd";
import { pageMeta, workListSchema, breadcrumbSchema } from "@/content/seo";
import { PUBLIC_WORK } from "@/content/work";
import PageReady from "@/components/layout/PageReady/PageReady";
import Nav from "@/components/layout/Nav/Nav";
import Cursor from "@/components/layout/Cursor/Cursor";
import Footer from "@/components/layout/Footer/Footer";
import WorkLibrary from "@/components/sections/Work/WorkLibrary";
import ClientLove from "@/components/sections/ClientLove/ClientLove";
import Invitation from "@/components/sections/Invitation/Invitation";
import Process from "@/components/sections/Process/Process";
import { PROJECT_PROMISE } from "@/content/copy";

export const metadata = pageMeta({
  title: "Work: Branding, Design & Social Media",
  description:
    "Branding, design, social media, film and illustration projects by studio morpheus., a branding and creative agency in Ahmedabad, India.",
  path: "/work",
});

/* The library of every project (each opens /work/<slug>), what every
   project gets, what clients say about the work, then the invitation to
   start one */
export default function WorkPage() {
  return (
    <main>
      <PageReady />
      <JsonLd data={[workListSchema(PUBLIC_WORK), breadcrumbSchema([["Home", "/"], ["Work", "/work"]])]} />
      <Nav tone="paper" />
      <WorkLibrary />
      <Process standalone tone="paper" content={PROJECT_PROMISE} id="promise-title" />
      <ClientLove />
      <Invitation />
      <Footer />
      <Cursor />
    </main>
  );
}
