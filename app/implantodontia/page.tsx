"use client";

import React from 'react';
import Header from '@/components/implantodontia/Header';
import HeroSection from '@/components/implantodontia/HeroSection';
import AboutDoctor from '@/components/implantodontia/AboutDoctor';
import InvisalignSection from '@/components/implantodontia/InvisalignSection';
import ClinicSection from '@/components/implantodontia/ClinicSection';
import FAQSection from '@/components/implantodontia/FAQSection';
import TestimonialsSection from '@/components/implantodontia/TestimonialsSection';
import ContactSection from '@/components/implantodontia/ContactSection';
import Footer from '@/components/implantodontia/Footer';
import WhatsAppFloat from '@/components/implantodontia/WhatsAppFloat';

export default function ImplantodontiaPage() {
  return (
    <div className="min-h-screen bg-brand-background">
      <Header />
      <main>
        <HeroSection />
        <InvisalignSection />
        <AboutDoctor />
        <ClinicSection />
        <FAQSection />
        <TestimonialsSection />
        <ContactSection />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
