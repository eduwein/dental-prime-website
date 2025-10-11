"use client";

import dynamic from "next/dynamic";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Benefits from "@/components/Benefits";
import Treatments from "@/components/Treatments";
import Team from "@/components/Team";
import Location from "@/components/Location";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";

// Dynamic imports for components with complex client-side logic
const Gallery = dynamic(() => import("@/components/Gallery"), { ssr: false });
const Testimonials = dynamic(() => import("@/components/Testimonials"), { ssr: false });
const FloatingWhatsApp = dynamic(() => import("@/components/FloatingWhatsApp"), { ssr: false });

export default function Home() {
  return (
    <div className="min-h-screen overflow-x-hidden w-full">
      <Navbar />
      <Hero />
      <Benefits />
      <Treatments />
      <Gallery />
      <Team />
      <Testimonials />
      <Location />
      <FAQ />
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
