"use client";

import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";

const FAQ = () => {
  const { ref: sectionRef, isVisible } = useScrollAnimation({ threshold: 0.1 });
  const { ref: accordionRef, isVisible: accordionVisible } = useScrollAnimation({ threshold: 0.1 });
  const { ref: ctaRef, isVisible: ctaVisible } = useScrollAnimation({ threshold: 0.1 });
  const faqs = [
    {
      question: "Como escolher uma boa clínica odontológica?",
      answer: "Uma boa clínica odontológica deve ter dentistas especializados, tecnologia moderna, ambiente higienizado e atendimento personalizado. A Dental Prime reúne todos esses requisitos, oferecendo tratamentos completos com dentistas experientes e tecnologia digital de ponta."
    },
    {
      question: "Qual a diferença entre um dentista geral e um especialista?",
      answer: "O dentista geral cuida da saúde bucal de forma ampla, enquanto especialistas focam em áreas específicas como ortodontia, implantes ou estética. Nossa clínica odontológica conta com dentistas especialistas em todas as áreas para um atendimento completo."
    },
    {
      question: "Com que frequência devo visitar o dentista?",
      answer: "Recomendamos visitar o dentista a cada 6 meses para check-ups preventivos e limpeza. Em nossa clínica odontológica, te avisamos por whatsapp quando é hora de voltar."
    },
    {
      question: "A clínica odontológica Dental Prime aceita convênio?",
      answer: "Nossa clínica odontológica oferece um atendimento 100% particular, com foco em qualidade, conforto e exclusividade. Cada paciente recebe atenção personalizada e tratamentos planejados sob medida."
    },
    {
      question: "Os tratamentos com o dentista são dolorosos?",
      answer: "Na nossa clínica odontológica, utilizamos as técnicas mais modernas e minimamente invasivas. Nossos dentistas são treinados para proporcionar o máximo conforto, com anestesia quando necessário, tornando os procedimentos praticamente indolores."
    },
    {
      question: "Como agendar uma consulta com o dentista?",
      answer: "Agendar na nossa clínica odontológica é muito simples! Clique no botão de WhatsApp ou ligue para nosso telefone. Nossa equipe agendará sua consulta com o dentista especialista mais adequado para suas necessidades."
    }
  ];

  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '5511999999999';

  const handleWhatsAppClick = () => {
    const message = encodeURIComponent("Olá! Não encontrei minha resposta no FAQ. Gostaria de tirar uma dúvida.");
    window.open(`https://wa.me/${whatsappNumber}?text=${message}`, "_blank");
  };

  return (
    <section 
      ref={sectionRef as React.RefObject<HTMLElement>}
      className="py-12 sm:py-16 md:py-20 px-4 bg-gray-50 w-full overflow-hidden"
    >
      <div className="container mx-auto max-w-4xl w-full">
        <div className={`text-center mb-8 sm:mb-12 md:mb-16 w-full scroll-hidden ${isVisible ? 'scroll-visible' : ''}`}>
          <h2 className="text-[clamp(1.75rem,6vw,3rem)] font-bold text-primary mb-3 sm:mb-4 leading-tight">
            Dúvidas Frequentes
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground px-2">
            Encontre respostas para as perguntas mais comuns
          </p>
        </div>
        
        <Accordion 
          ref={accordionRef as React.RefObject<HTMLDivElement>}
          type="single" 
          collapsible 
          className={`space-y-3 sm:space-y-4 mb-8 sm:mb-10 md:mb-12 w-full ${accordionVisible ? 'stagger-children' : ''}`}
        >
          {faqs.map((faq, index) => (
            <AccordionItem 
              key={index} 
              value={`item-${index}`}
              className={`border border-border rounded-lg px-3 sm:px-4 md:px-6 w-full transition-all duration-700 ease-out ${accordionVisible ? 'scroll-visible' : 'scroll-hidden'}`}
            >
              <AccordionTrigger className="text-left font-semibold text-foreground hover:text-secondary transition-colors text-sm sm:text-base py-3 sm:py-4">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground pt-2 text-xs sm:text-sm md:text-base leading-relaxed">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
        
        <div 
          ref={ctaRef as React.RefObject<HTMLDivElement>}
          className={`text-center bg-muted rounded-xl sm:rounded-2xl p-5 sm:p-6 md:p-8 w-full transition-all duration-700 ease-out ${
            ctaVisible ? 'scroll-visible scroll-scale' : 'scroll-hidden'
          }`}
        >
          <p className="text-lg sm:text-xl font-bold text-foreground mb-3 sm:mb-4 leading-tight">
            Não encontrou sua resposta?
          </p>
          <p className="text-sm sm:text-base text-muted-foreground mb-5 sm:mb-6 px-2">
            Pergunte no WhatsApp e responderemos rapidamente!
          </p>
          <Button 
            variant="whatsapp" 
            size="lg"
            onClick={handleWhatsAppClick}
            className="w-full sm:w-auto sm:min-w-[240px] h-12 md:h-14"
          >
            <WhatsAppIcon className="h-4 w-4 sm:h-5 sm:w-5 flex-shrink-0" />
            Perguntar no WhatsApp
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
