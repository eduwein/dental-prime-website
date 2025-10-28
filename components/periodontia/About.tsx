'use client';

import { Award, Heart, Shield } from 'lucide-react';
import WhatsAppCTA from './WhatsAppCTA';
import { useScrollAnimation } from '@/hooks/use-scroll-animation';

export default function About() {
  const cro = process.env.NEXT_PUBLIC_DOCTOR_VANESSA_CRO || 'CRO-RS 16159';
  const doctorName = process.env.NEXT_PUBLIC_DOCTOR_VANESSA_NAME || 'Dra Vanessa';
  const doctorTitle = process.env.NEXT_PUBLIC_DOCTOR_VANESSA_TITLE || 'Especialista em Periodontia';
  const { ref: imageRef, isVisible: imageVisible } = useScrollAnimation({ threshold: 0.1 });
  const { ref: contentRef, isVisible: contentVisible } = useScrollAnimation({ threshold: 0.1 });
  const { ref: featuresRef, isVisible: featuresVisible } = useScrollAnimation({ threshold: 0.1 });
  
  return (
    <section id="sobre" className="py-12 md:py-20 lg:py-24" style={{ backgroundColor: '#e3d0c9' }}>
        <div className="container mx-auto px-4 sm:px-6">
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 lg:gap-16 items-center">
          <div 
            ref={imageRef as React.RefObject<HTMLDivElement>}
            className={`relative order-1 md:order-none ${
              imageVisible ? 'scroll-visible scroll-slide-left' : 'scroll-hidden'
            }`}
          >
            <div className="relative rounded-2xl md:rounded-3xl overflow-hidden shadow-xl">
              <img
                src="/periodontia/Vanessa3.jpg"
                alt="Dra. Vanessa - Especialista em Periodontia"
                className="w-full h-full object-cover aspect-square"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 md:-bottom-8 md:-left-8 w-48 h-48 md:w-64 md:h-64 bg-white/10 rounded-full -z-10"></div>
          </div>

          <div 
            ref={contentRef as React.RefObject<HTMLDivElement>}
            className={`space-y-6 md:space-y-8 order-2 md:order-none ${
              contentVisible ? 'scroll-visible' : 'scroll-hidden'
            }`}
          >
            <div className="space-y-3 md:space-y-4">
              {/* Logo */}
              <div className="mb-4 md:mb-6">
                <img 
                  src="/periodontia/Logo 1.png" 
                  alt="Periodontia Dra. Vanessa" 
                  className="h-12 md:h-16 w-auto drop-shadow-lg"
                />
              </div>
              
              <h2 className="text-3xl md:text-4xl font-light text-gray-900 drop-shadow-md" style={{ textShadow: '2px 2px 4px rgba(255, 255, 255, 0.6)' }}>
                {doctorName}
              </h2>
              <h3 className="text-xl md:text-2xl text-gray-800 font-medium drop-shadow-md" style={{ textShadow: '1px 1px 3px rgba(255, 255, 255, 0.6)' }}>
                {doctorTitle}
              </h3>
              
              {/* Badge CRO */}
              <div className="flex justify-start mb-2 md:mb-3">
                <div className="inline-flex items-center gap-1.5 md:gap-2 bg-white/90 backdrop-blur-sm px-2.5 py-1 md:px-3 rounded-full shadow-lg border border-white/50">
                  <Award className="text-peach-600" size={14} />
                  <span className="text-xs font-medium text-gray-800">{cro}</span>
                </div>
              </div>
              <p className="text-sm md:text-base text-gray-800 leading-relaxed font-medium drop-shadow-sm" style={{ textShadow: '1px 1px 2px rgba(255, 255, 255, 0.5)' }}>
                Com mais de 15 anos de experiência dedicados à saúde periodontal, <strong>minha missão é</strong> <strong>preservar dentes e devolver aos pacientes não apenas a saúde bucal, mas também a autoestima e a confiança ao sorrir</strong>.
              </p>
              <p className="text-sm md:text-base text-gray-800 leading-relaxed font-medium drop-shadow-sm" style={{ textShadow: '1px 1px 2px rgba(255, 255, 255, 0.5)' }}>
                Acredito que um sorriso saudável começa com gengivas saudáveis. Por isso, utilizo as técnicas mais modernas e um atendimento humanizado para transformar a saúde bucal dos meus pacientes.
              </p>
              <p className="text-sm md:text-base text-gray-800 leading-relaxed font-medium drop-shadow-sm italic" style={{ textShadow: '1px 1px 2px rgba(255, 255, 255, 0.5)' }}>
                Oferecemos atendimento exclusivamente particular, garantindo foco total na saúde e no conforto de cada paciente.
              </p>
            </div>

            <div 
              ref={featuresRef as React.RefObject<HTMLDivElement>}
              className={`space-y-3 md:space-y-4 ${
                featuresVisible ? 'stagger-children' : ''
              }`}
            >
              <div className={`flex items-start gap-3 md:gap-4 ${featuresVisible ? 'scroll-visible' : 'scroll-hidden'}`}>
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/90 flex items-center justify-center flex-shrink-0 shadow-lg">
                  <Award className="text-peach-600" size={20} />
                </div>
                <div>
                  <h4 className="text-sm md:text-base font-semibold text-gray-900 mb-0.5 md:mb-1 drop-shadow-sm" style={{ textShadow: '1px 1px 2px rgba(255, 255, 255, 0.5)' }}>
                    Especialização Reconhecida
                  </h4>
                  <p className="text-xs md:text-sm text-gray-800 font-medium drop-shadow-sm leading-relaxed" style={{ textShadow: '1px 1px 2px rgba(255, 255, 255, 0.4)' }}>
                    Formação em instituições de referência com certificação
                    pelo Conselho Federal de Odontologia
                  </p>
                </div>
              </div>

              <div className={`flex items-start gap-3 md:gap-4 ${featuresVisible ? 'scroll-visible' : 'scroll-hidden'}`}>
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/90 flex items-center justify-center flex-shrink-0 shadow-lg">
                  <Heart className="text-peach-600" size={20} />
                </div>
                <div>
                  <h4 className="text-sm md:text-base font-semibold text-gray-900 mb-0.5 md:mb-1 drop-shadow-sm" style={{ textShadow: '1px 1px 2px rgba(255, 255, 255, 0.5)' }}>
                    Atendimento Humanizado
                  </h4>
                  <p className="text-xs md:text-sm text-gray-800 font-medium drop-shadow-sm leading-relaxed" style={{ textShadow: '1px 1px 2px rgba(255, 255, 255, 0.4)' }}>
                    Cada paciente é único e merece um tratamento personalizado
                    e acolhedor
                  </p>
                </div>
              </div>

              <div className={`flex items-start gap-3 md:gap-4 ${featuresVisible ? 'scroll-visible' : 'scroll-hidden'}`}>
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/90 flex items-center justify-center flex-shrink-0 shadow-lg">
                  <Shield className="text-peach-600" size={20} />
                </div>
                <div>
                  <h4 className="text-sm md:text-base font-semibold text-gray-900 mb-0.5 md:mb-1 drop-shadow-sm" style={{ textShadow: '1px 1px 2px rgba(255, 255, 255, 0.5)' }}>
                    Protocolos Modernos
                  </h4>
                  <p className="text-xs md:text-sm text-gray-800 font-medium drop-shadow-sm leading-relaxed" style={{ textShadow: '1px 1px 2px rgba(255, 255, 255, 0.4)' }}>
                    Tecnologia de ponta e técnicas avançadas para os melhores
                    resultados
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-6 md:pt-8 border-t border-white/20">
              <WhatsAppCTA size="medium" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
