'use client';

import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import WhatsAppCTA from './WhatsAppCTA';
import { useScrollAnimation } from '@/hooks/use-scroll-animation';

const faqs = [
  {
    question: 'O que é doença periodontal?',
    answer: 'É uma inflamação que atinge as gengivas e os tecidos que sustentam os dentes. Começa geralmente com sangramento gengival (gengivite) e, se não tratada, pode evoluir para periodontite, afetando o osso de sustentação.',
  },
  {
    question: 'Qual a diferença entre gengivite e periodontite?',
    answer: 'A gengivite é a fase inicial, com inflamação apenas na gengiva e reversível. A periodontite é mais grave, pois atinge também o osso e pode levar à mobilidade e à perda dentária.',
  },
  {
    question: 'Por que meus dentes estão ficando moles ou separados?',
    answer: 'Na periodontite, ocorre perda do osso que sustenta os dentes. Isso faz com que eles se movam, abram espaços ou fiquem moles. O tratamento periodontal ajuda a estabilizar essa perda.',
  },
  {
    question: 'Mau hálito pode ser sinal de doença na gengiva?',
    answer: 'Sim. O mau hálito persistente geralmente vem do acúmulo de bactérias nas bolsas gengivais. O tratamento da doença periodontal costuma melhorar muito o hálito.',
  },
  {
    question: 'Gengiva sangrando é normal?',
    answer: 'Não. O sangramento é sinal de inflamação e precisa de avaliação odontológica. Evitar a escovação por causa do sangramento só agrava a situação.',
  },
  {
    question: 'O tratamento dói? Precisa de anestesia?',
    answer: 'A raspagem é indolor na maioria dos casos. Quando necessário, usamos anestesia local para proporcionar conforto durante o procedimento.',
  },
  {
    question: 'Vou perder meus dentes mesmo depois do tratamento?',
    answer: 'Não. Quando tratada a tempo, a doença periodontal pode ser estabilizada, preservando os dentes. O risco de perda aumenta quando o diagnóstico é tardio ou não há manutenção.',
  },
  {
    question: 'O cigarro ou diabetes pioram a doença?',
    answer: 'Sim. O cigarro reduz a defesa da gengiva e acelera a perda óssea. O diabetes não controlado aumenta a inflamação e dificulta a cicatrização.',
  },
  {
    question: 'Depois do tratamento, vou precisar voltar sempre?',
    answer: 'Sim. O acompanhamento periódico, geralmente a cada 3–4 meses, é fundamental para manter a gengiva saudável e evitar que a doença retorne.',
  },
  {
    question: 'Tem algum remédio ou antibiótico que pode tratar essa inflamação na gengiva?',
    answer: 'Não. O tratamento é feito com remoção da placa e do tártaro. Em casos específicos, o dentista pode prescrever antibióticos como complemento, mas eles não substituem a raspagem.',
  },
  {
    question: 'Existe pasta ou enxaguante que cure a doença?',
    answer: 'Não. Eles ajudam a controlar a inflamação, mas não curam nem substituem o tratamento profissional.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const { ref: headerRef, isVisible: headerVisible } = useScrollAnimation({ threshold: 0.1 });
  const { ref: faqsRef, isVisible: faqsVisible } = useScrollAnimation({ threshold: 0.1 });

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="min-h-screen flex flex-col justify-center py-12 md:py-20 lg:py-24" style={{ backgroundColor: '#e3d0c9' }}>
        <div className="container mx-auto px-4 sm:px-6">
        <div 
          ref={headerRef as React.RefObject<HTMLDivElement>}
          className={`text-center mb-8 md:mb-12 lg:mb-16 space-y-2 md:space-y-4 transition-all duration-700 ease-out ${
            headerVisible ? 'scroll-visible' : 'scroll-hidden'
          }`}
        >
          <h2 className="text-3xl md:text-4xl font-light text-gray-900 drop-shadow-md" style={{ textShadow: '2px 2px 4px rgba(255, 255, 255, 0.8)' }}>
            Perguntas Frequentes
          </h2>
          <p className="text-sm md:text-base text-gray-800 max-w-2xl mx-auto font-medium drop-shadow-sm" style={{ textShadow: '1px 1px 2px rgba(255, 255, 255, 0.6)' }}>
            Tire suas dúvidas sobre Periodontia e cuidados com a saúde bucal
          </p>
        </div>

        <div 
          ref={faqsRef as React.RefObject<HTMLDivElement>}
          className={`max-w-3xl mx-auto space-y-3 md:space-y-4 stagger-children transition-all duration-700 ease-out ${
            faqsVisible ? 'scroll-visible' : 'scroll-hidden'
          }`}
        >
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white/95 backdrop-blur-sm rounded-xl md:rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all border border-white/30"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-5 py-4 md:px-8 md:py-6 flex items-center justify-between text-left hover:bg-white transition-colors"
              >
                <span className="text-base md:text-lg font-medium text-gray-800 pr-4 md:pr-8">
                  {faq.question}
                </span>
                <div className="flex-shrink-0 w-7 h-7 md:w-8 md:h-8 rounded-full bg-peach-100 flex items-center justify-center">
                  {openIndex === index ? (
                    <Minus className="text-peach-400" size={18} />
                  ) : (
                    <Plus className="text-peach-400" size={18} />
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
