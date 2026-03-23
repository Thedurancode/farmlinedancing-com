import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Schedule from "@/components/Schedule";
import FridaySection from "@/components/FridaySection";
import SaturdaySection from "@/components/SaturdaySection";
import Amenities from "@/components/Amenities";
import WhyDifferent from "@/components/WhyDifferent";
import FAQ from "@/components/FAQ";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Schedule />
        <FridaySection />
        <SaturdaySection />
        <Amenities />
        <WhyDifferent />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
