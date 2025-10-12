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
      {/* Background - solid color on mobile, image on desktop */}
      <div 
        className="absolute inset-0 w-full h-full bg-[#316a8b] md:bg-cover md:bg-center md:bg-no-repeat"
        style={{ backgroundImage: 'url(/assets/hero-dental.jpg)' }}
      />
      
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
            
            {/* Main title */}
            <h1 className="w-full text-[clamp(2rem,8vw,4rem)] font-bold text-white leading-[1.1]">
              <span className="block whitespace-nowrap">Seu Sorriso Perfeito</span>
              <span className="block whitespace-nowrap">Começa Aqui</span>
            </h1>
            
            {/* Subtitle */}
            <p className="w-full text-[clamp(1rem,4vw,1.5rem)] text-white/95 max-w-xl mx-auto md:mx-0">
              Agende sua avaliação gratuita pelo WhatsApp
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
            
            {/* Quick credibility cards */}
            <div className="w-full grid grid-cols-2 gap-2 sm:gap-3 md:gap-4 pt-4 sm:pt-6 md:pt-8 max-w-2xl mx-auto md:mx-0">
              {[
                { icon: Award, text: "+15 Anos Experiência" },
                { icon: WhatsAppIcon, text: "Suporte 24/7" }
              ].map((item, index) => (
                <div 
                  key={index} 
                  className="group w-full flex flex-col items-center justify-center gap-2 md:gap-3 p-3 sm:p-4 md:p-6 rounded-lg sm:rounded-xl bg-white/95 backdrop-blur-md border-2 border-white/20 shadow-strong hover:shadow-whatsapp hover:scale-105 hover:border-secondary/50 transition-all duration-300 animate-scale-in min-h-[100px] sm:min-h-[120px]"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 rounded-full bg-secondary/10 group-hover:bg-secondary/20 transition-colors duration-300 flex-shrink-0">
                    <item.icon className="h-5 w-5 sm:h-6 sm:w-6 md:h-7 md:w-7 text-secondary group-hover:scale-110 transition-transform duration-300" />
                  </div>
                  <span className="text-[clamp(0.7rem,2.5vw,0.875rem)] font-bold text-primary group-hover:text-secondary transition-colors duration-300 text-center leading-tight w-full px-1">
                    {item.text}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Empty space for future content */}
          <div className="hidden md:block w-full">
            {/* Espaço reservado para conteúdo futuro */}
          </div>
        </div>
      </div>
      
      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 w-full h-20 sm:h-24 md:h-32 bg-gradient-to-t from-background to-transparent pointer-events-none" />
    </section>
  );
};

export default Hero;
