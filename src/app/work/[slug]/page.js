import JsonLd from "@/components/seo/JsonLd";
import { pageMeta, projectSchema, breadcrumbSchema } from "@/content/seo";
import { notFound } from "next/navigation";

import PageReady from "@/components/layout/PageReady/PageReady";
import Cursor from "@/components/layout/Cursor/Cursor";
import Footer from "@/components/layout/Footer/Footer";
import Project from "@/components/sections/Project/Project";
import { WORK, findWork, nextWork } from "@/content/work";

/* every project is built ahead of time; any other slug is a 404 */
export const dynamicParams = false;

export function generateStaticParams() {
  return WORK.map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const work = findWork(slug);
  if (!work) return {};
  return {
    ...pageMeta({
      title: `${work.client}: ${work.title}`,
      description: `${work.client} (${work.services.join(", ")}) by studio morpheus., a branding and creative agency in Ahmedabad. ${work.title}.`,
      path: `/work/${work.slug}`,
      image: work.cover,
    }),
    // a stand-in project (content/work.js) is never indexed
    ...(work.placeholder ? { robots: { index: false, follow: true } } : {}),
  };
}

/* A project page. No site nav here: the page has its own bar (the name,
   and a close square back to the library), as a sheet over the library. */
export default async function ProjectPage({ params }) {
  const { slug } = await params;
  const work = findWork(slug);
  if (!work) notFound();

  return (
    <main>
      <PageReady />
      <JsonLd
        data={[
          // a stand-in project is not claimed as the studio's work
          ...(work.placeholder ? [] : [projectSchema(work)]),
          breadcrumbSchema([["Home", "/"], ["Work", "/work"], [work.title, `/work/${work.slug}`]]),
        ]}
      />
      <Project work={work} next={nextWork(slug)} />
      <Footer label="[ न्योता ]" />
      <Cursor />
    </main>
  );
}
