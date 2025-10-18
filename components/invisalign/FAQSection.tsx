"use client";

import React, { useState, useEffect, useRef } from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { HelpCircle } from 'lucide-react';

const FAQSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  // Intersection Observer for animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -100px 0px' }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const handleWhatsAppClick = () => {
    const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '5511999999999';
    const message = "Olá! Tenho algumas dúvidas sobre o tratamento Invisalign, podem me ajudar?";
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  const faqs = [
    {
      question: "Quanto tempo dura o tratamento com Invisalign?",
      answer: "O tempo de tratamento varia de acordo com a complexidade do caso, mas geralmente fica entre 6 a 18 meses. Durante a consulta de avaliação, Dr. Eduardo fará uma análise detalhada e apresentará o tempo estimado para o seu caso específico."
    },
    {
      question: "O Invisalign funciona para todos os casos ortodônticos?",
      answer: "O Invisalign é eficaz para a maioria dos casos ortodônticos, incluindo dentes tortos, espaçados, apinhados e problemas de mordida. Durante a avaliação inicial, Dr. Eduardo determinará se o Invisalign é a melhor opção para o seu caso específico."
    },
    {
      question: "Como é o processo de avaliação inicial?",
      answer: "A avaliação inicial inclui: exame clínico completo, análise do histórico odontológico, simulação digital 3D do resultado final e elaboração do plano de tratamento personalizado."
    },
    {
      question: "Qual o valor do tratamento Invisalign?",
      answer: "O investimento varia conforme a complexidade do caso e duração do tratamento. Oferecemos diferentes formas de pagamento e parcelamento para tornar o tratamento acessível. Na consulta, você receberá um orçamento detalhado e personalizado."
    },
    {
      question: "O tratamento com Invisalign causa dor ou desconforto?",
      answer: "O Invisalign é muito mais confortável que os aparelhos tradicionais. Você pode sentir uma leve pressão nos primeiros dias de cada novo alinhador, o que é normal e indica que o tratamento está funcionando. Essa sensação diminui rapidamente."
    },
    {
      question: "Quantas horas por dia preciso usar os alinhadores?",
      answer: "Para obter os melhores resultados, recomendamos usar os alinhadores por 20-22 horas por dia, removendo apenas para comer, beber (exceto água), escovar os dentes e usar fio dental."
    },
    {
      question: "Com que frequência preciso trocar os alinhadores?",
      answer: "Normalmente, os alinhadores são trocados a cada 1-2 semanas, conforme orientação do Dr. Eduardo. Cada novo par de alinhadores move gradualmente os dentes para a posição ideal."
    },
    {
      question: "Posso comer e beber normalmente durante o tratamento?",
      answer: "Sim! Uma das grandes vantagens do Invisalign é que você remove os alinhadores para comer e beber. Não há restrições alimentares como nos aparelhos tradicionais. Apenas lembre-se de escovar os dentes antes de recolocar os alinhadores."
    }
  ];

  return (
    <section ref={sectionRef} id="faq" className="py-12 sm:py-16 lg:py-24 bg-gradient-to-br from-gray-50 via-white to-gray-100 relative overflow-hidden">
      {/* Partículas CSS */}
      <div className="absolute inset-0 pointer-events-none z-0">
        {/* Partículas que se movem horizontalmente */}
        {Array.from({ length: 12 }, (_, i) => (
          <div
            key={`horizontal-${i}`}
            className="absolute w-4 h-4 bg-[#115DA8] rounded-full opacity-15 blur-sm"
            style={{
              top: `${Math.random() * 100}%`,
              left: '-30px',
              animation: `moveHorizontal ${8 + Math.random() * 6}s linear infinite`,
              animationDelay: `${Math.random() * 10}s`,
            }}
          />
        ))}
        
        {/* Partículas que se movem da direita para esquerda */}
        {Array.from({ length: 12 }, (_, i) => (
          <div
            key={`reverse-${i}`}
            className="absolute w-3 h-3 bg-[#29ABE0] rounded-full opacity-12 blur-sm"
            style={{
              top: `${Math.random() * 100}%`,
              right: '-30px',
              animation: `moveReverse ${10 + Math.random() * 8}s linear infinite`,
              animationDelay: `${Math.random() * 12}s`,
            }}
          />
        ))}
        
        {/* Partículas maiores e mais difusas */}
        {Array.from({ length: 8 }, (_, i) => (
          <div
            key={`large-${i}`}
            className="absolute w-6 h-6 bg-[#29ABE0] rounded-full opacity-8 blur-md"
            style={{
              top: `${Math.random() * 100}%`,
              left: '-40px',
              animation: `moveHorizontal ${12 + Math.random() * 8}s linear infinite`,
              animationDelay: `${Math.random() * 15}s`,
            }}
          />
        ))}
      </div>

      {/* Background Elements */}
      <div className="absolute top-10 right-10 w-72 h-72 bg-gradient-to-br from-[#29ABE0]/5 to-[#115DA8]/5 rounded-full blur-3xl z-0"></div>
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-gradient-to-tr from-[#0aabe0]/5 to-transparent rounded-full blur-3xl z-0"></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        <div className="max-w-4xl mx-auto">
          {/* Header - Mobile Optimized */}
          <div className={`text-center mb-12 sm:mb-16 lg:mb-20 transition-all duration-1000 ${
            isVisible 
              ? 'opacity-100 translate-y-0' 
              : 'opacity-0 translate-y-8'
          }`} style={{ transitionDelay: '200ms' }}>
            <div className="inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-[#29ABE0] to-[#115DA8] rounded-2xl sm:rounded-3xl mb-4 sm:mb-6 shadow-xl lg:shadow-2xl">
              <HelpCircle className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-5xl font-bold text-gray-800 mb-4 sm:mb-6 leading-tight px-2 sm:px-0">
              Perguntas Frequentes sobre
              <br />
              <span className="text-[#29ABE0]">Invis</span><span className="text-[#115DA8]">align</span>
            </h2>
            <p className="text-base sm:text-lg lg:text-xl text-gray-600 leading-relaxed max-w-2xl lg:max-w-3xl mx-auto px-4 sm:px-2 lg:px-0">
              Tire todas as suas dúvidas sobre o tratamento com alinhadores invisíveis e descubra como transformar seu sorriso.
            </p>
            <div className="w-20 sm:w-24 h-1 bg-gradient-to-r from-[#29ABE0] to-[#115DA8] mx-auto mt-4 sm:mt-6 rounded-full"></div>
          </div>

          {/* FAQ Accordion - Mobile Optimized */}
          <div className={`mb-12 sm:mb-16 transition-all duration-1000 ${
            isVisible 
              ? 'opacity-100 translate-y-0' 
              : 'opacity-0 translate-y-8'
          }`} style={{ transitionDelay: '600ms' }}>
            <Accordion type="single" collapsible className="space-y-4 sm:space-y-6">
              {faqs.map((faq, index) => (
                <AccordionItem 
                  key={index} 
                  value={`item-${index}`}
                  className={`bg-white/80 backdrop-blur-sm rounded-2xl lg:rounded-3xl border-none shadow-lg hover:shadow-xl lg:hover:shadow-2xl transition-all duration-1000 transform hover:-translate-y-1 border border-gray-100 hover:border-[#29ABE0]/30 group overflow-hidden ${
                    isVisible 
                      ? 'opacity-100 translate-y-0' 
                      : 'opacity-0 translate-y-8'
                  }`} 
                  style={{ transitionDelay: `${800 + (index * 150)}ms` }}
                >
                  <AccordionTrigger className="px-4 sm:px-6 lg:px-8 py-4 sm:py-5 lg:py-6 text-left font-bold text-gray-800 hover:text-[#115DA8] transition-colors duration-300 [&[data-state=open]]:text-[#29ABE0] text-base sm:text-lg group-hover:px-5 sm:group-hover:px-7 lg:group-hover:px-10">
                    <div className="flex items-center">
                      <div className="w-2 h-2 bg-gradient-to-r from-[#29ABE0] to-[#115DA8] rounded-full mr-3 sm:mr-4 group-hover:scale-150 transition-transform duration-300 flex-shrink-0"></div>
                      <span className="text-left leading-tight">{faq.question}</span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="px-4 sm:px-6 lg:px-8 pb-4 sm:pb-6 lg:pb-8 text-gray-600 leading-relaxed text-sm sm:text-base lg:text-lg">
                    <div className="border-l-4 border-gradient-to-b from-[#29ABE0] to-[#115DA8] pl-4 sm:pl-6 ml-3 sm:ml-6">
                      {faq.answer}
                    </div>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>

          {/* CTA Section - Mobile Optimized */}
          <div className={`text-center bg-white/90 backdrop-blur-sm rounded-2xl sm:rounded-[2.5rem] lg:rounded-[3rem] p-6 sm:p-8 lg:p-12 shadow-xl lg:shadow-2xl border border-gray-100 hover:border-[#29ABE0]/30 transition-all duration-1000 transform hover:-translate-y-1 lg:hover:-translate-y-2 relative overflow-hidden ${
            isVisible 
              ? 'opacity-100 translate-y-0' 
              : 'opacity-0 translate-y-8'
          }`} style={{ transitionDelay: '1600ms' }}>
            {/* Background Gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#29ABE0]/5 via-transparent to-[#115DA8]/5 opacity-0 hover:opacity-100 transition-opacity duration-500"></div>
            
            <div className="relative z-10">
              <h3 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-3 sm:mb-4">
                Ainda tem dúvidas?
              </h3>
              <p className="text-gray-600 mb-6 sm:mb-8 text-base sm:text-lg lg:text-xl leading-relaxed max-w-xl lg:max-w-2xl mx-auto px-2 sm:px-0">
                Dr. Eduardo está pronto para esclarecer todas as suas questões em uma consulta personalizada.
              </p>
              <div className="relative inline-block w-full sm:w-auto max-w-sm sm:max-w-none">
                <Button 
                  onClick={handleWhatsAppClick}
                  className="relative w-full sm:w-auto bg-gradient-to-r from-[#25D366] to-[#128C7E] hover:from-[#1DB954] hover:to-[#0F7B6C] text-white font-bold px-6 sm:px-8 lg:px-12 py-4 sm:py-5 lg:py-6 rounded-2xl lg:rounded-3xl text-lg sm:text-xl shadow-xl hover:shadow-2xl hover:shadow-[#25D366]/40 transition-all duration-300 group transform hover:scale-105 hover:-translate-y-1 lg:hover:-translate-y-2 border border-[#25D366]/20 hover:border-[#25D366]/40 overflow-hidden min-h-[56px] sm:min-h-[60px]"
                >
                  {/* Animated Background Shimmer */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out"></div>
                  
                  {/* Content */}
                  <div className="relative z-10 flex items-center justify-center">
                    {/* WhatsApp Icon SVG */}
                    <svg 
                      className="w-5 h-5 sm:w-6 sm:h-6 mr-3 sm:mr-4 group-hover:scale-125 group-hover:-rotate-6 transition-all duration-300 drop-shadow-lg flex-shrink-0" 
                      fill="currentColor" 
                      viewBox="0 0 24 24"
                    >
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893A11.821 11.821 0 0020.531 3.488"/>
                    </svg>
                    <span className="font-bold tracking-wide text-shadow-sm">
                      <span className="block sm:hidden">Tirar Dúvidas</span>
                      <span className="hidden sm:block">Tirar Dúvidas no WhatsApp</span>
                    </span>
                  </div>

                  {/* Glowing Border Effect */}
                  <div className="absolute inset-0 rounded-2xl lg:rounded-3xl bg-gradient-to-r from-[#25D366] to-[#128C7E] opacity-0 group-hover:opacity-20 blur-md transition-opacity duration-300 -z-10"></div>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
