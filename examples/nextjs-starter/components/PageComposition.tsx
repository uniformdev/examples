import React from "react";
import Head from "next/head";
import { RootComponentInstance } from "@uniformdev/canvas";
import { UniformComposition } from "@uniformdev/canvas-react";
import Navigation, { NavLink } from "./Navigation";
import Footer from "./Footer";
import { NewsLinksContext } from "./NewsLandingPage";
import { UniformDeployedPreviewBanner } from "@/components/UniformDeployedPreviewBanner";
import { useSetViewportQuirk } from "@/hooks/useSetViewportQuirk";

export interface PageCompositionProps {
  data: RootComponentInstance;
  navLinks: Array<NavLink>;
  newsLinks?: Array<NavLink>;
}

export default function PageComposition({
  data: composition,
  navLinks,
  newsLinks = [],
}: PageCompositionProps) {
  const { metaTitle, title } = composition?.parameters || {};
  // set initial viewport quirk
  useSetViewportQuirk();
  return (
    <>
      <Head>
        <title>{(metaTitle?.value ?? title?.value ?? "News") as string}</title>
      </Head>
      <UniformDeployedPreviewBanner />
      <main className="main">
        <Navigation navLinks={navLinks} />
        <NewsLinksContext.Provider value={newsLinks}>
          <UniformComposition data={composition} />
        </NewsLinksContext.Provider>
        <Footer />
      </main>
    </>
  );
}
