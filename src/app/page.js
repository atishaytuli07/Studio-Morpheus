import Loader from "@/components/layout/Loader/Loader";
import Nav from "@/components/layout/Nav/Nav";
import Cursor from "@/components/layout/Cursor/Cursor";
import Footer from "@/components/layout/Footer/Footer";
import Hero from "@/components/sections/Hero/Hero";
import WhatWeDo from "@/components/sections/WhatWeDo/WhatWeDo";
import Showreel from "@/components/sections/Showreel/Showreel";
import SelectedWork from "@/components/sections/SelectedWork/SelectedWork";
import Services from "@/components/sections/Services/Services";
import ClientLove from "@/components/sections/ClientLove/ClientLove";
import Faq from "@/components/sections/Faq/Faq";
// import Close from "@/components/sections/Close/Close"; (paused, see below)
import { BOOT_SCRIPT } from "@/lib/loaderGate";

export default function Home() {
  return (
    <main>
      {/* must run before the loader is painted and before any other script:
          it locks scrolling from the first frame (or, under reduced motion,
          hides the loader). Here, not in the layout: only this page has a
          loader to release the lock, and anywhere else (the 404) it held
          the scroll and even Tab for ten seconds. See lib/loaderGate.js */}
      <script dangerouslySetInnerHTML={{ __html: BOOT_SCRIPT }} />
      <Loader />
      <Hero />
      <Nav />
      <WhatWeDo />
      <Showreel />
      <SelectedWork />
      <Services />
      <ClientLove />
      <Faq />
      {/* the close section, paused for now: <Close /> */}
      <Footer />
      <Cursor />
    </main>
  );
}
