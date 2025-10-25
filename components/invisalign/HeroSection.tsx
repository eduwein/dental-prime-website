"use client";

import React, { useEffect, useRef, useState } from 'react';
import { Star, Award, CircleCheck as CheckCircle, Sparkles, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';

const HeroSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { 
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  const handleWhatsAppClick = () => {
    const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '5511999999999';
    const doctorName = process.env.NEXT_PUBLIC_DOCTOR_NAME || 'Dr. Eduardo';
    const message = `Olá! Gostaria de agendar uma avaliação para Invisalign com ${doctorName}`;
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  const handleCallClick = () => {
    const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '5511999999999';
    window.open(`tel:+${whatsappNumber}`, '_self');
  };

  return (
    <section 
      ref={sectionRef}
      id="hero" 
      className="relative min-h-screen h-screen overflow-hidden"
      style={{
        backgroundImage: 'url("/invisalign/hero.png")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
    >
      {/* Overlay for better text contrast */}
      <div className="absolute inset-0 bg-black/50"></div>
      <div className="container mx-auto px-3 sm:px-4 md:px-6 h-full flex items-center justify-center relative z-10 pt-20 sm:pt-24 md:pt-20 pb-4 sm:pb-6 md:pb-8">
        <div className="text-center max-w-4xl mx-auto space-y-3 sm:space-y-4 md:space-y-6 lg:space-y-8 w-full">

          {/* Main Title - Mobile Optimized */}
          <div className={`space-y-1 sm:space-y-2 md:space-y-3 lg:space-y-4 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-white leading-tight px-1 sm:px-2 md:px-0">
              <span className="block">Transforme seu Sorriso</span>
              <span className="block mt-0 sm:mt-0">
                <span className="text-white">com </span>
                <span className="text-[#29ABE0] font-extrabold tracking-wider drop-shadow-2xl">
                  Invisalign
                </span>
              </span>
            </h1>
          </div>

          {/* Subtitle - Mobile Optimized */}
          <div className={`space-y-1.5 sm:space-y-2 md:space-y-3 px-1 sm:px-2 md:px-0 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{ transitionDelay: '300ms' }}>
            <h2 className="text-base sm:text-lg md:text-xl lg:text-2xl xl:text-3xl text-white font-bold leading-snug">
              {process.env.NEXT_PUBLIC_DOCTOR_NAME || 'Dr. Eduardo'} - {process.env.NEXT_PUBLIC_DOCTOR_ORTHODONTICS_TITLE || 'Especialista em Ortodontia'}
            </h2>
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-1 sm:space-y-0 sm:space-x-2 md:space-x-3">
              <div className="flex space-x-0.5 sm:space-x-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 sm:w-4 sm:h-4 md:w-5 md:h-5 text-yellow-400 fill-current" />
                ))}
              </div>
              <span className="text-white font-semibold text-xs sm:text-sm md:text-base lg:text-lg text-center">
                5.0 • +2000 pacientes atendidos
              </span>
            </div>
          </div>

          {/* CTA Buttons - Mobile Optimized */}
          <div className={`flex flex-col sm:flex-row gap-2.5 sm:gap-3 md:gap-4 justify-center items-stretch sm:items-center pt-2 sm:pt-3 md:pt-4 lg:pt-6 px-2 sm:px-4 md:px-6 lg:px-0 pb-3 sm:pb-4 md:pb-0 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{ transitionDelay: '600ms' }}>
            <Button
              onClick={handleWhatsAppClick}
              className="relative w-full sm:w-auto max-w-full sm:max-w-none bg-gradient-to-r from-[#25D366] to-[#128C7E] hover:from-[#1DB954] hover:to-[#0F7B6C] text-white font-bold px-4 sm:px-6 md:px-8 lg:px-12 py-3 sm:py-3.5 md:py-4 lg:py-6 rounded-lg sm:rounded-xl md:rounded-2xl lg:rounded-3xl text-sm sm:text-base md:text-lg lg:text-xl shadow-xl hover:shadow-2xl hover:shadow-[#25D366]/40 transition-all duration-300 group transform hover:scale-105 hover:-translate-y-1 border border-[#25D366]/20 hover:border-[#25D366]/40 overflow-hidden min-h-[44px] sm:min-h-[48px] md:min-h-[52px] lg:min-h-[60px]"
            >
                {/* Animated Background Shimmer */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out"></div>

                {/* Content */}
                <div className="relative z-10 flex items-center justify-center">
                  {/* WhatsApp Icon SVG */}
                  <svg
                    className="w-4 h-4 sm:w-5 sm:h-5 md:w-5 md:h-5 lg:w-6 lg:h-6 mr-2 sm:mr-2.5 md:mr-3 lg:mr-4 group-hover:scale-125 group-hover:-rotate-6 transition-all duration-300 drop-shadow-lg flex-shrink-0"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893A11.821 11.821 0 0020.531 3.488"/>
                  </svg>
                  <span className="font-bold tracking-wide text-shadow-sm whitespace-nowrap">
                    Agendar Consulta
                  </span>
                </div>

                {/* Glowing Border Effect */}
                <div className="absolute inset-0 rounded-xl sm:rounded-2xl lg:rounded-3xl bg-gradient-to-r from-[#25D366] to-[#128C7E] opacity-0 group-hover:opacity-20 blur-md transition-opacity duration-300 -z-10"></div>
              </Button>

            <Button
              variant="outline"
              size="lg"
              onClick={() => document.getElementById('invisalign')?.scrollIntoView({ behavior: 'smooth' })}
              className="relative w-full sm:w-auto max-w-full sm:max-w-none bg-white/10 backdrop-blur-sm border-2 border-[#29ABE0] text-[#29ABE0] hover:bg-[#29ABE0] hover:text-white font-bold px-4 sm:px-6 md:px-8 lg:px-12 py-3 sm:py-3.5 md:py-4 lg:py-6 rounded-lg sm:rounded-xl md:rounded-2xl lg:rounded-3xl text-sm sm:text-base md:text-lg lg:text-xl shadow-lg hover:shadow-2xl hover:shadow-[#29ABE0]/30 transition-all duration-300 group transform hover:scale-105 hover:-translate-y-1 overflow-hidden min-h-[44px] sm:min-h-[48px] md:min-h-[52px] lg:min-h-[60px]"
            >
              {/* Animated Background Shimmer */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out"></div>

              {/* Content */}
              <div className="relative z-10 flex items-center justify-center">
                <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 md:w-5 md:h-5 lg:w-6 lg:h-6 mr-2 sm:mr-2.5 md:mr-3 lg:mr-4 group-hover:scale-125 group-hover:rotate-12 transition-all duration-300 drop-shadow-lg flex-shrink-0" />
                <span className="font-bold tracking-wide text-shadow-sm whitespace-nowrap">Saiba Mais</span>
              </div>

              {/* Glowing Border Effect */}
              <div className="absolute inset-0 rounded-xl sm:rounded-2xl lg:rounded-3xl bg-gradient-to-r from-[#29ABE0] to-[#115DA8] opacity-0 group-hover:opacity-20 blur-md transition-opacity duration-300 -z-10"></div>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
