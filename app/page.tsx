import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Benefits from "@/components/Benefits";
import Treatments from "@/components/Treatments";
import Gallery from "@/components/Gallery";
import Team from "@/components/Team";
import BeforeAfter from "@/components/BeforeAfter";
import Testimonials from "@/components/Testimonials";
import Location from "@/components/Location";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <Benefits />
      <Treatments />
      <Gallery />
      <Team />
      <BeforeAfter />
      <Testimonials />
      <Location />
      <FAQ />
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
