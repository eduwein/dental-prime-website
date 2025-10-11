"use client";

import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";

const FAQ = () => {
  const faqs = [
    {
      question: "Quanto custa uma consulta na Dental Prime?",
      answer: "A primeira consulta de avaliação é totalmente gratuita! Durante essa visita, nossos especialistas farão uma análise completa e apresentarão o melhor plano de tratamento para você, com valores transparentes e formas de pagamento flexíveis."
    },
    {
      question: "Vocês aceitam convênio odontológico?",
      answer: "Sim! Trabalhamos com os principais convênios odontológicos do mercado. Entre em contato pelo WhatsApp para verificar se aceitamos o seu plano específico."
    },
    {
      question: "Quanto tempo leva um tratamento completo?",
      answer: "O tempo varia de acordo com o tipo de tratamento. Clareamentos podem ser feitos em 1-3 sessões, enquanto tratamentos ortodônticos podem levar de 6 meses a 2 anos. Na primeira consulta, apresentamos um cronograma detalhado."
    },
    {
      question: "Os tratamentos são dolorosos?",
      answer: "Utilizamos as técnicas mais modernas e minimamente invasivas, além de anestesia quando necessário. Nosso objetivo é proporcionar o máximo conforto durante todos os procedimentos."
    },
    {
      question: "Posso parcelar o tratamento?",
      answer: "Sim! Oferecemos diversas opções de parcelamento e formas de pagamento para facilitar o acesso aos nossos tratamentos. Consulte-nos para conhecer as condições especiais."
    },
    {
      question: "Como faço para agendar minha primeira consulta?",
      answer: "É muito simples! Clique no botão de WhatsApp em qualquer parte do site ou ligue para nosso telefone. Nossa equipe responderá rapidamente e agendará o melhor horário para você."
    }
  ];

  const handleWhatsAppClick = () => {
    window.open("https://wa.me/5511999999999?text=Olá! Não encontrei minha resposta no FAQ. Gostaria de tirar uma dúvida.", "_blank");
  };

  return (
    <section className="py-12 sm:py-16 md:py-20 px-4 bg-background w-full overflow-hidden">
      <div className="container mx-auto max-w-4xl w-full">
        <div className="text-center mb-8 sm:mb-12 md:mb-16 animate-fade-in w-full">
          <h2 className="text-[clamp(1.75rem,6vw,3rem)] font-bold text-primary mb-3 sm:mb-4 leading-tight">
            Dúvidas Frequentes
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground px-2">
            Encontre respostas para as perguntas mais comuns
          </p>
        </div>
        
        <Accordion type="single" collapsible className="space-y-3 sm:space-y-4 mb-8 sm:mb-10 md:mb-12 w-full">
          {faqs.map((faq, index) => (
            <AccordionItem 
              key={index} 
              value={`item-${index}`}
              className="border border-border rounded-lg px-3 sm:px-4 md:px-6 animate-scale-in w-full"
              style={{ animationDelay: `${index * 0.05}s` }}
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
        
        <div className="text-center bg-muted rounded-xl sm:rounded-2xl p-5 sm:p-6 md:p-8 animate-fade-in w-full">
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
