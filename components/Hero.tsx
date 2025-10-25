"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Award } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";

const Hero = () => {
  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '5511999999999';
  
  const handleWhatsAppClick = () => {
    const message = encodeURIComponent("Olá! Gostaria de agendar uma consulta de implantodontia com Dr. Eduardo Weingaertner.");
    window.open(`https://wa.me/${whatsappNumber}?text=${message}`, "_blank");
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
      
      {/* Content */}
      <div className="container relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-12 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center w-full">
          {/* Left Column - Content */}
          <div className="w-full space-y-4 sm:space-y-6 md:space-y-8 animate-fade-in-up text-center md:text-left">
            {/* Quick credibility badges */}
            <div className="flex flex-wrap justify-center md:justify-start gap-2 sm:gap-3 mb-4 sm:mb-6 max-w-2xl mx-auto md:mx-0">
              {[
                { icon: Award, text: "+15 Anos Experiência" },
                { icon: WhatsAppIcon, text: "Equipe Completa e Especializada" }
              ].map((item, index) => (
                <div 
                  key={index} 
                  className="inline-flex items-center gap-2 px-3 sm:px-4 py-2 sm:py-2.5 rounded-full bg-white backdrop-blur-sm border shadow-md hover:shadow-lg hover:bg-white transition-all duration-300 animate-scale-in"
                  style={{ animationDelay: `${index * 0.1}s`, borderColor: '#306799' }}
                >
                  <item.icon className="h-4 w-4 sm:h-5 sm:w-5 text-secondary flex-shrink-0" />
                  <span className="text-xs sm:text-sm font-semibold whitespace-nowrap" style={{ color: '#306799' }}>
                    {item.text}
                  </span>
                </div>
              ))}
            </div>
            
            {/* Main title */}
            <h1 
              className="w-full text-[clamp(2rem,8vw,4rem)] font-bold leading-[1.1]" 
              style={{ 
                color: '#306799',
                textShadow: '0 2px 10px rgba(255, 255, 255, 0.8), 0 4px 20px rgba(255, 255, 255, 0.6), 0 0 30px rgba(255, 255, 255, 0.4)'
              }}
            >
              <span className="block whitespace-nowrap">Seu Sorriso Perfeito</span>
              <span className="block whitespace-nowrap">Começa Aqui</span>
            </h1>
            
            {/* Subtitle */}
            <p 
              className="w-full text-[clamp(1rem,4vw,1.5rem)] max-w-xl mx-auto md:mx-0" 
              style={{ 
                color: '#2F3F4E',
                textShadow: '0 2px 8px rgba(255, 255, 255, 0.9), 0 4px 16px rgba(255, 255, 255, 0.7)'
              }}
            >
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
                className="border-2 hover:bg-[#306799] hover:text-white w-full md:w-[320px] text-[clamp(0.875rem,3vw,1.125rem)] h-12 sm:h-14 md:h-16 px-4 sm:px-6"
                style={{ borderColor: '#306799' }}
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
    </section>
  );
};

export default Hero;
