"use client";

import React, { useEffect, useRef, useState } from 'react';
import { GraduationCap, Award, Users, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

const AboutDoctor = () => {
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
        rootMargin: '0px 0px -100px 0px'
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
    const message = `Olá! Tenho interesse no tratamento Invisalign com ${doctorName}, podem me dar mais informações?`;
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <section 
      ref={sectionRef}
      id="about" 
      className="py-16 sm:py-20 lg:py-24 bg-gradient-to-br from-gray-50 via-white to-gray-50 relative overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-[#29ABE0]/5 to-[#115DA8]/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-gradient-to-tr from-[#0aabe0]/5 to-transparent rounded-full blur-3xl"></div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="space-y-12 lg:space-y-0 lg:grid lg:grid-cols-2 lg:gap-20 lg:items-center">
          {/* Doctor Image Section - Mobile First */}
          <div className={`relative order-2 lg:order-2 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`} style={{ transitionDelay: '600ms' }}>
            <div className="relative max-w-sm sm:max-w-md lg:max-w-2xl mx-auto">
              {/* Image without white margins */}
              <div className="relative overflow-hidden rounded-2xl lg:rounded-[3rem] shadow-xl lg:shadow-2xl hover:shadow-2xl lg:hover:shadow-3xl transition-all duration-500 transform hover:-translate-y-1 lg:hover:-translate-y-2">
                <img
                  src="/invisalign/dr eduardo.png"
                  alt="Dr. Eduardo - Ortodontista especialista em Invisalign Diamond Provider"
                  className="w-full h-80 sm:h-96 lg:h-[600px] object-cover object-top transform hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-500"></div>
              </div>
            </div>
          </div>

          <div className={`space-y-8 order-1 lg:order-1 text-center lg:text-left transition-all duration-1000 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'}`}>
            {/* Header Section */}
            <div className={`space-y-4 sm:space-y-6 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{ transitionDelay: '200ms' }}>
              <div className="space-y-2">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-800 leading-tight">
                  Dr. <span className="text-[#29ABE0]">Eduardo Weingaertner</span>
                </h2>
                <div className="text-xl sm:text-2xl text-[#115DA8] font-medium">
                  Especialista em Ortodontia
                </div>
                <div className="w-16 sm:w-20 h-1 bg-gradient-to-r from-[#29ABE0] to-[#115DA8] rounded-full mx-auto lg:mx-0"></div>
              </div>
              <p className="text-base sm:text-lg text-gray-600 leading-relaxed max-w-xl mx-auto lg:mx-0 px-2 sm:px-0">
                <span className="font-semibold text-[#115DA8]">Mais de 15 anos dedicados</span> à ortodontia, com formação avançada em alinhadores invisíveis e mais de 800 sorrisos transformados com resultados excepcionais e satisfação garantida.
              </p>
            </div>

            {/* Stats Section - Mobile Optimized */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 max-w-md sm:max-w-none mx-auto lg:mx-0">
              <div className={`bg-white rounded-xl lg:rounded-2xl p-4 sm:p-6 shadow-lg hover:shadow-xl transition-all duration-1000 text-center border border-gray-100 hover:border-[#29ABE0]/30 group ${
                isVisible 
                  ? 'opacity-100 translate-y-0' 
                  : 'opacity-0 translate-y-8'
              }`} style={{ transitionDelay: '1000ms' }}>
                <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#29ABE0] mb-2 group-hover:scale-110 transition-transform duration-300">15+</div>
                <div className="text-xs sm:text-sm text-gray-600 font-medium">Anos de Experiência</div>
              </div>
              <div className={`bg-white rounded-xl lg:rounded-2xl p-4 sm:p-6 shadow-lg hover:shadow-xl transition-all duration-1000 text-center border border-gray-100 hover:border-[#115DA8]/30 group ${
                isVisible 
                  ? 'opacity-100 translate-y-0' 
                  : 'opacity-0 translate-y-8'
              }`} style={{ transitionDelay: '1200ms' }}>
                <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#115DA8] mb-2 group-hover:scale-110 transition-transform duration-300">800+</div>
                <div className="text-xs sm:text-sm text-gray-600 font-medium">Casos Tratados</div>
              </div>
              <div className={`bg-white rounded-xl lg:rounded-2xl p-4 sm:p-6 shadow-lg hover:shadow-xl transition-all duration-1000 text-center border border-gray-100 hover:border-[#29ABE0]/30 group ${
                isVisible 
                  ? 'opacity-100 translate-y-0' 
                  : 'opacity-0 translate-y-8'
              }`} style={{ transitionDelay: '1400ms' }}>
                <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#29ABE0] mb-2 group-hover:scale-110 transition-transform duration-300">99%</div>
                <div className="text-xs sm:text-sm text-gray-600 font-medium">Taxa de Sucesso</div>
              </div>
            </div>

            {/* Credentials Section - Mobile Optimized */}
            <div className="space-y-3 sm:space-y-4">
              <div className={`bg-white rounded-2xl lg:rounded-3xl p-4 sm:p-6 shadow-lg hover:shadow-xl transition-all duration-1000 border border-gray-100 hover:border-[#29ABE0]/30 group ${
                isVisible 
                  ? 'opacity-100 translate-y-0' 
                  : 'opacity-0 translate-y-8'
              }`} style={{ transitionDelay: '1600ms' }}>
                <div className="flex items-center space-x-3 sm:space-x-4">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br from-[#29ABE0] to-[#115DA8] rounded-xl sm:rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-lg">
                    <GraduationCap className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
                  </div>
                  <div className="text-left">
                    <div className="font-bold text-gray-800 text-base sm:text-lg group-hover:text-[#115DA8] transition-colors duration-300">Ortodontia Especializada</div>
                    <div className="text-gray-600 text-sm leading-relaxed">Especialista em Ortodontia.</div>
                  </div>
                </div>
              </div>

              <div className={`bg-white rounded-2xl lg:rounded-3xl p-4 sm:p-6 shadow-lg hover:shadow-xl transition-all duration-1000 border border-gray-100 hover:border-[#115DA8]/30 group ${
                isVisible 
                  ? 'opacity-100 translate-y-0' 
                  : 'opacity-0 translate-y-8'
              }`} style={{ transitionDelay: '1800ms' }}>
                <div className="flex items-center space-x-3 sm:space-x-4">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br from-[#115DA8] to-[#29ABE0] rounded-xl sm:rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-lg">
                    <Award className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
                  </div>
                  <div className="text-left">
                    <div className="font-bold text-gray-800 text-base sm:text-lg group-hover:text-[#29ABE0] transition-colors duration-300">Invisalign Doctor</div>
                    <div className="text-gray-600 text-sm leading-relaxed">Certificação avançada em alinhadores invisíveis • Excelência comprovada.</div>
                  </div>
                </div>
              </div>

              <div className={`bg-white rounded-2xl lg:rounded-3xl p-4 sm:p-6 shadow-lg hover:shadow-xl transition-all duration-1000 border border-gray-100 hover:border-[#29ABE0]/30 group ${
                isVisible 
                  ? 'opacity-100 translate-y-0' 
                  : 'opacity-0 translate-y-8'
              }`} style={{ transitionDelay: '2000ms' }}>
                <div className="flex items-center space-x-3 sm:space-x-4">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br from-[#29ABE0] to-[#115DA8] rounded-xl sm:rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-lg">
                    <Users className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
                  </div>
                  <div className="text-left">
                    <div className="font-bold text-gray-800 text-base sm:text-lg group-hover:text-[#115DA8] transition-colors duration-300">Resultados Excepcionais</div>
                    <div className="text-gray-600 text-sm leading-relaxed">Casos complexos resolvidos • Referência no Vale do Sinos.</div>
                  </div>
                </div>
              </div>
            </div>

            {/* CTA Button - Mobile Optimized */}
            <div className={`pt-4 flex justify-center lg:justify-start transition-all duration-1000 ${
              isVisible 
                ? 'opacity-100 translate-y-0' 
                : 'opacity-0 translate-y-8'
            }`} style={{ transitionDelay: '2200ms' }}>
              <div className="relative w-full sm:w-auto max-w-sm sm:max-w-none">
                <Button
                  onClick={handleWhatsAppClick}
                  className="relative w-full sm:w-auto bg-gradient-to-r from-[#25D366] to-[#128C7E] hover:from-[#1DB954] hover:to-[#0F7B6C] text-white font-bold px-8 sm:px-10 lg:px-12 py-4 sm:py-5 lg:py-6 rounded-2xl lg:rounded-3xl text-lg sm:text-xl shadow-xl hover:shadow-2xl hover:shadow-[#25D366]/40 transition-all duration-300 group transform hover:scale-105 hover:-translate-y-1 lg:hover:-translate-y-2 border border-[#25D366]/20 hover:border-[#25D366]/40 overflow-hidden min-h-[56px] sm:min-h-[60px]"
                >
                  {/* Animated Background Shimmer */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out"></div>
                  
                  {/* Content */}
                  <div className="relative z-10 flex items-center justify-center">
                    {/* WhatsApp Icon SVG */}
                    <svg 
                      className="w-5 h-5 sm:w-6 sm:h-6 mr-3 sm:mr-4 group-hover:scale-125 group-hover:-rotate-6 transition-all duration-300 drop-shadow-lg flex-shrink-0" 
                      fill="currentColor" 
                      viewBox="0 0 24 24"
                    >
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893A11.821 11.821 0 0020.531 3.488"/>
                    </svg>
                    <span className="font-bold tracking-wide text-shadow-sm">
                      <span className="block sm:hidden">Conversar</span>
                      <span className="hidden sm:block">Conversar com Dr. Eduardo Weingaertner</span>
                    </span>
                  </div>

                  {/* Glowing Border Effect */}
                  <div className="absolute inset-0 rounded-2xl lg:rounded-3xl bg-gradient-to-r from-[#25D366] to-[#128C7E] opacity-0 group-hover:opacity-20 blur-md transition-opacity duration-300 -z-10"></div>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutDoctor;
