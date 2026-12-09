import { preload } from "react-dom";

import "./globals.css";
import SmoothScroll from "@/components/layout/SmoothScroll/SmoothScroll";
import GridLines from "@/components/layout/GridLines/GridLines";
import JsonLd from "@/components/seo/JsonLd";
import TabTitle from "@/components/layout/TabTitle/TabTitle";
import TitleReveal from "@/components/layout/TitleReveal/TitleReveal";
import ContactModal from "@/components/layout/ContactModal/ContactModal";
import PageCurtain from "@/components/layout/PageCurtain/PageCurtain";
import ScrollProgress from "@/components/layout/ScrollProgress/ScrollProgress";
import {
  SITE_URL,
  DEFAULT_TITLE,
  DEFAULT_DESCRIPTION,
  KEYWORDS,
  organizationSchema,
  websiteSchema,
} from "@/content/seo";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: DEFAULT_TITLE, template: "%s | studio morpheus." },
  description: DEFAULT_DESCRIPTION,
  keywords: KEYWORDS,
  applicationName: "studio morpheus.",
  authors: [{ name: "studio morpheus.", url: SITE_URL }],
  creator: "studio morpheus.",
  publisher: "studio morpheus.",
  category: "Branding and creative agency",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "studio morpheus.",
    locale: "en_IN",
    url: "/",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
  },
  twitter: { card: "summary_large_image", title: DEFAULT_TITLE, description: DEFAULT_DESCRIPTION },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
};

export const viewport = {
  themeColor: "#002459",
};

export default function RootLayout({ children }) {
  // the two faces almost every first screen is set in, fetched with the
  // page instead of after the CSS is read
  for (const w of ["Regular", "Medium"]) {
    preload(`/fonts/neue-montreal/PPNeueMontreal-${w}.woff2`, { as: "font", type: "font/woff2", crossOrigin: "anonymous" });
  }
  return (
    <html lang="en-IN">
      <body>
        {/* who the studio is, on every page */}
        <JsonLd data={[organizationSchema(), websiteSchema()]} />
        {/* "still there?" in the tab while the visitor is elsewhere */}
        <TabTitle />
        {/* section titles rise in once as they arrive */}
        <TitleReveal />
        <SmoothScroll>
          <div className="site">
            {/* the column lines: the quiet structure under everything */}
            <GridLines />
            {children}
            {/* the page transition: one sheet in the colour of the page left */}
            <ScrollProgress />
            <PageCurtain />
            {/* "start a project", opened over whatever page it was clicked on */}
            <ContactModal />
            {/* one grain layer over the whole site */}
            <div className="site-grain" aria-hidden="true" />
          </div>
        </SmoothScroll>
      </body>
    </html>
  );
}
