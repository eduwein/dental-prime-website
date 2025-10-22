"use client";

import React, { useEffect, useRef, useState } from 'react';
import { Eye, RotateCcw, Heart, CircleCheck as CheckCircle, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

const InvisalignSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isProcessVisible, setIsProcessVisible] = useState(false);
  const [isCTAVisible, setIsCTAVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const processRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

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

    const processObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsProcessVisible(true);
        }
      },
      { 
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
      }
    );

    const ctaObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsCTAVisible(true);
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

    if (processRef.current) {
      processObserver.observe(processRef.current);
    }

    if (ctaRef.current) {
      ctaObserver.observe(ctaRef.current);
    }

    return () => {
      observer.disconnect();
      processObserver.disconnect();
      ctaObserver.disconnect();
    };
  }, []);

  const handleWhatsAppClick = () => {
    const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '5511999999999';
    const message = "Olá! Gostaria de saber mais sobre o tratamento Invisalign";
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  const benefits = [
    {
      icon: Eye,
      title: "Invisível",
      description: "Alinhadores transparentes praticamente imperceptíveis."
    },
    {
      icon: RotateCcw,
      title: "Removível",
      description: "Retire para comer e higienizar normalmente."
    },
    {
      icon: Heart,
      title: "Confortável",
      description: "Sem fios, brackets ou desconforto metálico."
    },
    {
      icon: CheckCircle,
      title: "Eficaz",
      description: "Resultados comprovados cientificamente."
    }
  ];

  const steps = [
    {
      number: "01",
      title: "Avaliação",
      description: "Consulta e planejamento personalizado."
    },
    {
      number: "02",
      title: "Moldagem",
      description: "Escaneamento 3D de precisão."
    },
    {
      number: "03",
      title: "Tratamento",
      description: "Recebe seus alinhadores."
    },
    {
      number: "04",
      title: "Acompanhamento",
      description: "Monitoramento do progresso."
    }
  ];

  return (
    <section 
      ref={sectionRef}
      id="invisalign" 
      className="py-24 bg-gradient-to-br from-gray-50 to-white relative overflow-hidden" 
      style={{backgroundImage: 'url("/hero-2.png")', backgroundSize: 'cover', backgroundPosition: 'center', backgroundAttachment: 'fixed'}}
    >
      
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-[#29ABE0]/10 to-[#115DA8]/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-tr from-[#0aabe0]/10 to-transparent rounded-full blur-3xl"></div>
      
      <div className="container mx-auto px-6 lg:px-8 relative z-10">

        <div className={`text-center mb-20 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-800 mb-6">
            Por que <span className="text-[#29ABE0]">Invis</span><span className="text-[#115DA8]">align</span>?
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            O sistema de alinhadores mais avançado do mundo para transformar seu sorriso.
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-[#29ABE0] to-[#115DA8] mx-auto mt-6 rounded-full"></div>
        </div>

        <div className="grid lg:grid-cols-4 gap-8 mb-24">
          {benefits.map((benefit, index) => (
            <div 
              key={index} 
              className={`group transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: `${index * 150 + 300}ms` }}
            >
              <div className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-100 hover:border-[#29ABE0]/30 relative overflow-hidden">
                {/* Card Background Gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-white to-gray-50/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                {/* Content */}
                <div className="relative z-10">
                  <div className="w-16 h-16 bg-gradient-to-br from-[#29ABE0] to-[#115DA8] rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-all duration-500 shadow-lg">
                    <benefit.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-[#115DA8] transition-colors duration-300">{benefit.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{benefit.description}</p>
                </div>

                {/* Animated Border */}
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-[#29ABE0] to-[#115DA8] opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10 blur-sm"></div>
                <div className="absolute inset-[1px] rounded-3xl bg-white"></div>
              </div>
            </div>
          ))}
        </div>

        <div className={`bg-gradient-to-r from-white via-gray-50 to-white rounded-[2rem] lg:rounded-[3rem] p-6 sm:p-8 lg:p-12 mb-16 lg:mb-24 shadow-2xl border border-gray-200/50 relative overflow-hidden transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{ transitionDelay: '1050ms' }}>
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-5">
            <div className="absolute top-10 left-10 w-32 h-32 bg-[#29ABE0] rounded-full blur-3xl"></div>
            <div className="absolute bottom-10 right-10 w-40 h-40 bg-[#115DA8] rounded-full blur-3xl"></div>
          </div>
          
          <div className="relative z-10 space-y-8 lg:space-y-0 lg:grid lg:grid-cols-2 lg:gap-16 lg:items-center">
            {/* Text Content */}
            <div className="text-center lg:text-left space-y-6">
              <h3 className="text-3xl sm:text-4xl lg:text-4xl font-bold text-gray-800 leading-tight">
                Transformação <span className="text-[#29ABE0]">Comprovada</span>
              </h3>
              <p className="text-lg sm:text-xl text-gray-600 leading-relaxed max-w-lg mx-auto lg:mx-0">
                Milhões de pessoas já transformaram seus sorrisos com Invisalign. Resultados eficazes para casos simples e complexos.
              </p>

              {/* Stats Cards - Mobile First */}
              <div className="grid grid-cols-2 gap-4 sm:gap-6 max-w-sm mx-auto lg:max-w-none lg:mx-0">
                <div className="text-center bg-white rounded-2xl p-4 sm:p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100">
                  <div className="text-3xl sm:text-4xl font-bold text-[#29ABE0] mb-2">14M+</div>
                  <div className="text-gray-600 text-sm sm:text-base font-medium">Pessoas Tratadas</div>
                </div>
                <div className="text-center bg-white rounded-2xl p-4 sm:p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100">
                  <div className="text-3xl sm:text-4xl font-bold text-[#115DA8] mb-2">96%</div>
                  <div className="text-gray-600 text-sm sm:text-base font-medium">Satisfação</div>
                </div>
              </div>

              {/* CTA Button - Mobile Optimized */}
              <div className="flex justify-center lg:justify-start">
                <Button
                  onClick={handleWhatsAppClick}
                  className="w-full sm:w-auto max-w-sm sm:max-w-none bg-gradient-to-r from-[#25D366] to-[#128C7E] hover:from-[#1DB954] hover:to-[#0F7B6C] text-white font-bold px-8 py-4 rounded-2xl text-lg shadow-xl hover:shadow-2xl hover:shadow-[#25D366]/40 transition-all duration-300 group transform hover:scale-105 hover:-translate-y-1 border border-[#25D366]/20 hover:border-[#25D366]/40 overflow-hidden min-h-[56px]"
                >
                  {/* Animated Background Shimmer */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out"></div>
                  
                  {/* Content */}
                  <div className="relative z-10 flex items-center justify-center">
                    {/* WhatsApp Icon SVG */}
                    <svg 
                      className="w-5 h-5 mr-3 group-hover:scale-125 group-hover:-rotate-6 transition-all duration-300 drop-shadow-lg flex-shrink-0" 
                      fill="currentColor" 
                      viewBox="0 0 24 24"
                    >
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893A11.821 11.821 0 0020.531 3.488"/>
                    </svg>
                    <span className="font-bold tracking-wide">Falar no WhatsApp</span>
                  </div>

                  {/* Glowing Border Effect */}
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-[#25D366] to-[#128C7E] opacity-0 group-hover:opacity-20 blur-md transition-opacity duration-300 -z-10"></div>
                </Button>
              </div>
            </div>

            {/* Before/After Images - Vertical Layout */}
            <div className="space-y-6 w-full">
              {/* Before Image */}
              <div className="bg-white rounded-2xl lg:rounded-3xl p-4 lg:p-6 shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-1 border border-red-100">
                <div className="flex items-center justify-between mb-3 lg:mb-4">
                  <div className="w-16 h-10 lg:w-20 lg:h-12 bg-gradient-to-br from-red-500 to-red-600 rounded-xl lg:rounded-2xl flex items-center justify-center shadow-lg">
                    <span className="text-white font-bold text-xs lg:text-sm">Antes</span>
                  </div>
                  <div className="w-2 h-2 bg-red-400 rounded-full animate-pulse"></div>
                </div>
                <img
                  src="/invisalign/antes.png"
                  alt="Antes do tratamento"
                  className="w-full h-32 sm:h-36 lg:h-40 object-cover rounded-xl lg:rounded-2xl ring-2 ring-red-100"
                />
              </div>

              {/* After Image */}
              <div className="bg-white rounded-2xl lg:rounded-3xl p-4 lg:p-6 shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-1 border border-green-100">
                <div className="flex items-center justify-between mb-3 lg:mb-4">
                  <div className="w-16 h-10 lg:w-20 lg:h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-xl lg:rounded-2xl flex items-center justify-center shadow-lg">
                    <span className="text-white font-bold text-xs lg:text-sm">Depois</span>
                  </div>
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                </div>
                <img
                  src="/invisalign/depois.png"
                  alt="Depois do tratamento"
                  className="w-full h-32 sm:h-36 lg:h-40 object-cover rounded-xl lg:rounded-2xl ring-2 ring-green-100"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Como Funciona - Mobile First */}
        <div ref={processRef} className={`text-center mb-12 sm:mb-16 lg:mb-20 transition-all duration-1000 ${isProcessVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{ transitionDelay: '200ms' }}>
          <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-800 mb-6 sm:mb-8 lg:mb-12">
            Como <span className="text-[#29ABE0]">Funciona</span>?
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 px-2 sm:px-0">
            {steps.map((step, index) => (
              <div 
                key={index} 
                className={`group transition-all duration-1000 ${isProcessVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ transitionDelay: `${index * 150 + 600}ms` }}
              >
                <div className="bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-8 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-100 hover:border-[#29ABE0]/30 relative overflow-hidden">
                  {/* Background Pattern */}
                  <div className="absolute inset-0 bg-gradient-to-br from-white to-gray-50/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  
                  {/* Content */}
                  <div className="relative z-10">
                    <div className="w-12 sm:w-16 h-12 sm:h-16 bg-gradient-to-br from-[#29ABE0] to-[#115DA8] rounded-xl sm:rounded-2xl flex items-center justify-center mx-auto mb-4 sm:mb-6 group-hover:scale-110 transition-all duration-500 shadow-lg">
                      <span className="text-white font-bold text-sm sm:text-lg">{step.number}</span>
                    </div>
                    <h4 className="text-lg sm:text-xl font-bold text-gray-800 mb-3 group-hover:text-[#115DA8] transition-colors duration-300">{step.title}</h4>
                    <p className="text-sm sm:text-base text-gray-600 leading-relaxed">{step.description}</p>
                  </div>

                  {/* Animated Border */}
                  <div className="absolute inset-0 rounded-2xl sm:rounded-3xl bg-gradient-to-r from-[#29ABE0] to-[#115DA8] opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10 blur-sm"></div>
                  <div className="absolute inset-[1px] rounded-2xl sm:rounded-3xl bg-white"></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Final - Desktop Version */}
                {/* CTA Final - Desktop Only (hidden on mobile) */}
        <div ref={ctaRef} className={`hidden sm:block text-center bg-white/90 backdrop-blur-sm rounded-2xl sm:rounded-3xl lg:rounded-[3rem] p-6 sm:p-8 lg:p-12 shadow-xl lg:shadow-2xl border border-gray-100 hover:border-[#29ABE0]/30 transition-all duration-1000 transform hover:-translate-y-1 lg:hover:-translate-y-2 relative overflow-hidden mx-4 sm:mx-0 ${
          isCTAVisible 
            ? 'opacity-100 translate-y-0' 
            : 'opacity-0 translate-y-8'
        }`} style={{ transitionDelay: '200ms' }}>
          {/* Background Gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#29ABE0]/5 via-transparent to-[#115DA8]/5 opacity-0 hover:opacity-100 transition-opacity duration-500"></div>
          
          <div className="relative z-10">
            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-800 mb-4 sm:mb-6">
              Pronto para Transformar seu Sorriso?
            </h3>
            <p className="text-base sm:text-lg lg:text-xl text-gray-600 mb-6 sm:mb-8 max-w-3xl mx-auto leading-relaxed">
              Descubra como o Invisalign pode transformar seu sorriso com total discrição e conforto. Agende sua avaliação agora!
            </p>
            <div className="flex justify-center">
              <div className="w-full max-w-xs sm:max-w-none">
                <Button
                  onClick={handleWhatsAppClick}
                  className="relative w-full sm:w-auto bg-gradient-to-r from-[#25D366] to-[#128C7E] hover:from-[#1DB954] hover:to-[#0F7B6C] text-white font-bold px-6 py-3 sm:px-8 sm:py-4 lg:px-12 lg:py-6 rounded-2xl sm:rounded-3xl text-sm sm:text-lg lg:text-xl shadow-xl hover:shadow-2xl hover:shadow-[#25D366]/40 transition-all duration-300 group transform hover:scale-105 hover:-translate-y-1 lg:hover:-translate-y-2 border border-[#25D366]/20 hover:border-[#25D366]/40 overflow-hidden"
                >
                {/* Animated Background Shimmer */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out"></div>
                
                {/* Content */}
                <div className="relative z-10 flex items-center justify-center">
                  {/* WhatsApp Icon SVG */}
                  <svg 
                    className="w-4 sm:w-5 lg:w-6 h-4 sm:h-5 lg:h-6 mr-2 sm:mr-3 lg:mr-4 group-hover:scale-125 group-hover:-rotate-6 transition-all duration-300 drop-shadow-lg flex-shrink-0" 
                    fill="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893A11.821 11.821 0 0020.531 3.488"/>
                  </svg>
                  <span className="font-bold tracking-wide text-shadow-sm">
                    Quero meu Invisalign
                  </span>
                </div>

                  {/* Glowing Border Effect */}
                  <div className="absolute inset-0 rounded-2xl sm:rounded-3xl bg-gradient-to-r from-[#25D366] to-[#128C7E] opacity-0 group-hover:opacity-20 blur-md transition-opacity duration-300 -z-10"></div>
                </Button>
              </div>
            </div>
          </div>
        </div>        
        {/* CTA Final - Mobile Only Version */}
        <div className={`sm:hidden text-center bg-white/90 backdrop-blur-sm rounded-xl p-4 shadow-lg border border-gray-100 mx-4 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{ transitionDelay: '1800ms' }}>
          <h3 className="text-xl font-bold text-gray-800 mb-3">
            Pronto para Transformar seu Sorriso?
          </h3>
          <p className="text-sm text-gray-600 mb-4 leading-relaxed">
            Agende sua avaliação agora!
          </p>
          <Button
            onClick={handleWhatsAppClick}
            className="w-full bg-gradient-to-r from-[#25D366] to-[#128C7E] hover:from-[#1DB954] hover:to-[#0F7B6C] text-white font-bold px-4 py-3 rounded-xl text-sm shadow-lg transition-all duration-300"
          >
            <div className="flex items-center justify-center">
              <svg 
                className="w-4 h-4 mr-2 flex-shrink-0" 
                fill="currentColor" 
                viewBox="0 0 24 24"
              >
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893A11.821 11.821 0 0020.531 3.488"/>
              </svg>
              <span className="font-bold">Quero meu Invisalign</span>
            </div>
          </Button>
        </div>
      </div>
    </section>
  );
};export default InvisalignSection;
