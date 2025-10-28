'use client';

import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import WhatsAppCTA from './WhatsAppCTA';
import { useScrollAnimation } from '@/hooks/use-scroll-animation';

const faqs = [
  {
    question: 'O que é um implante dentário?',
    answer: 'É um pino de titânio inserido no osso maxilar ou mandibular que serve como raiz artificial para sustentar uma prótese (coroa, ponte ou dentadura). O titânio se integra ao osso, criando uma base sólida e duradoura.',
  },
  {
    question: 'O procedimento dói?',
    answer: 'A cirurgia é feita com anestesia local, tornando o procedimento indolor. Após o efeito da anestesia, pode haver um leve desconforto, facilmente controlado com medicação prescrita pelo dentista.',
  },
  {
    question: 'Quanto tempo dura um implante?',
    answer: 'Com higiene adequada e acompanhamento regular, os implantes podem durar décadas ou até toda a vida. Estudos mostram taxas de sucesso superiores a 95% em longo prazo.',
  },
  {
    question: 'Quanto tempo demora o tratamento?',
    answer: 'O tempo varia de acordo com cada caso. Em média, o processo completo leva de 3 a 6 meses, incluindo o período de osseointegração. Em alguns casos, é possível fazer carga imediata com prótese provisória no mesmo dia.',
  },
  {
    question: 'Qualquer pessoa pode fazer implante?',
    answer: 'A maioria das pessoas pode receber implantes, mas é necessária uma avaliação completa. Condições como diabetes não controlada, tabagismo intenso ou falta de osso podem requerer cuidados especiais ou procedimentos adicionais como enxerto ósseo.',
  },
  {
    question: 'O que é osseointegração?',
    answer: 'É o processo natural em que o osso se integra ao implante de titânio, geralmente levando de 3 a 6 meses. Durante esse período, o implante se torna uma parte sólida e estável da estrutura óssea.',
  },
  {
    question: 'Posso colocar dente no mesmo dia da cirurgia?',
    answer: 'Sim, em casos selecionados é possível fazer carga imediata, onde uma prótese provisória é instalada no mesmo dia. A viabilidade depende da qualidade óssea e estabilidade do implante.',
  },
  {
    question: 'O que fazer se não tenho osso suficiente?',
    answer: 'Existem técnicas de enxerto ósseo e regeneração que permitem criar volume ósseo adequado para receber implantes. O procedimento é seguro e tem alta taxa de sucesso.',
  },
  {
    question: 'Implante rejeita?',
    answer: 'O titânio é biocompatível e não causa rejeição. Porém, em raros casos (menos de 5%), pode ocorrer falha na osseointegração devido a fatores como infecção, tabagismo ou sobrecarga prematura.',
  },
  {
    question: 'Como é a manutenção dos implantes?',
    answer: 'A higiene é semelhante aos dentes naturais: escovação adequada, uso de fio dental e consultas regulares ao dentista. Limpezas profissionais periódicas são essenciais para a longevidade dos implantes.',
  },
  {
    question: 'Posso fazer vários implantes de uma vez?',
    answer: 'Sim, é possível colocar múltiplos implantes em uma única cirurgia, inclusive reabilitar arcadas completas. O planejamento adequado garante eficiência e conforto durante o procedimento.',
  },
];

export default function FAQ() {
  const { ref: headerRef, isVisible: headerVisible } = useScrollAnimation({ threshold: 0.1 });
  const { ref: faqsRef, isVisible: faqsVisible } = useScrollAnimation({ threshold: 0.1 });

  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="min-h-screen flex flex-col justify-center py-12 md:py-20 lg:py-24 bg-[#F5F5F5]">
        <div className="container mx-auto px-4 sm:px-6">
        <div 
          ref={headerRef as React.RefObject<HTMLDivElement>}
          className={`text-center mb-8 md:mb-12 lg:mb-16 space-y-2 md:space-y-4 ${headerVisible ? 'scroll-visible' : 'scroll-hidden'}`}
        >
          <h2 className="text-3xl md:text-4xl font-light text-gray-900 drop-shadow-md" style={{ textShadow: '2px 2px 4px rgba(255, 255, 255, 0.8)' }}>
            Perguntas Frequentes
          </h2>
          <p className="text-sm md:text-base text-gray-800 max-w-2xl mx-auto font-medium drop-shadow-sm" style={{ textShadow: '1px 1px 2px rgba(255, 255, 255, 0.6)' }}>
            Tire suas dúvidas sobre Implantodontia e reabilitação oral
          </p>
        </div>

        <div 
          ref={faqsRef as React.RefObject<HTMLDivElement>}
          className={`max-w-3xl mx-auto space-y-3 md:space-y-4 ${faqsVisible ? 'stagger-children' : ''}`}
        >
          {faqs.map((faq, index) => (
            <div
              key={index}
              className={`bg-white/95 backdrop-blur-sm rounded-xl md:rounded-2xl overflow-hidden shadow-lg hover:shadow-xl border border-white/30 ${faqsVisible ? 'scroll-visible' : 'scroll-hidden'}`}
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-5 py-4 md:px-8 md:py-6 flex items-center justify-between text-left hover:bg-white transition-colors"
              >
                <span className="text-base md:text-lg font-medium text-gray-800 pr-4 md:pr-8">
                  {faq.question}
                </span>
                <div className="flex-shrink-0 w-7 h-7 md:w-8 md:h-8 rounded-full bg-[#2e679a]/20 flex items-center justify-center">
                  {openIndex === index ? (
                    <Minus className="text-[#2e679a]" size={18} />
                  ) : (
                    <Plus className="text-[#2e679a]" size={18} />
                  )}
                </div>
              </button>

              <div
                className={`overflow-hidden transition-all duration-300 ease-in-out ${
                  openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <div className="px-5 pb-4 md:px-8 md:pb-6 text-gray-700 leading-relaxed text-sm md:text-base">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 md:mt-10 lg:mt-12 flex justify-center">
          <div className="max-w-sm w-full text-center">
            <p className="text-gray-800 text-base md:text-lg mb-3 md:mb-4 font-semibold drop-shadow-sm" style={{ textShadow: '1px 1px 2px rgba(255, 255, 255, 0.6)' }}>
              Não encontrou a resposta que procurava?
            </p>
            <div className="flex justify-center">
              <WhatsAppCTA size="medium" text="Fale Conosco" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
