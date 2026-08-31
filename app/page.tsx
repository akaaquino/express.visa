import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ValueProof from "@/components/ValueProof";
import HowItWorks from "@/components/HowItWorks";
import Included from "@/components/Included";
import Pricing from "@/components/Pricing";
import Trust from "@/components/Trust";
import Audience from "@/components/Audience";
import Destinations from "@/components/Destinations";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";
import WhatsAppFixedBar from "@/components/WhatsAppButton";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <ValueProof />
        <HowItWorks />
        <Included />
        <Pricing />
        <Trust />
        <Audience />
        <Destinations />
        <Testimonials />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
      <WhatsAppFixedBar />
    </>
  );
}
