import Navbar from '@/components/implantodontia/Navbar';
import Hero from '@/components/implantodontia/Hero';
import About from '@/components/implantodontia/About';
import Services from '@/components/implantodontia/Services';
import Testimonials from '@/components/implantodontia/Testimonials';
import Office from '@/components/implantodontia/Office';
import FAQ from '@/components/implantodontia/FAQ';
import Contact from '@/components/implantodontia/Contact';
import FloatingContact from '@/components/implantodontia/FloatingContact';
import Footer from '@/components/implantodontia/Footer';

export const metadata = {
  title: 'Implantodontia - Dr. Eduardo | Dental Prime',
  description: 'Especialista em Implantodontia. Recupere seu sorriso com segurança e qualidade.',
};

export default function ImplantodontiaPage() {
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
