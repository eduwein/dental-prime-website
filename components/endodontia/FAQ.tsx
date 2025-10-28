'use client';

import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import WhatsAppCTA from './WhatsAppCTA';
import { useScrollAnimation } from '@/hooks/use-scroll-animation';

const faqs = [
  {
    question: 'O que é tratamento de canal (Endodontia)?',
    answer: 'É o procedimento que remove a polpa inflamada ou infectada do interior do dente, limpa e desinfeta os canais, e depois os sela. O objetivo é salvar o dente e eliminar a dor, evitando a necessidade de extração.',
  },
  {
    question: 'Quando preciso fazer tratamento de canal?',
    answer: 'Quando você tem dor espontânea e pulsátil, sensibilidade prolongada ao frio (mais de 30 segundos), dor ao deitar, sensação de dente "crescido", ou uma fístula (bolinha) na gengiva. Esses são sinais de pulpite irreversível ou necrose.',
  },
  {
    question: 'O tratamento de canal dói?',
    answer: 'Não! Com anestesia moderna e técnicas atuais, o procedimento é indolor. Na verdade, o tratamento é a solução para acabar com a dor que você já sente. O isolamento com lençol de borracha garante seu conforto durante todo o processo.',
  },
  {
    question: 'O que é uma fístula e por que ela aparece?',
    answer: 'A fístula é uma "bolinha" ou "espinha" que aparece na gengiva e geralmente faz a dor desaparecer temporariamente. Isso significa que o nervo morreu (necrose) e a infecção está drenando pus. É um sinal de que você precisa urgentemente de tratamento de canal para salvar o dente.',
  },
  {
    question: 'Por que a dor piora quando deito?',
    answer: 'Ao deitar, aumenta a pressão sanguínea na cabeça, o que intensifica a dor causada pela inflamação da polpa. Isso é um sinal clássico de pulpite irreversível e indica necessidade de tratamento de canal.',
  },
  {
    question: 'Quanto tempo dura o tratamento de canal?',
    answer: 'Depende da complexidade do caso, mas geralmente é realizado em 1 a 3 sessões. Com a instrumentação rotatória moderna e tecnologia como o localizador apical eletrônico, o tratamento é muito mais rápido e preciso.',
  },
  {
    question: 'O que é instrumentação rotatória?',
    answer: 'É uma tecnologia moderna que utiliza limas de Níquel-Titânio acopladas a um motor elétrico. Ela torna a limpeza e desinfecção dos canais muito mais rápida, eficaz e segura do que os métodos manuais antigos.',
  },
  {
    question: 'Depois do tratamento, posso perder o dente?',
    answer: 'Não! O tratamento de canal bem executado tem alta taxa de sucesso. Após o tratamento, é importante proteger o dente com uma restauração ou coroa adequada. O dente tratado pode durar a vida toda com os cuidados corretos.',
  },
  {
    question: 'Posso tomar remédio em vez de fazer o tratamento?',
    answer: 'Não. Antibióticos e analgésicos podem aliviar temporariamente, mas NÃO curam a inflamação ou infecção da polpa. Somente o tratamento de canal remove a causa do problema e salva o dente.',
  },
  {
    question: 'O que devo fazer imediatamente se estou com dor forte?',
    answer: 'Limpe a área com água morna e fio dental, aplique gelo externo (nunca calor), tome seu analgésico habitual seguindo a bula, e agende uma consulta de urgência imediatamente. Não espere a dor piorar!',
  },
  {
    question: 'O que é retratamento de canal?',
    answer: 'É quando um canal já tratado apresenta infecção ou dor novamente. Fazemos a remoção do material antigo, nova limpeza, desinfecção e selamento. Com técnicas modernas, o retratamento tem excelente taxa de sucesso.',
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
          className={`text-center mb-8 md:mb-12 lg:mb-16 space-y-2 md:space-y-4 ${headerVisible ? 'scroll-visible' : 'scroll-hidden'}`}
        >
          <h2 className="text-3xl md:text-4xl font-light text-gray-900 drop-shadow-md" style={{ textShadow: '2px 2px 4px rgba(255, 255, 255, 0.8)' }}>
            Perguntas Frequentes
          </h2>
          <p className="text-sm md:text-base text-gray-800 max-w-2xl mx-auto font-medium drop-shadow-sm" style={{ textShadow: '1px 1px 2px rgba(255, 255, 255, 0.6)' }}>
            Tire suas dúvidas sobre Endodontia, tratamento de canal e dor de dente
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
