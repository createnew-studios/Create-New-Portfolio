// Works gallery composition and order.
import type { Metadata } from "next";
import { siteName, socialImage } from "@/utils/siteMetadata";

import ShortVideos from "@/components/works/ShortVideos";
import LongVideos from "@/components/works/LongVideos";
import DocumentaryMapVideos from "@/components/works/DocumentaryMapVideos";
import MotionGraphicsVideos from "@/components/works/MotionGraphicsVideos";
import RealEstateVideos from "@/components/works/RealEstateVideos";
import Footer from "@/components/footer";
import GeographyThumbnails from "@/components/works/GeographyThumbnails";

const worksDescription = "Explore Create New Studio’s map animation, documentary editing, motion graphics, real estate videos, short-form content and geography thumbnail portfolio.";

export const metadata: Metadata = {
  title: "Selected Work",
  description: worksDescription,
  alternates: { canonical: "/works" },
  openGraph: {
    type: "website",
    siteName,
    url: "/works",
    title: "Selected Work | Create New Studio",
    description: "Explore our map animation & motion graphics portfolio.",
    locale: "en_US",
    images: [socialImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "Selected Work | Create New Studio",
    description: "Explore our map animation & motion graphics portfolio.",
    images: [socialImage],
  },
};

export default function WorksPage() {
  return (
    <main className="min-h-screen bg-[#071E23] pt-28 text-white md:pt-32">
      <div className="mx-auto max-w-[1800px] px-5 pb-20 md:px-10 lg:px-12">

        {/* Page Heading */}
        <header data-reveal="up" data-reveal-on-load data-reveal-state="entered" className="pb-10 md:pb-12">
          <h1 className="text-5xl font-bold leading-none tracking-[-0.06em] sm:text-6xl md:text-8xl">
            Selected Work.
          </h1>
        </header>

        {/* Short-form Videos */}
        <ShortVideos />

        {/* Long-form Videos */}
        <LongVideos />

        {/* Documentary Map Videos */}
        <DocumentaryMapVideos />

        {/* Motion Graphics */}
        <MotionGraphicsVideos />

        {/* Real Estate */}
        <RealEstateVideos />

        {/* Geography Thumbnails */}
        <GeographyThumbnails />

      </div>

      <Footer id="footer" />
    </main>
  );
}
