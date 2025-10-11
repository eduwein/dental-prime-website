"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Sparkles, Users, Heart, Star } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";

const Benefits = () => {
  const benefits = [
    {
      icon: Sparkles,
      title: "Tecnologia de Ponta",
      description: "Equipamentos modernos e técnicas inovadoras para resultados excepcionais"
    },
    {
      icon: Users,
      title: "Equipe Especializada",
      description: "Profissionais altamente qualificados e experientes ao seu dispor"
    },
    {
      icon: Heart,
      title: "Atendimento Humanizado",
      description: "Cuidado personalizado e atenção especial para cada paciente"
    },
    {
      icon: Star,
      title: "Resultados Garantidos",
      description: "Compromisso com sua satisfação e excelência em cada tratamento"
    }
  ];

  const handleWhatsAppClick = () => {
    window.open("https://wa.me/5511999999999?text=Olá! Fiquei interessado(a) nos serviços da Dental Prime.", "_blank");
  };

  return (
    <section className="py-20 px-4 bg-background">
      <div className="container mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            Por Que Escolher a Dental Prime?
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Oferecemos mais do que tratamentos dentários, proporcionamos experiências transformadoras
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {benefits.map((benefit, index) => (
            <Card 
              key={index}
              className="group hover:shadow-strong transition-all duration-300 hover:-translate-y-2 animate-scale-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="p-6 text-center space-y-4">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-secondary/10 group-hover:bg-secondary transition-colors duration-300">
                  <benefit.icon className="h-8 w-8 text-secondary group-hover:text-secondary-foreground transition-colors duration-300" />
                </div>
                <h3 className="text-xl font-bold text-foreground">
                  {benefit.title}
                </h3>
                <p className="text-muted-foreground">
                  {benefit.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
        
        {/* CTA intermediário */}
        <div className="text-center pt-8 animate-fade-in">
          <p className="text-lg text-foreground mb-4">
            Ficou interessado? Fale conosco no WhatsApp
          </p>
          <Button 
            variant="whatsapp" 
            size="lg"
            onClick={handleWhatsAppClick}
          >
            <WhatsAppIcon className="h-5 w-5" />
            Falar no WhatsApp
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Benefits;
