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

export const metadata = {
  title: 'Periodontia - Dra. Vanessa | Dental Prime',
  description: 'Especialista em Periodontia. Tratamento de gengivas e saúde bucal.',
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
