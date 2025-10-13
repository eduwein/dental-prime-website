"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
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
    <section id="inicio" className="relative min-h-[100dvh] w-full flex items-center overflow-hidden pt-16 md:pt-20">
      {/* Fixed Background Image with Parallax Effect */}
      <div className="fixed inset-0 w-full h-full -z-10">
        <Image
          src="/assets/Vivian - Clínica-25.jpg"
          alt="Dental Prime - Consultório"
          fill
          sizes="100vw"
          className="object-cover object-center"
          priority
        />
      </div>
      
      {/* Overlay for better text contrast */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/85 to-primary/70 w-full h-full" />
      
      {/* Content */}
      <div className="container relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-12 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center w-full">
          {/* Left Column - Content */}
          <div className="w-full space-y-4 sm:space-y-6 md:space-y-8 animate-fade-in-up text-center md:text-left">
            {/* Logo/Favicon */}
            <div className="flex justify-center md:justify-start mb-4 lg:hidden">
              <Image
                src="/assets/favicon.png"
                alt="Dental Prime Logo"
                width={120}
                height={120}
                className="w-24 h-24 sm:w-32 sm:h-32 md:w-40 md:h-40 object-contain"
                priority
              />
            </div>
            
            {/* Quick credibility badges */}
            <div className="hidden md:flex flex-wrap justify-center md:justify-start gap-2 sm:gap-3 mb-4 sm:mb-6 max-w-2xl mx-auto md:mx-0">
              {[
                { icon: Award, text: "+15 Anos Experiência" },
                { icon: WhatsAppIcon, text: "Suporte 24/7" }
              ].map((item, index) => (
                <div 
                  key={index} 
                  className="inline-flex items-center gap-2 px-3 sm:px-4 py-2 sm:py-2.5 rounded-full bg-white/90 backdrop-blur-sm border border-white/30 shadow-md hover:shadow-lg hover:bg-white/95 transition-all duration-300 animate-scale-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <item.icon className="h-4 w-4 sm:h-5 sm:w-5 text-secondary flex-shrink-0" />
                  <span className="text-xs sm:text-sm font-semibold text-primary whitespace-nowrap">
                    {item.text}
                  </span>
                </div>
              ))}
            </div>
            
            {/* Main title */}
            <h1 className="w-full text-[clamp(2rem,8vw,4rem)] font-bold text-white leading-[1.1]">
              <span className="block whitespace-nowrap">Seu Sorriso Perfeito</span>
              <span className="block whitespace-nowrap">Começa Aqui</span>
            </h1>
            
            {/* Subtitle */}
            <p className="w-full text-[clamp(1rem,4vw,1.5rem)] text-white/95 max-w-xl mx-auto md:mx-0">
              Agende sua avaliação pelo WhatsApp
            </p>
            
            {/* CTA Buttons */}
            <div className="w-full flex flex-col md:flex-row gap-3 md:gap-4 pt-2 md:pt-4">
              {/* Ring effect wrapper */}
              <div className="relative w-full md:w-fit">
                <span className="absolute inset-0 rounded-lg bg-whatsapp animate-pulse-ring md:inset-[-4px]"></span>
                <Button 
                  variant="whatsapp" 
                  size="xl"
                  onClick={handleWhatsAppClick}
                  className="relative z-10 w-full md:w-[320px] text-[clamp(0.875rem,3vw,1.125rem)] h-12 sm:h-14 md:h-16 px-4 sm:px-6"
                >
                  <WhatsAppIcon className="h-5 w-5 sm:h-6 sm:w-6 flex-shrink-0" />
                  <span className="truncate">Agendar pelo WhatsApp</span>
                </Button>
              </div>
              
              <Button 
                variant="outline" 
                size="xl"
                onClick={scrollToTreatments}
                className="border-2 border-white text-white hover:bg-white hover:text-primary w-full md:w-[320px] text-[clamp(0.875rem,3vw,1.125rem)] h-12 sm:h-14 md:h-16 px-4 sm:px-6"
              >
                <span className="truncate">Conheça Nossos Tratamentos</span>
              </Button>
            </div>
          </div>

          {/* Right Column - Empty space for future content */}
          <div className="hidden md:block w-full">
            {/* Espaço reservado para conteúdo futuro */}
          </div>
        </div>
      </div>
      
      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 w-full h-20 sm:h-24 md:h-32 bg-gradient-to-t from-gray-50 to-transparent pointer-events-none" />
    </section>
  );
};

export default Hero;
