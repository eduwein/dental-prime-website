import Navbar from '@/components/endodontia/Navbar';
import Hero from '@/components/endodontia/Hero';
import EmergencyCare from '@/components/endodontia/EmergencyCare';
import About from '@/components/endodontia/About';
import Services from '@/components/endodontia/Services';
import Testimonials from '@/components/endodontia/Testimonials';
import Office from '@/components/endodontia/Office';
import FAQ from '@/components/endodontia/FAQ';
import Contact from '@/components/endodontia/Contact';
import FloatingContact from '@/components/endodontia/FloatingContact';
import Footer from '@/components/endodontia/Footer';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: process.env.NEXT_PUBLIC_ENDODONTIA_TITLE || 'Tratamento de Canal – Dra. Vanessa Salles Prauchner Weingaertner – Dentista em São Leopoldo – Endodontia',
  description: process.env.NEXT_PUBLIC_ENDODONTIA_DESCRIPTION || 'Especialista em tratamento de canal em São Leopoldo. Dra. Vanessa Weingaertner, endodontista com atendimento humanizado e tecnologia moderna.',
  keywords: process.env.NEXT_PUBLIC_ENDODONTIA_KEYWORDS || 'tratamento de canal são leopoldo, endodontia são leopoldo, dra vanessa weingaertner',
  authors: [{ name: 'Dra. Vanessa Salles Prauchner Weingaertner' }],
  openGraph: {
    title: process.env.NEXT_PUBLIC_ENDODONTIA_TITLE || 'Tratamento de Canal – Dra. Vanessa Weingaertner – São Leopoldo',
    description: process.env.NEXT_PUBLIC_ENDODONTIA_DESCRIPTION || 'Especialista em tratamento de canal em São Leopoldo',
    url: `${process.env.NEXT_PUBLIC_SITE_URL}/endodontia`,
    siteName: process.env.NEXT_PUBLIC_SITE_NAME || 'Dental Prime',
    locale: 'pt_BR',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_SITE_URL}/endodontia`,
  },
};

export default function EndodontiaPage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <EmergencyCare />
      <About />
      <Services />
      <Testimonials />
      <Office />
      <FAQ />
      <Contact />
      <FloatingContact />
      <Footer />
    </div>
  );
}
