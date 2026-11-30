import NotFound from "@/components/sections/NotFound/NotFound";
import Cursor from "@/components/layout/Cursor/Cursor";
import PageReady from "@/components/layout/PageReady/PageReady";

/* never indexed, no canonical (the layout's would point at home), and the
   layout's title template adds the brand */
export const metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
  alternates: { canonical: null },
};

/* Any URL the site does not have. Next answers it with a 404 status and a
   noindex tag on its own. */
export default function NotFoundPage() {
  return (
    <>
      <PageReady />
      <NotFound />
      <Cursor />
    </>
  );
}
