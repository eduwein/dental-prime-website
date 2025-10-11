"use client";

import { Button } from "@/components/ui/button";
import { Shield, Clock, Award } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";

const Hero = () => {
  const handleWhatsAppClick = () => {
    window.open("https://wa.me/5511999999999?text=Olá! Gostaria de agendar uma avaliação gratuita.", "_blank");
  };

  const scrollToTreatments = () => {
    document.getElementById("tratamentos")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="inicio" className="relative min-h-screen flex items-center overflow-hidden pt-20">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-hero" />
      
      {/* Background image overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-20"
        style={{ backgroundImage: `url(/assets/hero-dental.jpg)` }}
      />
      
      {/* Content */}
      <div className="container relative z-10 mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto text-center space-y-8 animate-fade-in-up">
          {/* Main title */}
          <h1 className="text-5xl md:text-7xl font-bold text-primary-foreground leading-tight">
            Seu Sorriso Perfeito <br />
            <span className="text-background">Começa Aqui</span>
          </h1>
          
          {/* Subtitle */}
          <p className="text-xl md:text-2xl text-primary-foreground/90 max-w-2xl mx-auto">
            Agende sua avaliação gratuita pelo WhatsApp
          </p>
          
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
            <Button 
              variant="whatsapp" 
              size="xl"
              onClick={handleWhatsAppClick}
              className="animate-pulse-soft"
            >
              <WhatsAppIcon className="h-6 w-6" />
              Agendar pelo WhatsApp
            </Button>
            
            <Button 
              variant="outline" 
              size="xl"
              onClick={scrollToTreatments}
              className="border-background text-background hover:bg-background hover:text-primary"
            >
              Conheça Nossos Tratamentos
            </Button>
          </div>
          
          {/* Quick credibility cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-12">
            {[
              { icon: Shield, text: "Tecnologia Avançada" },
              { icon: Clock, text: "Atendimento Rápido" },
              { icon: Award, text: "+15 Anos Experiência" },
              { icon: WhatsAppIcon, text: "Suporte 24/7" }
            ].map((item, index) => (
              <div 
                key={index} 
                className="flex flex-col items-center gap-2 p-4 rounded-lg bg-background/10 backdrop-blur-sm animate-scale-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <item.icon className="h-8 w-8 text-secondary" />
                <span className="text-sm text-background font-medium text-center">
                  {item.text}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};

export default Hero;
