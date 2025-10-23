import Navbar from '@/components/periodontia/Navbar';
import Hero from '@/components/periodontia/Hero';
import About from '@/components/periodontia/About';
import Services from '@/components/periodontia/Services';
import Testimonials from '@/components/periodontia/Testimonials';
import Office from '@/components/periodontia/Office';
import FAQ from '@/components/periodontia/FAQ';
import Contact from '@/components/periodontia/Contact';
import FloatingContact from '@/components/periodontia/FloatingContact';
import Footer from '@/components/periodontia/Footer';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: process.env.NEXT_PUBLIC_PERIODONTIA_TITLE || 'Tratamento da Gengiva – Dra. Vanessa Salles Prauchner Weingaertner – Dentista em São Leopoldo - Periodontia',
  description: process.env.NEXT_PUBLIC_PERIODONTIA_DESCRIPTION || 'Especialista em tratamento de gengiva em São Leopoldo. Dra. Vanessa Weingaertner, periodontista dedicada à saúde gengival.',
  keywords: process.env.NEXT_PUBLIC_PERIODONTIA_KEYWORDS || 'periodontia são leopoldo, tratamento de gengiva são leopoldo, dra vanessa weingaertner',
  authors: [{ name: 'Dra. Vanessa Salles Prauchner Weingaertner' }],
  openGraph: {
    title: process.env.NEXT_PUBLIC_PERIODONTIA_TITLE || 'Tratamento da Gengiva – Dra. Vanessa Weingaertner – São Leopoldo',
    description: process.env.NEXT_PUBLIC_PERIODONTIA_DESCRIPTION || 'Especialista em tratamento de gengiva em São Leopoldo',
    url: `${process.env.NEXT_PUBLIC_SITE_URL}/periodontia`,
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
    canonical: `${process.env.NEXT_PUBLIC_SITE_URL}/periodontia`,
  },
};

export default function PeriodontiaPage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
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
