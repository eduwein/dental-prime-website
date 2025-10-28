'use client';

import { Sparkles, Scissors, Smile, Stethoscope, CheckCircle, Shield, Award } from 'lucide-react';
import WhatsAppCTA from './WhatsAppCTA';
import { useScrollAnimation } from '@/hooks/use-scroll-animation';

const services = [
  {
    icon: Stethoscope,
    title: 'Tratamento Periodontal',
    description: 'Combate e prevenção de doenças gengivais com técnicas não-cirúrgicas e cirúrgicas avançadas.',
  },
  {
    icon: Sparkles,
    title: 'Estética Gengival',
    description: 'Harmonização do sorriso através de procedimentos que melhoram o contorno e aparência das gengivas.',
  },
  {
    icon: Scissors,
    title: 'Cirurgia Plástica Periodontal',
    description: 'Aumento de coroa clínica com finalidade estética e funcional.',
  },
  {
    icon: Smile,
    title: 'Manutenção Preventiva',
    description: 'Programa de acompanhamento personalizado para garantir a saúde periodontal a longo prazo.',
  },
];

export default function Services() {
  const { ref: headerRef, isVisible: headerVisible } = useScrollAnimation({ threshold: 0.1 });
  const { ref: cardsRef, isVisible: cardsVisible } = useScrollAnimation({ threshold: 0.1 });
  const { ref: ctaRef, isVisible: ctaVisible } = useScrollAnimation({ threshold: 0.1 });
  
  return (
    <section id="servicos" className="py-12 md:py-20 lg:py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6">
        <div 
          ref={headerRef as React.RefObject<HTMLDivElement>}
          className={`text-center mb-8 md:mb-12 lg:mb-16 space-y-2 md:space-y-4 transition-all duration-700 ease-out ${
            headerVisible ? 'scroll-visible' : 'scroll-hidden'
          }`}
        >
          <h2 className="text-3xl md:text-4xl font-light text-gray-800">
            Serviços Especializados
          </h2>
          <p className="text-sm md:text-base text-gray-600 max-w-2xl mx-auto">
            Tratamentos completos em Periodontia para garantir a saúde e
            beleza do seu sorriso
          </p>
        </div>

        <div 
          ref={cardsRef as React.RefObject<HTMLDivElement>}
          className={`grid md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 lg:gap-8 stagger-children transition-all duration-700 ease-out ${
            cardsVisible ? 'scroll-visible' : 'scroll-hidden'
          }`}
        >
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-gray-50 to-peach-50 rounded-xl md:rounded-2xl p-6 md:p-8 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1"
            >
              <div className="w-12 h-12 md:w-16 md:h-16 rounded-xl md:rounded-2xl bg-gradient-to-br from-peach-400 to-peach-500 flex items-center justify-center mb-4 md:mb-6">
                <service.icon className="text-gray-900" size={28} />
              </div>
              <h3 className="text-lg md:text-xl font-medium text-gray-800 mb-2 md:mb-3">
                {service.title}
              </h3>
              <p className="text-sm md:text-base text-gray-600 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>

        <div 
          ref={ctaRef as React.RefObject<HTMLDivElement>}
          className={`mt-8 md:mt-12 lg:mt-16 bg-gradient-to-br from-peach-50 to-gray-50 rounded-2xl md:rounded-3xl p-6 md:p-8 lg:p-12 shadow-xl border-2 border-peach-100 transition-all duration-700 ease-out ${
            ctaVisible ? 'scroll-visible scroll-scale' : 'scroll-hidden'
          }`}
        >
          <div className="grid md:grid-cols-2 gap-6 md:gap-8 items-center">
            <div className="space-y-4 md:space-y-6">
              <div>
                <h3 className="text-2xl md:text-3xl font-light text-gray-800 mb-2 md:mb-3">
                  Por que a Periodontia é essencial?
                </h3>
                <p className="text-peach-600 font-medium text-base md:text-lg mb-4 md:mb-6">
                  A base de um sorriso saudável e duradouro
                </p>
              </div>

              <div className="space-y-3 md:space-y-4 text-gray-700">
                <p className="leading-relaxed text-sm md:text-base">
                  A Periodontia cuida das estruturas que sustentam seus dentes - 
                  <span className="font-semibold text-gray-800"> gengivas, ossos e ligamentos</span>. 
                  Essas estruturas são a fundação do seu sorriso e da sua saúde bucal.
                </p>

                {/* Badges/Benefits */}
                <div className="grid grid-cols-1 gap-2.5 md:gap-3 py-3 md:py-4">
                  <div className="flex items-start gap-2.5 md:gap-3 bg-white/80 rounded-lg md:rounded-xl p-3 md:p-4 shadow-sm border border-peach-100">
                    <div className="w-9 h-9 md:w-10 md:h-10 rounded-full bg-peach-100 flex items-center justify-center flex-shrink-0">
                      <Shield className="text-peach-500" size={18} />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-800 text-xs md:text-sm mb-0.5 md:mb-1">Previne Perda Dentária</h4>
                      <p className="text-gray-600 text-xs leading-relaxed">
                        Doenças periodontais são a principal causa de perda de dentes em adultos
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5 md:gap-3 bg-white/80 rounded-lg md:rounded-xl p-3 md:p-4 shadow-sm border border-peach-100">
                    <div className="w-9 h-9 md:w-10 md:h-10 rounded-full bg-peach-100 flex items-center justify-center flex-shrink-0">
                      <CheckCircle className="text-peach-500" size={18} />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-800 text-xs md:text-sm mb-0.5 md:mb-1">Protege Saúde Geral</h4>
                      <p className="text-gray-600 text-xs leading-relaxed">
                        Problemas periodontais podem afetar coração, diabetes e outras condições
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5 md:gap-3 bg-white/80 rounded-lg md:rounded-xl p-3 md:p-4 shadow-sm border border-peach-100">
                    <div className="w-9 h-9 md:w-10 md:h-10 rounded-full bg-peach-100 flex items-center justify-center flex-shrink-0">
                      <Award className="text-peach-500" size={18} />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-800 text-xs md:text-sm mb-0.5 md:mb-1">Garante Sorriso Bonito</h4>
                      <p className="text-gray-600 text-xs leading-relaxed">
                        Gengivas saudáveis são essenciais para a estética e harmonia do sorriso
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-r from-peach-50 to-peach-100 rounded-lg md:rounded-xl p-3 md:p-4 border-l-4 border-peach-400">
                  <p className="text-gray-800 text-xs md:text-sm leading-relaxed font-medium">
                    <span className="text-peach-600 font-bold">💡 Importante:</span> O acompanhamento 
                    periodontal regular identifica problemas antes que se tornem graves, economizando 
                    tempo, dinheiro e preservando seus dentes naturais.
                  </p>
                </div>
              </div>
                
              <div className="pt-3 md:pt-4">
                <WhatsAppCTA size="medium" text="Agende sua Avaliação" />
              </div>
            </div>
            <div className="relative order-first md:order-last">
              <img
                src="/periodontia/atendendo.png"
                alt="Dra. Vanessa atendendo paciente"
                className="w-full h-full object-cover aspect-square rounded-xl md:rounded-2xl shadow-xl"
              />
              <div className="absolute -bottom-3 -right-3 md:-bottom-4 md:-right-4 bg-white rounded-xl md:rounded-2xl p-3 md:p-4 shadow-xl border-2 border-peach-200">
                <div className="text-center">
                  <div className="text-2xl md:text-3xl font-bold text-peach-500">15+</div>
                  <div className="text-xs text-gray-600 font-medium">Anos de<br/>Experiência</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
