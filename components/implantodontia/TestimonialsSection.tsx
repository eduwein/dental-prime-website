"use client";

import React, { useState, useEffect, useRef } from 'react';
import { Star, ChevronLeft, ChevronRight, MapPin, Quote, MessageCircle, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';

const TestimonialsSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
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

  const handleWhatsAppClick = () => {
    const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '5511999999999';
    const message = "Olá! Vi os depoimentos e gostaria de agendar minha avaliação para Invisalign";
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  const testimonials = [
    {
      name: "Lauri Corrêa",
      text: "Excelentes profissionais, tanto o Dr. Eduardo quanto a Dr. Vanessa. Muito obrigado pelo carinho e dedicação por me devolverem a vontade de sorrir. Há muito obrigado para a Bianca também. Todos profissionais excelentes.",
      rating: 5,
      verified: true
    },
    {
      name: "Luiz Fernando Alves",
      text: "Tem muito bom atendimento e presta um ótimo serviço. Recomendo a todos.",
      rating: 5,
      verified: true
    },
    {
      name: "Luciana Dumcke",
      text: "Profissionalismo e carinho com o paciente. Grata por tudo que tem feito por mim e por minha família!",
      rating: 5,
      verified: true
    },
    {
      name: "Maria Ines Wolf",
      text: "Foi maravilhoso o resultado. Dr Eduardo, um amor de pessoa, foi responsável por me trazer de volta a vontade de sorrir sem medo e vergonha.",
      rating: 5,
      verified: true
    },
    {
      name: "Anderson Lacerda (Dj Lacerda)",
      text: "Ambiente top, climatizado, atendimento excelente e profissionais experientes.",
      rating: 5,
      verified: true
    },
    {
      name: "Denise Weingaertner",
      text: "Excelentes profissionais. Qualificados e atenciosos. Super recomendo.",
      rating: 5,
      verified: true
    },
    {
      name: "Eric Kessler",
      text: "Atendimento EXCEPCIONAL, muito conhecimento e profissionalismo. Fiz extensos tratamentos dentários e me deixaram ainda mais lindo. Parabéns.",
      rating: 5,
      verified: true
    },
    {
      name: "Studio Joias by Sil Mazzurana",
      text: "Amo muito ir no consultório, mãos de fadas que a Dra Vanessa tem, me deixa tranquila e cuida de todos da minha família.",
      rating: 5,
      verified: true
    },
    {
      name: "Neli Silva",
      text: "Muito obrigado pelo bom atendimento, muito eficiente e muito humano, adorei já indiquei para amigos e familiares. 🤩🤩🤩",
      rating: 5,
      verified: true
    },
    {
      name: "Rochele da Silva Santaiana",
      text: "Poderia dizer que é 10 estrelas. Tratamento sério, responsável e muito humano, confio e recomendo.",
      rating: 5,
      verified: true
    }
  ];

  // Auto slide
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section ref={sectionRef} id="testimonials" className="py-12 sm:py-16 lg:py-24 bg-gradient-to-br from-gray-50 via-white to-gray-100 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-20 left-20 w-64 h-64 bg-gradient-to-br from-[#29ABE0]/5 to-[#115DA8]/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 right-20 w-80 h-80 bg-gradient-to-tr from-[#0aabe0]/5 to-transparent rounded-full blur-3xl"></div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header - Mobile Optimized */}
        <div className={`text-center mb-12 sm:mb-16 lg:mb-20 transition-all duration-1000 ${
          isVisible 
            ? 'opacity-100 translate-y-0' 
            : 'opacity-0 translate-y-8'
        }`} style={{ transitionDelay: '200ms' }}>
          <h2 className="text-2xl sm:text-3xl lg:text-5xl font-bold text-gray-800 mb-4 sm:mb-6 leading-tight px-2 sm:px-0">
            Depoimentos do 
            <span className="ml-2">
              <span style={{ color: '#4285F4' }}>G</span>
              <span style={{ color: '#EA4335' }}>o</span>
              <span style={{ color: '#FBBC05' }}>o</span>
              <span style={{ color: '#4285F4' }}>g</span>
              <span style={{ color: '#34A853' }}>l</span>
              <span style={{ color: '#EA4335' }}>e</span>
            </span>
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-gray-600 max-w-2xl lg:max-w-3xl mx-auto leading-relaxed px-4 sm:px-2 lg:px-0">
            Histórias reais de transformação com Invisalign. Veja o que nossos pacientes dizem sobre o tratamento.
          </p>
          <div className="w-20 sm:w-24 h-1 bg-gradient-to-r from-[#29ABE0] to-[#115DA8] mx-auto mt-4 sm:mt-6 rounded-full"></div>
        </div>

        {/* Google Rating Summary - Mobile Optimized */}
        <div className={`flex justify-center mb-8 sm:mb-12 lg:mb-16 transition-all duration-1000 ${
          isVisible 
            ? 'opacity-100 translate-y-0' 
            : 'opacity-0 translate-y-8'
        }`} style={{ transitionDelay: '600ms' }}>
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl lg:rounded-3xl p-4 sm:p-6 lg:p-8 shadow-lg lg:shadow-xl border border-gray-100 flex items-center space-x-3 sm:space-x-4 lg:space-x-6 max-w-sm sm:max-w-none mx-4 sm:mx-0">
            <div className="flex items-center space-x-2 sm:space-x-3">
              <svg className="w-10 h-10 sm:w-12 sm:h-12 flex-shrink-0" viewBox="0 0 48 48">
                <path fill="#FFC107" d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 12.955 4 4 12.955 4 24s8.955 20 20 20 20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z"/>
                <path fill="#FF3D00" d="M6.306 14.691l6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 16.318 4 9.656 8.337 6.306 14.691z"/>
                <path fill="#4CAF50" d="M24 44c5.166 0 9.86-1.977 13.409-5.192l-6.19-5.238C29.211 35.091 26.715 36 24 36c-5.202 0-9.619-3.317-11.283-7.946l-6.522 5.025C9.505 39.556 16.227 44 24 44z"/>
                <path fill="#1976D2" d="M43.611 20.083H42V20H24v8h11.303c-.792 2.237-2.231 4.166-4.087 5.571c.001-.001.002-.001.003-.002l6.19 5.238C36.971 39.205 44 34 44 24c0-1.341-.138-2.65-.389-3.917z"/>
              </svg>
              <div>
                <div className="flex items-center space-x-1 sm:space-x-2 mb-1">
                  <span className="text-xl sm:text-2xl font-bold text-gray-800">5.0</span>
                  <div className="flex">
                    {Array.from({ length: 5 }, (_, i) => (
                      <Star key={i} className="w-3 h-3 sm:w-4 sm:h-4 lg:w-5 lg:h-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                </div>
                <div className="text-gray-600 text-xs sm:text-sm">Baseado em 35+ avaliações</div>
              </div>
            </div>
          </div>
        </div>

        {/* Carrossel - Mobile Optimized with Arrow Space */}
        <div className={`relative mb-12 sm:mb-16 lg:mb-20 px-4 sm:px-8 lg:px-12 transition-all duration-1000 ${
          isVisible 
            ? 'opacity-100 translate-y-0' 
            : 'opacity-0 translate-y-8'
        }`} style={{ transitionDelay: '800ms' }}>
          <div className="overflow-hidden rounded-2xl lg:rounded-3xl">
            <div 
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {testimonials.map((testimonial, index) => (
                <div key={index} className="w-full flex-shrink-0 p-2 sm:p-4">
                  <div className="bg-white/90 backdrop-blur-sm rounded-2xl lg:rounded-3xl p-4 sm:p-6 lg:p-8 xl:p-12 border-2 border-[#29ABE0] hover:border-[#115DA8] transition-all duration-500 transform hover:-translate-y-1 max-w-3xl lg:max-w-4xl mx-auto">
                    {/* Header do Card - Mobile Optimized */}
                    <div className="flex items-start justify-between mb-4 sm:mb-6 lg:mb-8">
                      <div className="flex items-start space-x-3 sm:space-x-4 flex-1 min-w-0">
                        <div className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 bg-gradient-to-br from-[#29ABE0] to-[#115DA8] rounded-xl lg:rounded-2xl flex items-center justify-center text-white font-bold text-lg sm:text-xl lg:text-2xl shadow-lg flex-shrink-0">
                          {testimonial.name.charAt(0)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="font-bold text-gray-800 text-sm sm:text-base lg:text-lg truncate pr-2">{testimonial.name}</div>
                          <div className="flex items-center flex-wrap gap-2 mt-1">
                            <div className="flex">
                              {Array.from({ length: 5 }, (_, i) => (
                                <Star key={i} className="w-3 h-3 sm:w-4 sm:h-4 text-yellow-400 fill-current" />
                              ))}
                            </div>
                            {testimonial.verified && (
                              <div className="flex items-center space-x-1">
                                <Shield className="w-3 h-3 sm:w-4 sm:h-4 text-blue-500" />
                                <span className="text-blue-500 text-xs font-medium">Verificado</span>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                      <svg className="w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 flex-shrink-0 ml-2" viewBox="0 0 48 48">
                        <path fill="#FFC107" d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 12.955 4 4 12.955 4 24s8.955 20 20 20 20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z"/>
                        <path fill="#FF3D00" d="M6.306 14.691l6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 16.318 4 9.656 8.337 6.306 14.691z"/>
                        <path fill="#4CAF50" d="M24 44c5.166 0 9.86-1.977 13.409-5.192l-6.19-5.238C29.211 35.091 26.715 36 24 36c-5.202 0-9.619-3.317-11.283-7.946l-6.522 5.025C9.505 39.556 16.227 44 24 44z"/>
                        <path fill="#1976D2" d="M43.611 20.083H42V20H24v8h11.303c-.792 2.237-2.231 4.166-4.087 5.571c.001-.001.002-.001.003-.002l6.19 5.238C36.971 39.205 44 34 44 24c0-1.341-.138-2.65-.389-3.917z"/>
                      </svg>
                    </div>

                    {/* Quote - Mobile Optimized */}
                    <div className="relative mb-4 sm:mb-6">
                      <Quote className="absolute -top-1 -left-1 sm:-top-2 sm:-left-2 w-6 h-6 sm:w-8 sm:h-8 text-[#29ABE0] opacity-20" />
                      <p className="text-gray-700 text-sm sm:text-base lg:text-lg leading-relaxed pl-4 sm:pl-6 italic">
                        "{testimonial.text}"
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Buttons - Positioned Outside Content */}
          <button 
            onClick={prevSlide}
            className="absolute -left-2 sm:-left-6 lg:-left-8 top-1/2 transform -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14 bg-white/95 backdrop-blur-sm rounded-xl lg:rounded-2xl shadow-lg lg:shadow-xl hover:shadow-xl lg:hover:shadow-2xl transition-all duration-300 flex items-center justify-center group border border-gray-200 hover:border-[#29ABE0]/30 z-10"
          >
            <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6 text-gray-600 group-hover:text-[#29ABE0] transition-colors" />
          </button>
          <button 
            onClick={nextSlide}
            className="absolute -right-2 sm:-right-6 lg:-right-8 top-1/2 transform -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14 bg-white/95 backdrop-blur-sm rounded-xl lg:rounded-2xl shadow-lg lg:shadow-xl hover:shadow-xl lg:hover:shadow-2xl transition-all duration-300 flex items-center justify-center group border border-gray-200 hover:border-[#29ABE0]/30 z-10"
          >
            <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6 text-gray-600 group-hover:text-[#29ABE0] transition-colors" />
          </button>

          {/* Dots Indicator - Mobile Optimized */}
          <div className="flex justify-center space-x-2 sm:space-x-3 mt-6 sm:mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`h-2 sm:h-3 rounded-full transition-all duration-300 ${
                  index === currentSlide 
                    ? 'bg-[#29ABE0] w-6 sm:w-8' 
                    : 'bg-gray-300 hover:bg-gray-400 w-2 sm:w-3'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Ver Todas as Avaliações Button */}
        <div className={`text-center mb-8 sm:mb-12 transition-all duration-1000 ${
          isVisible 
            ? 'opacity-100 translate-y-0' 
            : 'opacity-0 translate-y-8'
        }`} style={{ transitionDelay: '1200ms' }}>
          <Button
            onClick={() => window.open('https://share.google/pkh3uZf3cxmHZ5wYr', '_blank')}
            className="relative w-full sm:w-auto bg-gradient-to-r from-[#29ABE0] to-[#115DA8] hover:from-[#1E88E5] hover:to-[#0D47A1] text-white font-bold px-6 sm:px-8 lg:px-12 py-4 sm:py-5 lg:py-6 rounded-2xl lg:rounded-3xl text-lg sm:text-xl shadow-xl hover:shadow-2xl hover:shadow-[#29ABE0]/40 transition-all duration-300 group transform hover:scale-105 hover:-translate-y-1 lg:hover:-translate-y-2 border border-[#29ABE0]/20 hover:border-[#29ABE0]/40 overflow-hidden min-h-[56px] sm:min-h-[60px]"
          >
            {/* Animated Background Shimmer */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out"></div>
            
            {/* Content */}
            <div className="relative z-10 flex items-center justify-center">
              {/* Google Icon */}
              <svg className="w-5 h-5 sm:w-6 sm:h-6 mr-3 sm:mr-4 group-hover:scale-125 group-hover:-rotate-6 transition-all duration-300 drop-shadow-lg flex-shrink-0" viewBox="0 0 48 48">
                <path fill="#FFC107" d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 12.955 4 4 12.955 4 24s8.955 20 20 20 20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z"/>
                <path fill="#FF3D00" d="M6.306 14.691l6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 16.318 4 9.656 8.337 6.306 14.691z"/>
                <path fill="#4CAF50" d="M24 44c5.166 0 9.86-1.977 13.409-5.192l-6.19-5.238C29.211 35.091 26.715 36 24 36c-5.202 0-9.619-3.317-11.283-7.946l-6.522 5.025C9.505 39.556 16.227 44 24 44z"/>
                <path fill="#1976D2" d="M43.611 20.083H42V20H24v8h11.303c-.792 2.237-2.231 4.166-4.087 5.571c.001-.001.002-.001.003-.002l6.19 5.238C36.971 39.205 44 34 44 24c0-1.341-.138-2.65-.389-3.917z"/>
              </svg>
              <span className="font-bold tracking-wide text-shadow-sm">
                <span className="block sm:hidden">Ver Avaliações</span>
                <span className="hidden sm:block">Ver Todas as Avaliações</span>
              </span>
            </div>

            {/* Glowing Border Effect */}
            <div className="absolute inset-0 rounded-2xl lg:rounded-3xl bg-gradient-to-r from-[#29ABE0] to-[#115DA8] opacity-0 group-hover:opacity-20 blur-md transition-opacity duration-300 -z-10"></div>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
