"use client";

import React from 'react';
import Header from '@/components/invisalign/Header';
import HeroSection from '@/components/invisalign/HeroSection';
import AboutDoctor from '@/components/invisalign/AboutDoctor';
import InvisalignSection from '@/components/invisalign/InvisalignSection';
import ClinicSection from '@/components/invisalign/ClinicSection';
import FAQSection from '@/components/invisalign/FAQSection';
import TestimonialsSection from '@/components/invisalign/TestimonialsSection';
import ContactSection from '@/components/invisalign/ContactSection';
import Footer from '@/components/invisalign/Footer';
import WhatsAppFloat from '@/components/invisalign/WhatsAppFloat';

export default function InvisalignPage() {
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
