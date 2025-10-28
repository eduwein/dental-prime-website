'use client';

import WhatsAppCTA from './WhatsAppCTA';
import { Award, Shield, Clock, CheckCircle2 } from 'lucide-react';
import { useScrollAnimation } from '@/hooks/use-scroll-animation';

export default function Hero() {
  const cro = process.env.NEXT_PUBLIC_DOCTOR_VANESSA_CRO || 'CRO-RS 16159';
  const { ref: contentRef, isVisible } = useScrollAnimation({ threshold: 0.1 });
  const { ref: statsRef, isVisible: statsVisible } = useScrollAnimation({ threshold: 0.1 });
  
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden pt-20 md:pt-16"
      style={{
        backgroundImage: "url('/periodontia/fundo-hero.png')",
        backgroundSize: 'cover',
        backgroundPosition: '70% center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      {/* Decorative elements */}
      <div className="absolute top-20 right-10 w-48 h-48 md:w-72 md:h-72 bg-peach-100 rounded-full opacity-20 blur-3xl"></div>
      <div className="absolute bottom-20 left-10 w-64 h-64 md:w-96 md:h-96 bg-gray-100 rounded-full opacity-30 blur-3xl"></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-30 py-8 md:py-4">
        <div 
          ref={contentRef as React.RefObject<HTMLDivElement>}
          className={`max-w-4xl w-full text-left ${
            isVisible ? 'scroll-visible' : 'scroll-hidden'
          }`}
        >
          {/* Badge */}
          <div className="flex justify-start mb-3 md:mb-4 lg:mb-5">
            <div className="inline-flex items-center gap-1.5 md:gap-2 bg-white backdrop-blur-sm px-2.5 py-1.5 md:px-3 rounded-full shadow-xl border border-gray-200">
              <Award className="text-peach-400" size={14} />
              <span className="text-xs font-medium text-gray-800">Especialista {cro}</span>
            </div>
          </div>

          {/* Main Heading */}
          <div className="space-y-3 md:space-y-4 mb-6 md:mb-8">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-light text-gray-900 leading-tight" style={{ textShadow: '2px 2px 4px rgba(255, 255, 255, 0.8), -1px -1px 2px rgba(255, 255, 255, 0.6)' }}>
              Transforme seu <span className="relative inline-block font-normal text-gray-900"> 
                <span className="absolute left-0 -bottom-1 w-full h-1 bg-peach-300 rounded-sm pointer-events-none" aria-hidden="true" />
                sorriso
              </span>
              <br />
              com cuidado profissional
            </h1>
            <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-800 leading-relaxed max-w-2xl font-medium" style={{ textShadow: '1px 1px 3px rgba(255, 255, 255, 0.9)' }}>
              Tratamentos especializados em Periodontia garantem a saúde dos dentes e gengiva, proporcionando um sorriso confiante e saudável.
            </p>
          </div>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-2.5 md:gap-3 justify-start mb-6 md:mb-8">
            <WhatsAppCTA size="large" />
            
            <button
              onClick={() => {
                const element = document.getElementById('sobre');
                if (element) element.scrollIntoView({ behavior: 'smooth' });
              }}
              className="group border-2 border-gray-800 bg-white/90 text-gray-800 px-5 py-2.5 md:px-6 md:py-3 rounded-full hover:bg-gray-800 hover:text-white hover:border-gray-800 transition-all duration-300 font-medium text-sm sm:text-base backdrop-blur-sm shadow-lg"
            >
              Conheça a Doutora
            </button>
          </div>

          {/* Trust Indicators */}
          <div 
            ref={statsRef as React.RefObject<HTMLDivElement>}
            className={`grid grid-cols-2 sm:grid-cols-4 gap-2.5 md:gap-3 lg:gap-4 max-w-3xl ${
              statsVisible ? 'stagger-children' : ''
            }`}
          >
            <div className={`bg-white/95 backdrop-blur-sm rounded-xl p-2.5 sm:p-3 md:p-4 border border-gray-200 shadow-lg ${statsVisible ? 'scroll-visible' : 'scroll-hidden'}`}>
              <div className="flex items-center justify-center gap-1 md:gap-1.5 mb-0.5 md:mb-1">
                <Clock className="text-peach-500" size={14} />
                <div className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900">15+</div>
              </div>
              <div className="text-xs text-gray-700 font-medium text-center">Anos</div>
            </div>
            
            <div className={`bg-white/95 backdrop-blur-sm rounded-xl p-2.5 sm:p-3 md:p-4 border border-gray-200 shadow-lg ${statsVisible ? 'scroll-visible' : 'scroll-hidden'}`}>
              <div className="flex items-center justify-center gap-1 md:gap-1.5 mb-0.5 md:mb-1">
                <CheckCircle2 className="text-peach-500" size={14} />
                <div className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900">2K+</div>
              </div>
              <div className="text-xs text-gray-700 font-medium text-center">Pacientes</div>
            </div>
            
            <div className={`bg-white/95 backdrop-blur-sm rounded-xl p-2.5 sm:p-3 md:p-4 border border-gray-200 shadow-lg ${statsVisible ? 'scroll-visible' : 'scroll-hidden'}`}>
              <div className="flex items-center justify-center gap-1 md:gap-1.5 mb-0.5 md:mb-1">
                <Shield className="text-peach-500" size={14} />
                <div className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900">98%</div>
              </div>
              <div className="text-xs text-gray-700 font-medium text-center">Satisfação</div>
            </div>
            
            <div className={`bg-white/95 backdrop-blur-sm rounded-xl p-2.5 sm:p-3 md:p-4 border border-gray-200 shadow-lg ${statsVisible ? 'scroll-visible' : 'scroll-hidden'}`}>
              <div className="flex items-center justify-center gap-1 md:gap-1.5 mb-0.5 md:mb-1">
                <Award className="text-peach-500" size={14} />
                <div className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900">CFO</div>
              </div>
              <div className="text-xs text-gray-700 font-medium text-center">Certificada</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-4 md:bottom-6 left-1/2 -translate-x-1/2 animate-bounce z-30">
        <div className="flex flex-col items-center gap-1 text-gray-900">
          <span className="text-xs font-medium hidden sm:block drop-shadow-md">Role</span>
          <svg className="w-4 h-4 md:w-5 md:h-5 drop-shadow-md" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>
    </section>
  );
}
