"use client";

import React, { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, MessageCircle, MapPin, Clock, Shield, Award, Users, Sparkles } from 'lucide-react';

const ClinicSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  // Intersection Observer for animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -100px 0px' }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const clinicImages = [
    "/invisalign/Vivian - Clínica-25.jpg",
    "/invisalign/Vivian - Clínica-29.jpg", 
    "/invisalign/Vivian - consultórios-1.jpg",
    "/invisalign/Vivian - consultórios-30.jpg"
  ];

  const handleWhatsAppClick = () => {
    const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '5511999999999';
    const message = "Olá! Gostaria de agendar uma visita à clínica para conhecer o tratamento Invisalign";
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  const getClinicAddress = () => {
    return process.env.NEXT_PUBLIC_CLINIC_ADDRESS || 'Rua das Flores, 123 - São Paulo, SP';
  };

  // Auto-play functionality
  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % clinicImages.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, clinicImages.length]);

  const nextSlide = () => {
    setIsAutoPlaying(false);
    setCurrentSlide((prev) => (prev + 1) % clinicImages.length);
  };

  const prevSlide = () => {
    setIsAutoPlaying(false);
    setCurrentSlide((prev) => (prev - 1 + clinicImages.length) % clinicImages.length);
  };

  const goToSlide = (index: number) => {
    setIsAutoPlaying(false);
    setCurrentSlide(index);
  };

  return (
    <section ref={sectionRef} className="py-12 sm:py-16 lg:py-24 bg-gradient-to-br from-gray-50 via-white to-gray-100 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-10 left-10 w-64 h-64 bg-gradient-to-br from-[#29ABE0]/5 to-[#115DA8]/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-gradient-to-tr from-[#0aabe0]/5 to-transparent rounded-full blur-3xl"></div>

      <div className="container mx-auto px-6 lg:px-8 relative z-10">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className={`text-center mb-12 lg:mb-16 transition-all duration-1000 ${
            isVisible 
              ? 'opacity-100 translate-y-0' 
              : 'opacity-0 translate-y-8'
          }`} style={{ transitionDelay: '200ms' }}>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-800 mb-6">
              Conheça Nossa Clínica
            </h2>
            <p className="text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Um ambiente moderno e acolhedor, equipado com a mais alta tecnologia para oferecer o melhor tratamento em ortodontia invisível.
            </p>
            <div className="w-24 h-1 bg-gradient-to-r from-[#29ABE0] to-[#115DA8] mx-auto mt-6 rounded-full"></div>
          </div>

          {/* Gallery - Mobile Carousel & Desktop Grid */}
          <div className={`mb-16 lg:mb-20 transition-all duration-1000 ${
            isVisible 
              ? 'opacity-100 translate-y-0' 
              : 'opacity-0 translate-y-8'
          }`} style={{ transitionDelay: '600ms' }}>
            {/* Mobile Carousel */}
            <div className="block sm:hidden">
              <div className="relative">
                <div className="overflow-hidden rounded-3xl shadow-2xl">
                  <div 
                    className="flex transition-transform duration-500 ease-in-out"
                    style={{ transform: `translateX(-${currentSlide * 100}%)` }}
                  >
                    {clinicImages.map((image, index) => (
                      <div key={index} className="w-full flex-shrink-0">
                        <img
                          src={image}
                          alt={`Clínica ${index + 1}`}
                          className="w-full h-80 object-cover"
                        />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Navigation Arrows */}
                <button
                  onClick={prevSlide}
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/90 backdrop-blur-sm rounded-full shadow-lg flex items-center justify-center hover:bg-white transition-all duration-300 group"
                >
                  <ChevronLeft className="w-6 h-6 text-gray-700 group-hover:text-[#29ABE0] transition-colors" />
                </button>
                <button
                  onClick={nextSlide}
                  className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/90 backdrop-blur-sm rounded-full shadow-lg flex items-center justify-center hover:bg-white transition-all duration-300 group"
                >
                  <ChevronRight className="w-6 h-6 text-gray-700 group-hover:text-[#29ABE0] transition-colors" />
                </button>

                {/* Dots Navigation */}
                <div className="flex justify-center mt-6 space-x-2">
                  {clinicImages.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => goToSlide(index)}
                      className={`w-3 h-3 rounded-full transition-all duration-300 ${
                        index === currentSlide 
                          ? 'bg-[#29ABE0] scale-125' 
                          : 'bg-gray-300 hover:bg-gray-400'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Desktop Grid */}
            <div className="hidden sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {clinicImages.map((image, index) => (
                <div key={index} className={`group relative overflow-hidden rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-1000 transform hover:-translate-y-2 ${
                  isVisible 
                    ? 'opacity-100 translate-y-0' 
                    : 'opacity-0 translate-y-8'
                }`} style={{ transitionDelay: `${800 + (index * 150)}ms` }}>
                  <img
                    src={image}
                    alt={`Clínica ${index + 1}`}
                    className="w-full h-64 lg:h-80 object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="absolute bottom-4 left-4 right-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <div className="bg-white/20 backdrop-blur-sm rounded-lg p-3">
                      <p className="text-sm font-medium">
                        {index === 0 && "Tecnologia Avançada"}
                        {index === 1 && "Ambiente Acolhedor"}
                        {index === 2 && "Consultórios Equipados"}
                        {index === 3 && "Recepção Moderna"}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Features Cards */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16 lg:mb-20">
            <div className={`group bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-xl border border-gray-100 hover:border-[#29ABE0]/30 transition-all duration-1000 transform hover:-translate-y-2 ${
              isVisible 
                ? 'opacity-100 translate-y-0' 
                : 'opacity-0 translate-y-8'
            }`} style={{ transitionDelay: '1400ms' }}>
              <div className="w-14 h-14 bg-gradient-to-br from-[#29ABE0] to-[#115DA8] rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <Shield className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-lg font-bold text-gray-800 mb-2">Segurança</h3>
              <p className="text-gray-600 text-sm leading-relaxed">Protocolos rigorosos de higienização e esterilização.</p>
            </div>

            <div className={`group bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-xl border border-gray-100 hover:border-[#29ABE0]/30 transition-all duration-1000 transform hover:-translate-y-2 ${
              isVisible 
                ? 'opacity-100 translate-y-0' 
                : 'opacity-0 translate-y-8'
            }`} style={{ transitionDelay: '1550ms' }}>
              <div className="w-14 h-14 bg-gradient-to-br from-[#29ABE0] to-[#115DA8] rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <Award className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-lg font-bold text-gray-800 mb-2">Excelência</h3>
              <p className="text-gray-600 text-sm leading-relaxed">Reconhecida como clínica de referência em tratamentos Invisalign.</p>
            </div>

            <div className={`group bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-xl border border-gray-100 hover:border-[#29ABE0]/30 transition-all duration-1000 transform hover:-translate-y-2 ${
              isVisible 
                ? 'opacity-100 translate-y-0' 
                : 'opacity-0 translate-y-8'
            }`} style={{ transitionDelay: '1700ms' }}>
              <div className="w-14 h-14 bg-gradient-to-br from-[#29ABE0] to-[#115DA8] rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <Users className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-lg font-bold text-gray-800 mb-2">Atendimento</h3>
              <p className="text-gray-600 text-sm leading-relaxed">Equipe especializada dedicada ao seu conforto e bem-estar.</p>
            </div>

            <div className={`group bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-xl border border-gray-100 hover:border-[#29ABE0]/30 transition-all duration-1000 transform hover:-translate-y-2 ${
              isVisible 
                ? 'opacity-100 translate-y-0' 
                : 'opacity-0 translate-y-8'
            }`} style={{ transitionDelay: '1850ms' }}>
              <div className="w-14 h-14 bg-gradient-to-br from-[#29ABE0] to-[#115DA8] rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <Sparkles className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-lg font-bold text-gray-800 mb-2">Tecnologia</h3>
              <p className="text-gray-600 text-sm leading-relaxed">Equipamentos modernos para diagnósticos precisos e eficientes.</p>
            </div>
          </div>

          {/* Contact CTA */}
          <div className={`bg-white/80 backdrop-blur-sm rounded-3xl p-6 sm:p-8 lg:p-12 shadow-xl border border-gray-100 hover:border-[#29ABE0]/30 transition-all duration-1000 transform hover:-translate-y-2 ${
            isVisible 
              ? 'opacity-100 translate-y-0' 
              : 'opacity-0 translate-y-8'
          }`} style={{ transitionDelay: '2000ms' }}>
            <div className="text-center max-w-2xl mx-auto">
              <h3 className="text-2xl sm:text-3xl lg:text-3xl font-bold text-gray-800 mb-4">
                Visite Nossa Clínica
              </h3>
              <p className="text-gray-600 mb-8 leading-relaxed px-4 sm:px-0">
                Agende uma visita e conheça pessoalmente nosso ambiente moderno e nossa equipe especializada em Invisalign.
              </p>
              
              <div className="space-y-4 sm:space-y-6 mb-8">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-center gap-4 sm:gap-6">
                  <div className="flex items-start sm:items-center space-x-3 w-full sm:w-auto">
                    <div className="w-10 h-10 bg-gradient-to-br from-[#29ABE0] to-[#115DA8] rounded-lg flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-5 h-5 text-white" />
                    </div>
                    <div className="text-left">
                      <p className="font-semibold text-gray-800">Localização</p>
                      <p className="text-gray-600 text-sm">{getClinicAddress()}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start sm:items-center space-x-3 w-full sm:w-auto">
                    <div className="w-10 h-10 bg-gradient-to-br from-[#29ABE0] to-[#115DA8] rounded-lg flex items-center justify-center flex-shrink-0">
                      <Clock className="w-5 h-5 text-white" />
                    </div>
                    <div className="text-left">
                      <p className="font-semibold text-gray-800">Horário</p>
                      <p className="text-gray-600 text-sm">{process.env.NEXT_PUBLIC_BUSINESS_HOURS || 'Segunda à Sexta: 8:30-11:30 / 13:30-18:00'}</p>
                    </div>
                  </div>
                </div>
              </div>

              <button
                onClick={handleWhatsAppClick}
                className="relative bg-gradient-to-r from-[#25D366] to-[#128C7E] hover:from-[#1DB954] hover:to-[#0F7B6C] text-white font-bold px-6 sm:px-8 py-4 rounded-2xl shadow-xl hover:shadow-2xl hover:shadow-[#25D366]/40 transition-all duration-300 group transform hover:scale-105 hover:-translate-y-1 border border-[#25D366]/20 hover:border-[#25D366]/40 overflow-hidden w-full sm:w-auto sm:max-w-xs mx-auto"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out"></div>
                
                <div className="relative z-10 flex items-center justify-center">
                  {/* WhatsApp Icon SVG */}
                  <svg 
                    className="w-5 h-5 mr-3 group-hover:scale-125 group-hover:-rotate-6 transition-all duration-300 drop-shadow-lg flex-shrink-0" 
                    fill="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893A11.821 11.821 0 0020.531 3.488"/>
                  </svg>
                  <span className="font-semibold tracking-wide">Agendar Visita</span>
                </div>

                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-[#25D366] to-[#128C7E] opacity-0 group-hover:opacity-20 blur-md transition-opacity duration-300 -z-10"></div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ClinicSection;
