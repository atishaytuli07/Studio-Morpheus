import { SITE_URL } from "@/content/seo";
import { PUBLIC_WORK } from "@/content/work";

/* Every page, home first. Projects come from the work list, so a new
   project is listed the moment it is added. */
export default function sitemap() {
  const now = new Date();
  const page = (path, priority, changeFrequency = "monthly") => ({
    url: `${SITE_URL}${path}`,
    lastModified: now,
    changeFrequency,
    priority,
  });
  return [
    page("", 1, "weekly"),
    page("/work", 0.9, "weekly"),
    page("/services", 0.85),
    page("/studio", 0.8),
    page("/contact", 0.7),
    // placeholder projects (content/work.js) stay out until they are real
    ...PUBLIC_WORK.map((w) => page(`/work/${w.slug}`, 0.6)),
  ];
}
