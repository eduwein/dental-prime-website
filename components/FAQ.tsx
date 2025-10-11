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
    <section className="py-20 px-4 bg-background">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            Dúvidas Frequentes
          </h2>
          <p className="text-xl text-muted-foreground">
            Encontre respostas para as perguntas mais comuns
          </p>
        </div>
        
        <Accordion type="single" collapsible className="space-y-4 mb-12">
          {faqs.map((faq, index) => (
            <AccordionItem 
              key={index} 
              value={`item-${index}`}
              className="border border-border rounded-lg px-6 animate-scale-in"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <AccordionTrigger className="text-left font-semibold text-foreground hover:text-secondary transition-colors">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground pt-2">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
        
        <div className="text-center bg-muted rounded-2xl p-8 animate-fade-in">
          <p className="text-xl font-bold text-foreground mb-4">
            Não encontrou sua resposta?
          </p>
          <p className="text-muted-foreground mb-6">
            Pergunte no WhatsApp e responderemos rapidamente!
          </p>
          <Button 
            variant="whatsapp" 
            size="lg"
            onClick={handleWhatsAppClick}
          >
            <WhatsAppIcon className="h-5 w-5" />
            Perguntar no WhatsApp
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
