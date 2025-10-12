"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Sparkles, Users, Heart, Star, Award, Shield, Clock, CheckCircle } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";

const Benefits = () => {
  const benefits = [
    {
      icon: Sparkles,
      title: "Tecnologia Digital",
      description: "Utilizamos tecnologia digital avançada para maior qualidade e precisão em todos os tratamentos",
      stats: "100% Digital"
    },
    {
      icon: Users,
      title: "Diversas Especialidades",
      description: "Atendimento completo num único lugar com profissionais especializados em todas as áreas",
      stats: "+10 Especialidades"
    },
    {
      icon: Heart,
      title: "Atendimento Personalizado",
      description: "Atendimento exclusivo particular e personalizado para cada paciente",
      stats: "100% Particular"
    },
    {
      icon: Star,
      title: "Resultados Garantidos",
      description: "Compromisso com sua satisfação e excelência em cada tratamento",
      stats: "5 Estrelas"
    }
  ];

  const highlights = [
    { icon: Award, text: "Clínica Premiada" },
    { icon: Shield, text: "Biossegurança Total" },
    { icon: Clock, text: "Horários Flexíveis" },
    { icon: CheckCircle, text: "Pós-atendimento Garantido" }
  ];

  const handleWhatsAppClick = () => {
    window.open("https://wa.me/5511999999999?text=Olá! Fiquei interessado(a) nos serviços da Dental Prime.", "_blank");
  };

  return (
    <section className="w-full py-12 sm:py-16 md:py-20 px-4 sm:px-6 bg-background overflow-hidden">
      <div className="container max-w-7xl mx-auto w-full">
        <div className="text-center mb-10 sm:mb-12 md:mb-16 w-full">
          <div className="inline-block mb-3 sm:mb-4">
            <span className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-secondary/10 text-secondary font-semibold text-xs sm:text-sm">
              <Sparkles className="h-3 w-3 sm:h-4 sm:w-4 flex-shrink-0" />
              <span className="whitespace-nowrap">Por Que Nos Escolher</span>
            </span>
          </div>
          <h2 className="text-[clamp(1.75rem,6vw,3rem)] font-bold text-primary mb-4 sm:mb-6 leading-tight px-2">
            Por Que Escolher a<br />
            <span className="text-secondary">Dental Prime?</span>
          </h2>
          <p className="text-[clamp(0.875rem,3.5vw,1.125rem)] text-muted-foreground max-w-3xl mx-auto px-4 leading-relaxed">
            Atendimento completo, tecnologia digital e cuidado personalizado em um único lugar
          </p>
        </div>
        
        {/* Cards principais com design profissional */}
        <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 md:gap-6 mb-10 sm:mb-12 md:mb-16">
          {benefits.map((benefit, index) => (
            <Card 
              key={index}
              className="group relative overflow-hidden border hover:border-secondary/30 transition-all duration-300 hover:shadow-lg bg-card w-full"
            >
              <CardContent className="p-4 sm:p-5 md:p-6 text-center space-y-3 sm:space-y-4 w-full">
                {/* Ícone fixo sem rotação */}
                <div className="inline-flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-lg sm:rounded-xl bg-secondary/10 transition-colors duration-300 group-hover:bg-secondary/20">
                  <benefit.icon className="h-6 w-6 sm:h-7 sm:w-7 md:h-8 md:w-8 text-secondary" />
                </div>
                
                <h3 className="text-base sm:text-lg font-bold text-foreground w-full">
                  {benefit.title}
                </h3>
                
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed w-full px-1">
                  {benefit.description}
                </p>

                {/* Badge sutil */}
                <div className="pt-1 sm:pt-2">
                  <span className="inline-block px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full bg-secondary/10 text-secondary text-[0.65rem] sm:text-xs font-semibold whitespace-nowrap">
                    {benefit.stats}
                  </span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Highlights em grid */}
        <div className="w-full grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-8 sm:mb-10 md:mb-12 max-w-4xl mx-auto">
          {highlights.map((highlight, index) => (
            <div
              key={index}
              className="flex items-center gap-2 sm:gap-3 p-3 sm:p-4 rounded-lg bg-card border border-border hover:border-secondary/30 hover:shadow-md transition-all duration-300 w-full"
            >
              <div className="flex-shrink-0 w-8 h-8 sm:w-10 sm:h-10 rounded-lg bg-secondary/10 flex items-center justify-center">
                <highlight.icon className="h-4 w-4 sm:h-5 sm:w-5 text-secondary" />
              </div>
              <span className="text-xs sm:text-sm font-semibold text-foreground leading-tight flex-1 min-w-0">
                {highlight.text}
              </span>
            </div>
          ))}
        </div>
        
        {/* CTA limpo e profissional */}
        <div className="text-center pt-6 sm:pt-8 w-full px-2">
          <div className="inline-block w-full max-w-md p-6 sm:p-8 rounded-xl bg-card border border-border shadow-sm">
            <p className="text-lg sm:text-xl font-bold text-foreground mb-2 leading-tight">
              Pronto para transformar seu sorriso?
            </p>
            <p className="text-sm sm:text-base text-muted-foreground mb-5 sm:mb-6 leading-relaxed">
              Agende sua avaliação gratuita agora mesmo
            </p>
            <Button 
              variant="whatsapp" 
              size="lg"
              onClick={handleWhatsAppClick}
              className="transition-all duration-300 hover:shadow-md w-full sm:w-auto sm:min-w-[240px] h-12 md:h-14 text-sm sm:text-base"
            >
              <WhatsAppIcon className="h-4 w-4 sm:h-5 sm:w-5 flex-shrink-0" />
              <span className="truncate">Agendar Avaliação Gratuita</span>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Benefits;
