"use client";

import { Button } from "@/components/ui/button";
import { Award } from "lucide-react";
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
      {/* Background image overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(/assets/hero-dental.jpg)` }}
      />
      
      {/* Content */}
      <div className="container relative z-10 mx-auto px-4 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Column - Content */}
          <div className="space-y-8 animate-fade-in-up">
            {/* Main title */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground leading-none">
              <span className="block">Seu Sorriso Perfeito</span>
              <span className="block">Começa Aqui</span>
            </h1>
            
            {/* Subtitle */}
            <p className="text-xl md:text-2xl text-primary-foreground/90">
              Agende sua avaliação gratuita pelo WhatsApp
            </p>
            
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <div className="relative inline-block">
                {/* Ring effect */}
                <span className="absolute inset-0 rounded-lg bg-whatsapp animate-pulse-ring"></span>
                <Button 
                  variant="whatsapp" 
                  size="xl"
                  onClick={handleWhatsAppClick}
                  className="relative z-10"
                >
                  <WhatsAppIcon className="h-6 w-6" />
                  Agendar pelo WhatsApp
                </Button>
              </div>
              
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
            <div className="grid grid-cols-2 gap-4 pt-8">
              {[
                { icon: Award, text: "+15 Anos Experiência" },
                { icon: WhatsAppIcon, text: "Suporte 24/7" }
              ].map((item, index) => (
                <div 
                  key={index} 
                  className="group flex flex-col items-center gap-3 p-6 rounded-xl bg-background/95 backdrop-blur-md border-2 border-background/20 shadow-strong hover:shadow-whatsapp hover:scale-105 hover:border-secondary/50 transition-all duration-300 animate-scale-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="flex items-center justify-center w-14 h-14 rounded-full bg-secondary/10 group-hover:bg-secondary/20 transition-colors duration-300">
                    <item.icon className="h-7 w-7 text-secondary group-hover:scale-110 transition-transform duration-300" />
                  </div>
                  <span className="text-sm font-bold text-primary group-hover:text-secondary transition-colors duration-300 text-center leading-tight">
                    {item.text}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Empty space for future content */}
          <div className="hidden md:block">
            {/* Espaço reservado para conteúdo futuro */}
          </div>
        </div>
      </div>
      
      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};

export default Hero;
