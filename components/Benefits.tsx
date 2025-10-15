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
    <section className="w-full py-12 sm:py-16 md:py-20 px-4 sm:px-6 bg-gradient-to-b from-gray-50 to-white overflow-hidden relative">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(48,103,153,0.05)_0%,transparent_50%)]"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(115,185,202,0.05)_0%,transparent_50%)]"></div>
      
      <div className="container max-w-7xl mx-auto w-full relative z-10">
        <div className="text-center mb-10 sm:mb-12 md:mb-16 w-full">
          <div className="inline-block mb-3 sm:mb-4 animate-fade-in">
            <span className="inline-flex items-center gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full bg-gradient-to-r from-secondary/20 to-accent/20 text-secondary font-semibold text-xs sm:text-sm shadow-sm border border-secondary/20">
              <Sparkles className="h-4 w-4 sm:h-5 sm:w-5 flex-shrink-0" />
              <span className="whitespace-nowrap">Por Que Nos Escolher</span>
            </span>
          </div>
          <h2 className="text-[clamp(2rem,6vw,3.5rem)] font-bold text-primary mb-4 sm:mb-6 leading-tight px-2 animate-fade-in">
            Por Que Escolher a<br />
            <span className="bg-gradient-to-r from-secondary to-accent bg-clip-text text-transparent">Dental Prime?</span>
          </h2>
          <p className="text-[clamp(1rem,3.5vw,1.25rem)] text-muted-foreground max-w-3xl mx-auto px-4 leading-relaxed animate-fade-in">
            Atendimento completo, tecnologia digital e cuidado personalizado em um único lugar
          </p>
        </div>
        
        {/* Cards principais com design profissional */}
        <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 md:gap-6 mb-10 sm:mb-12 md:mb-16">
          {benefits.map((benefit, index) => (
            <Card 
              key={index}
              className="group relative overflow-hidden border-2 border-gray-200 hover:border-secondary/50 transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 bg-gradient-to-br from-white to-gray-50/50 w-full animate-scale-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Gradient overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-secondary/0 to-accent/0 group-hover:from-secondary/5 group-hover:to-accent/5 transition-all duration-500 pointer-events-none"></div>
              
              <CardContent className="p-5 sm:p-6 md:p-7 text-center space-y-4 sm:space-y-5 w-full relative z-10">
                {/* Ícone com animação */}
                <div className="inline-flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 md:w-18 md:h-18 rounded-xl sm:rounded-2xl bg-gradient-to-br from-secondary/20 to-accent/20 transition-all duration-500 group-hover:scale-110 shadow-md group-hover:shadow-lg">
                  <benefit.icon className="h-7 w-7 sm:h-8 sm:w-8 md:h-9 md:w-9 text-secondary group-hover:scale-110 transition-transform duration-500" />
                </div>
                
                <h3 className="text-lg sm:text-xl font-bold text-foreground w-full group-hover:text-secondary transition-colors duration-300">
                  {benefit.title}
                </h3>
                
                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed w-full px-1 min-h-[3rem]">
                  {benefit.description}
                </p>

                {/* Badge destacado */}
                <div className="pt-2">
                  <span className="inline-block px-4 py-1.5 rounded-full bg-gradient-to-r from-secondary to-accent text-white text-xs sm:text-sm font-bold whitespace-nowrap shadow-md group-hover:shadow-lg transition-all duration-300">
                    {benefit.stats}
                  </span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Highlights em grid */}
        <div className="w-full grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-8 sm:mb-10 md:mb-12 max-w-5xl mx-auto">
          {highlights.map((highlight, index) => (
            <div
              key={index}
              className="group flex items-center gap-3 sm:gap-4 p-4 sm:p-5 rounded-xl bg-white border-2 border-border hover:border-secondary/50 hover:shadow-lg transition-all duration-300 w-full animate-fade-in hover:scale-105"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <div className="flex-shrink-0 w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-secondary/20 to-accent/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <highlight.icon className="h-5 w-5 sm:h-6 sm:w-6 text-secondary" />
              </div>
              <span className="text-sm sm:text-base font-bold text-foreground leading-tight flex-1 min-w-0 group-hover:text-secondary transition-colors duration-300">
                {highlight.text}
              </span>
            </div>
          ))}
        </div>
        
        {/* CTA limpo e profissional */}
        <div className="text-center pt-6 sm:pt-8 w-full px-2 animate-fade-in">
          <div className="inline-block w-full max-w-lg p-8 sm:p-10 rounded-2xl bg-gradient-to-br from-white to-gray-50 border-2 border-secondary/30 shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-[1.02]">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-secondary to-accent mb-6 shadow-lg">
              <Sparkles className="h-8 w-8 text-white" />
            </div>
            <p className="text-xl sm:text-2xl font-bold text-foreground mb-3 leading-tight">
              Pronto para transformar seu sorriso?
            </p>
            <p className="text-base sm:text-lg text-muted-foreground mb-6 sm:mb-8 leading-relaxed">
              Agende sua consulta agora mesmo e descubra o poder de um sorriso perfeito
            </p>
            <Button 
              variant="whatsapp" 
              size="lg"
              onClick={handleWhatsAppClick}
              className="transition-all duration-300 hover:shadow-xl hover:scale-105 w-full sm:w-auto sm:min-w-[280px] h-14 md:h-16 text-base sm:text-lg font-bold"
            >
              <WhatsAppIcon className="h-5 w-5 sm:h-6 sm:w-6 flex-shrink-0" />
              <span className="truncate">Agendar Avaliação</span>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Benefits;
