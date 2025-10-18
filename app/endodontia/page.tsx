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

export const metadata = {
  title: 'Endodontia - Dra. Vanessa | Dental Prime',
  description: 'Especialista em Endodontia (Tratamento de Canal). Salvamos seu dente e acabamos com a dor.',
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
