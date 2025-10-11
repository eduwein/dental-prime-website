"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Sparkles, Users, Heart, Star, Award, Shield, Clock, CheckCircle } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";

const Benefits = () => {
  const benefits = [
    {
      icon: Sparkles,
      title: "Tecnologia de Ponta",
      description: "Equipamentos modernos e técnicas inovadoras para resultados excepcionais",
      stats: "100% Digital"
    },
    {
      icon: Users,
      title: "Equipe Especializada",
      description: "Profissionais altamente qualificados e experientes ao seu dispor",
      stats: "+15 Anos"
    },
    {
      icon: Heart,
      title: "Atendimento Humanizado",
      description: "Cuidado personalizado e atenção especial para cada paciente",
      stats: "100% Personalizado"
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
    <section className="py-20 px-4 bg-background">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <div className="inline-block mb-4">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/10 text-secondary font-semibold text-sm">
              <Sparkles className="h-4 w-4" />
              Por Que Nos Escolher
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6 leading-tight">
            Por Que Escolher a<br />
            <span className="text-secondary">Dental Prime?</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Oferecemos mais do que tratamentos dentários, proporcionamos experiências transformadoras
          </p>
        </div>
        
        {/* Cards principais com design profissional */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {benefits.map((benefit, index) => (
            <Card 
              key={index}
              className="group relative overflow-hidden border hover:border-secondary/30 transition-all duration-300 hover:shadow-lg bg-card"
            >
              <CardContent className="p-6 text-center space-y-4">
                {/* Ícone fixo sem rotação */}
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-xl bg-secondary/10 transition-colors duration-300 group-hover:bg-secondary/20">
                  <benefit.icon className="h-8 w-8 text-secondary" />
                </div>
                
                <h3 className="text-lg font-bold text-foreground">
                  {benefit.title}
                </h3>
                
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {benefit.description}
                </p>

                {/* Badge sutil */}
                <div className="pt-2">
                  <span className="inline-block px-3 py-1 rounded-full bg-secondary/10 text-secondary text-xs font-semibold">
                    {benefit.stats}
                  </span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Highlights em grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12 max-w-4xl mx-auto">
          {highlights.map((highlight, index) => (
            <div
              key={index}
              className="flex items-center gap-3 p-4 rounded-lg bg-card border border-border hover:border-secondary/30 hover:shadow-md transition-all duration-300"
            >
              <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center">
                <highlight.icon className="h-5 w-5 text-secondary" />
              </div>
              <span className="text-sm font-semibold text-foreground">
                {highlight.text}
              </span>
            </div>
          ))}
        </div>
        
        {/* CTA limpo e profissional */}
        <div className="text-center pt-8">
          <div className="inline-block p-8 rounded-xl bg-card border border-border shadow-sm">
            <p className="text-xl font-bold text-foreground mb-2">
              Pronto para transformar seu sorriso?
            </p>
            <p className="text-muted-foreground mb-6">
              Agende sua avaliação gratuita agora mesmo
            </p>
            <Button 
              variant="whatsapp" 
              size="lg"
              onClick={handleWhatsAppClick}
              className="transition-all duration-300 hover:shadow-md"
            >
              <WhatsAppIcon className="h-5 w-5" />
              Agendar Avaliação Gratuita
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Benefits;
