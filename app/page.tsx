// Home page composition and section anchors.
import { organization } from "@/utils/siteMetadata";
import AboutOwners from "@/components/aboutUs";
import ContactForm from "@/components/contactSection";
import Footer from "@/components/footer";
import HeroSection from "@/components/hero";
import VideoShowcase from "@/components/videoShowcase";
import ChannelsWorkedWith from "@/components/channelsWorkedWith";
import ClientTestimonials from "@/components/clientTestimonials";
import FrequentlyAskedQuestions from "@/components/frequentlyAskedQuestions";

export default function Home() {
  return <main className="relative overflow-x-clip bg-[#071E23]">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization).replace(/</g, "\\u003c") }} />
    <HeroSection id="home" />
    <VideoShowcase id="work" />
    <ChannelsWorkedWith />
    <ClientTestimonials />
    <section id="about"><AboutOwners /></section>
    <section id="contact"><ContactForm /></section>
    <FrequentlyAskedQuestions />
    <Footer id="footer" />
  </main>;
}