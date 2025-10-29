import Navbar from '@/components/implantodontia/Navbar';
import Hero from '@/components/implantodontia/Hero';
import About from '@/components/implantodontia/About';
import Services from '@/components/implantodontia/Services';
import Gallery from '@/components/implantodontia/Gallery';
import Testimonials from '@/components/implantodontia/Testimonials';
import Office from '@/components/implantodontia/Office';
import FAQ from '@/components/implantodontia/FAQ';
import Contact from '@/components/implantodontia/Contact';
import FloatingContact from '@/components/implantodontia/FloatingContact';
import Footer from '@/components/implantodontia/Footer';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: process.env.NEXT_PUBLIC_IMPLANT_TITLE || 'Implante – Dr. Eduardo Weingaertner – Dentista em São Leopoldo – Implantodontista',
  description: process.env.NEXT_PUBLIC_IMPLANT_DESCRIPTION || 'Especialista em implantes dentários em São Leopoldo. Dr. Eduardo Weingaertner, implantodontista com 15+ anos de experiência.',
  keywords: process.env.NEXT_PUBLIC_IMPLANT_KEYWORDS || 'implante dentário são leopoldo, implantodontista são leopoldo, dr eduardo weingaertner',
  authors: [{ name: 'Dr. Eduardo Weingaertner' }],
  openGraph: {
    title: process.env.NEXT_PUBLIC_IMPLANT_TITLE || 'Implante – Dr. Eduardo Weingaertner – Dentista em São Leopoldo',
    description: process.env.NEXT_PUBLIC_IMPLANT_DESCRIPTION || 'Especialista em implantes dentários em São Leopoldo',
    url: `${process.env.NEXT_PUBLIC_SITE_URL}/implantodontia`,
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
    canonical: `${process.env.NEXT_PUBLIC_SITE_URL}/implantodontia`,
  },
};

export default function ImplantodontiaPage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Gallery />
      <Testimonials />
      <Office />
      <FAQ />
      <Contact />
      <FloatingContact />
      <Footer />
    </div>
  );
}
