"use client";

import React, { useState, useEffect, useRef } from 'react';
import { MapPin, Clock, Phone, MessageCircle, Mail, Navigation, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';

const ContactSection = () => {
  const [activeTab, setActiveTab] = useState('contato');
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
    const doctorName = process.env.NEXT_PUBLIC_DOCTOR_NAME || 'Dr. Eduardo';
    const message = `Olá! Gostaria de agendar uma consulta para Invisalign com ${doctorName}`;
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  const getBusinessHours = () => {
    const morningStart = process.env.NEXT_PUBLIC_MORNING_START || '8:30';
    const morningEnd = process.env.NEXT_PUBLIC_MORNING_END || '11:30';
    const afternoonStart = process.env.NEXT_PUBLIC_AFTERNOON_START || '13:30';
    const afternoonEnd = process.env.NEXT_PUBLIC_AFTERNOON_END || '18:00';
    return `${morningStart}-${morningEnd} / ${afternoonStart}-${afternoonEnd}`;
  };

  const getBusinessHoursDisplay = () => {
    const morningStart = process.env.NEXT_PUBLIC_MORNING_START || '8:30';
    const morningEnd = process.env.NEXT_PUBLIC_MORNING_END || '11:30';
    const afternoonStart = process.env.NEXT_PUBLIC_AFTERNOON_START || '13:30';
    const afternoonEnd = process.env.NEXT_PUBLIC_AFTERNOON_END || '18:00';
    return (
      <div className="text-right">
        <div className="text-[#29ABE0] font-medium text-sm sm:text-base">{morningStart} - {morningEnd}</div>
        <div className="text-[#29ABE0] font-medium text-sm sm:text-base">{afternoonStart} - {afternoonEnd}</div>
      </div>
    );
  };

  const getFormattedFixedPhone = () => {
    const phoneNumber = process.env.NEXT_PUBLIC_PHONE_NUMBER || '5151461933';
    // Assume formato 5151461933, converte para (51) 5146-1933
    if (phoneNumber.length === 10) {
      return `(${phoneNumber.substring(0, 2)}) ${phoneNumber.substring(2, 6)}-${phoneNumber.substring(6)}`;
    }
    return phoneNumber;
  };

  const handleFixedPhoneClick = () => {
    const phoneNumber = process.env.NEXT_PUBLIC_PHONE_NUMBER || '5151461933';
    window.open(`tel:${phoneNumber}`, '_self');
  };

  const getClinicEmail = () => {
    return process.env.NEXT_PUBLIC_CLINIC_EMAIL || 'contato@dentalprime.com';
  };

  const getClinicCity = () => {
    const address = process.env.NEXT_PUBLIC_CLINIC_ADDRESS || 'Rua das Flores, 123 - São Paulo, SP';
    const parts = address.split('. ');
    if (parts.length > 1) {
      return parts[1].split('/')[0]?.trim() || 'São Paulo';
    }
    const dashParts = address.split(' - ');
    return dashParts.length > 1 ? dashParts[1].split(',')[0]?.trim() || 'São Paulo' : 'São Paulo';
  };

  const handleEmailClick = () => {
    const email = getClinicEmail();
    window.open(`mailto:${email}`, '_blank');
  };

  const handlePhoneClick = () => {
    const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '5511999999999';
    window.open(`tel:+${whatsappNumber}`, '_self');
  };

  const formatPhoneNumber = (phoneNumber: string) => {
    // Assume formato 5511999999999, converte para (11) 99999-9999
    if (phoneNumber.length === 13 && phoneNumber.startsWith('55')) {
      const areaCode = phoneNumber.substring(2, 4);
      const firstPart = phoneNumber.substring(4, 9);
      const secondPart = phoneNumber.substring(9, 13);
      return `(${areaCode}) ${firstPart}-${secondPart}`;
    }
    return phoneNumber;
  };

  const getFormattedPhone = () => {
    const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '5511999999999';
    return formatPhoneNumber(whatsappNumber);
  };

  const handleDirections = () => {
    const address = process.env.NEXT_PUBLIC_CLINIC_ADDRESS || 'Rua das Flores, 123 - São Paulo, SP';
    const encodedAddress = encodeURIComponent(address);
    window.open(`https://www.google.com/maps/dir//${encodedAddress}`, '_blank');
  };

  const getClinicAddress = () => {
    return process.env.NEXT_PUBLIC_CLINIC_ADDRESS || 'Rua das Flores, 123 - São Paulo, SP';
  };

  const getMapEmbedUrl = () => {
    const defaultUrl = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3470.5558762287!2d-51.15107!3d-29.759722!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x951944a71c4c0c4f%3A0x47dfb72f4e11d379!2sR.%20Pres.%20Roosevelt%2C%20811%20-%20Centro%2C%20S%C3%A3o%20Leopoldo%20-%20RS%2C%2093010-250!5e0!3m2!1spt-BR!2sbr!4v1729787654321!5m2!1spt-BR!2sbr";
    return process.env.NEXT_PUBLIC_MAP_EMBED_URL || defaultUrl;
  };

  const getSaturdayHours = () => {
    return process.env.NEXT_PUBLIC_SATURDAY_HOURS || 'Fechado';
  };

  const getSundayHours = () => {
    return process.env.NEXT_PUBLIC_SUNDAY_HOURS || 'Fechado';
  };

  return (
    <section ref={sectionRef} id="contact" className="py-12 sm:py-16 lg:py-24 bg-gradient-to-br from-gray-50 via-white to-gray-100 relative overflow-hidden">
      {/* Background Elements - Mobile Optimized */}
      <div className="absolute top-4 sm:top-10 left-2 sm:left-10 w-32 sm:w-72 h-32 sm:h-72 bg-gradient-to-br from-[#29ABE0]/5 to-[#115DA8]/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-4 sm:bottom-10 right-2 sm:right-10 w-48 sm:w-96 h-48 sm:h-96 bg-gradient-to-tr from-[#0aabe0]/5 to-transparent rounded-full blur-3xl"></div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header - Mobile First */}
        <div className={`text-center mb-12 sm:mb-16 lg:mb-20 transition-all duration-1000 ${
          isVisible 
            ? 'opacity-100 translate-y-0' 
            : 'opacity-0 translate-y-8'
        }`} style={{ transitionDelay: '200ms' }}>
          <div className="inline-flex items-center justify-center w-16 sm:w-20 h-16 sm:h-20 bg-gradient-to-br from-[#29ABE0] to-[#115DA8] rounded-2xl sm:rounded-3xl mb-4 sm:mb-6 shadow-2xl">
            <MapPin className="w-8 sm:w-10 h-8 sm:h-10 text-white" />
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-gray-800 mb-4 sm:mb-6 leading-tight px-2">
            Entre em <span className="text-[#29ABE0]">Contato</span>
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-gray-600 leading-relaxed max-w-3xl mx-auto px-4 sm:px-0">
            Agende sua avaliação e transforme seu sorriso com o melhor especialista em Invisalign de {getClinicCity()}.
          </p>
          <div className="w-16 sm:w-24 h-1 bg-gradient-to-r from-[#29ABE0] to-[#115DA8] mx-auto mt-4 sm:mt-6 rounded-full"></div>
        </div>

        {/* Tabs Navigation - Mobile Optimized */}
        <div className={`flex justify-center mb-8 sm:mb-10 lg:mb-12 px-2 transition-all duration-1000 ${
          isVisible 
            ? 'opacity-100 translate-y-0' 
            : 'opacity-0 translate-y-8'
        }`} style={{ transitionDelay: '600ms' }}>
          <div className="bg-white/90 backdrop-blur-sm rounded-xl sm:rounded-2xl p-1 sm:p-2 shadow-lg border border-gray-100 w-full max-w-lg sm:max-w-none sm:w-auto">
            <button
              onClick={() => setActiveTab('contato')}
              className={`px-3 sm:px-6 py-2 sm:py-3 rounded-lg sm:rounded-xl font-medium transition-all duration-300 text-sm sm:text-base w-full sm:w-auto ${
                activeTab === 'contato'
                  ? 'bg-[#29ABE0] text-white shadow-lg'
                  : 'text-gray-600 hover:text-[#29ABE0]'
              }`}
            >
              Contato
            </button>
            <button
              onClick={() => setActiveTab('localizacao')}
              className={`px-3 sm:px-6 py-2 sm:py-3 rounded-lg sm:rounded-xl font-medium transition-all duration-300 text-sm sm:text-base w-full sm:w-auto ${
                activeTab === 'localizacao'
                  ? 'bg-[#29ABE0] text-white shadow-lg'
                  : 'text-gray-600 hover:text-[#29ABE0]'
              }`}
            >
              Localização
            </button>
            <button
              onClick={() => setActiveTab('horarios')}
              className={`px-3 sm:px-6 py-2 sm:py-3 rounded-lg sm:rounded-xl font-medium transition-all duration-300 text-sm sm:text-base w-full sm:w-auto ${
                activeTab === 'horarios'
                  ? 'bg-[#29ABE0] text-white shadow-lg'
                  : 'text-gray-600 hover:text-[#29ABE0]'
              }`}
            >
              Horários
            </button>
          </div>
        </div>

        {/* Content Tabs - Mobile First */}
        <div className={`mb-12 sm:mb-16 lg:mb-20 transition-all duration-1000 ${
          isVisible 
            ? 'opacity-100 translate-y-0' 
            : 'opacity-0 translate-y-8'
        }`} style={{ transitionDelay: '800ms' }}>
          {/* Aba Contato - Mobile Optimized */}
          {activeTab === 'contato' && (
            <div className="animate-fade-in">
              {/* Cards de Contato - Stack on Mobile */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 max-w-5xl mx-auto px-2 sm:px-0">
                {/* WhatsApp */}
                <div className={`bg-white/90 backdrop-blur-sm rounded-2xl sm:rounded-3xl p-6 sm:p-8 border border-gray-100 hover:border-[#25D366]/30 transition-all duration-1000 transform hover:-translate-y-1 group text-center ${
                  isVisible 
                    ? 'opacity-100 translate-y-0' 
                    : 'opacity-0 translate-y-8'
                }`} style={{ transitionDelay: '1000ms' }}>
                  <div className="w-12 sm:w-16 h-12 sm:h-16 bg-gradient-to-br from-[#25D366] to-[#128C7E] rounded-xl sm:rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300 mx-auto mb-4 sm:mb-6">
                    <MessageCircle className="w-6 sm:w-8 h-6 sm:h-8 text-white" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-gray-800 mb-2">WhatsApp</h3>
                  <p className="text-sm sm:text-base text-gray-600 mb-4 sm:mb-6">{getFormattedPhone()}</p>
                  <Button
                    onClick={handleWhatsAppClick}
                    className="bg-gradient-to-r from-[#25D366] to-[#128C7E] hover:from-[#1DB954] hover:to-[#0F7B6C] text-white px-6 sm:px-8 py-2.5 sm:py-3 rounded-xl sm:rounded-2xl font-medium transition-all duration-300 w-full text-sm sm:text-base"
                  >
                    Conversar Agora
                  </Button>
                </div>

                {/* Telefone */}
                <div className={`bg-white/90 backdrop-blur-sm rounded-2xl sm:rounded-3xl p-6 sm:p-8 border border-gray-100 hover:border-[#29ABE0]/30 transition-all duration-1000 transform hover:-translate-y-1 group text-center ${
                  isVisible 
                    ? 'opacity-100 translate-y-0' 
                    : 'opacity-0 translate-y-8'
                }`} style={{ transitionDelay: '1150ms' }}>
                  <div className="w-12 sm:w-16 h-12 sm:h-16 bg-gradient-to-br from-[#29ABE0] to-[#115DA8] rounded-xl sm:rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300 mx-auto mb-4 sm:mb-6">
                    <Phone className="w-6 sm:w-8 h-6 sm:h-8 text-white" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-gray-800 mb-2">Telefone</h3>
                  <p className="text-sm sm:text-base text-gray-600 mb-4 sm:mb-6">{getFormattedFixedPhone()}</p>
                  <Button
                    onClick={handleFixedPhoneClick}
                    variant="outline"
                    className="border-[#29ABE0] text-[#29ABE0] hover:bg-[#29ABE0] hover:text-white px-6 sm:px-8 py-2.5 sm:py-3 rounded-xl sm:rounded-2xl font-medium transition-all duration-300 w-full text-sm sm:text-base"
                  >
                    Ligar Agora
                  </Button>
                </div>

                {/* Email */}
                <div className={`bg-white/90 backdrop-blur-sm rounded-2xl sm:rounded-3xl p-6 sm:p-8 border border-gray-100 hover:border-[#115DA8]/30 transition-all duration-1000 transform hover:-translate-y-1 group text-center sm:col-span-2 lg:col-span-1 ${
                  isVisible 
                    ? 'opacity-100 translate-y-0' 
                    : 'opacity-0 translate-y-8'
                }`} style={{ transitionDelay: '1300ms' }}>
                  <div className="w-12 sm:w-16 h-12 sm:h-16 bg-gradient-to-br from-[#115DA8] to-[#29ABE0] rounded-xl sm:rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300 mx-auto mb-4 sm:mb-6">
                    <Mail className="w-6 sm:w-8 h-6 sm:h-8 text-white" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-gray-800 mb-2">Email</h3>
                  <p className="text-sm sm:text-base text-gray-600 mb-4 sm:mb-6">{getClinicEmail()}</p>
                  <Button
                    onClick={handleEmailClick}
                    variant="outline"
                    className="border-[#115DA8] text-[#115DA8] hover:bg-[#115DA8] hover:text-white px-6 sm:px-8 py-2.5 sm:py-3 rounded-xl sm:rounded-2xl font-medium transition-all duration-300 w-full text-sm sm:text-base"
                  >
                    Enviar Email
                  </Button>
                </div>
              </div>
            </div>
          )}

          {/* Aba Localização - Mobile Optimized */}
          {activeTab === 'localizacao' && (
            <div className="animate-fade-in">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 px-2 sm:px-0">
                {/* Informações de Localização */}
                <div className="space-y-4 sm:space-y-6 order-2 lg:order-1">
                  <div className="bg-white/90 backdrop-blur-sm rounded-2xl sm:rounded-3xl p-6 sm:p-8 border border-gray-100">
                    <h3 className="text-xl sm:text-2xl font-bold text-gray-800 mb-4 sm:mb-6">Localização</h3>
                    <div className="space-y-3 sm:space-y-4">
                      <div className="flex items-start space-x-3">
                        <MapPin className="w-4 sm:w-5 h-4 sm:h-5 text-[#29ABE0] mt-1" />
                        <div>
                          <p className="font-medium text-gray-800 text-sm sm:text-base">{getClinicAddress()}</p>
                        </div>
                      </div>
                      <div className="flex items-start space-x-3">
                        <Navigation className="w-4 sm:w-5 h-4 sm:h-5 text-[#115DA8] mt-1" />
                        <div>
                          <p className="text-gray-600 text-sm sm:text-base">Fácil acesso</p>
                          <p className="text-gray-600 text-sm sm:text-base">Estacionamento disponível</p>
                        </div>
                      </div>
                    </div>
                    <Button
                      onClick={handleDirections}
                      className="w-full mt-4 sm:mt-6 bg-gradient-to-r from-[#29ABE0] to-[#115DA8] hover:from-[#115DA8] hover:to-[#29ABE0] text-white py-2.5 sm:py-3 rounded-xl sm:rounded-2xl font-medium transition-all duration-300 text-sm sm:text-base"
                    >
                      <Navigation className="w-4 h-4 mr-2" />
                      Como Chegar
                    </Button>
                  </div>
                </div>

                {/* Mapa Interativo - Mobile First */}
                <div className="lg:col-span-2 order-1 lg:order-2">
                  <div className="bg-white/90 backdrop-blur-sm rounded-2xl sm:rounded-3xl p-3 sm:p-4 border border-gray-100 h-[300px] sm:h-[400px] lg:h-[500px]">
                    <iframe
                      src={getMapEmbedUrl()}
                      width="100%"
                      height="100%"
                      style={{ border: 0, borderRadius: '16px' }}
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      title="Localização Dr. Eduardo - Invisalign"
                      className="rounded-xl sm:rounded-2xl"
                    ></iframe>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Aba Horários - Mobile Optimized */}
          {activeTab === 'horarios' && (
            <div className="animate-fade-in">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 px-2 sm:px-0">
                {/* Horários de Funcionamento - Mobile First */}
                <div className="bg-white/90 backdrop-blur-sm rounded-2xl sm:rounded-3xl p-6 sm:p-8 border border-gray-100">
                  <div className="flex items-center space-x-3 sm:space-x-4 mb-6 sm:mb-8">
                    <div className="w-12 sm:w-16 h-12 sm:h-16 bg-gradient-to-br from-[#29ABE0] to-[#115DA8] rounded-xl sm:rounded-2xl flex items-center justify-center shadow-lg">
                      <Clock className="w-6 sm:w-8 h-6 sm:h-8 text-white" />
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold text-gray-800">Horário de Funcionamento</h3>
                  </div>
                  
                  <div className="space-y-3 sm:space-y-4">
                    <div className="flex justify-between items-center p-3 sm:p-4 bg-gray-50 rounded-xl sm:rounded-2xl">
                      <span className="font-medium text-gray-800 text-sm sm:text-base">Segunda-feira</span>
                      {getBusinessHoursDisplay()}
                    </div>
                    <div className="flex justify-between items-center p-3 sm:p-4 bg-gray-50 rounded-xl sm:rounded-2xl">
                      <span className="font-medium text-gray-800 text-sm sm:text-base">Terça-feira</span>
                      {getBusinessHoursDisplay()}
                    </div>
                    <div className="flex justify-between items-center p-3 sm:p-4 bg-gray-50 rounded-xl sm:rounded-2xl">
                      <span className="font-medium text-gray-800 text-sm sm:text-base">Quarta-feira</span>
                      {getBusinessHoursDisplay()}
                    </div>
                    <div className="flex justify-between items-center p-3 sm:p-4 bg-gray-50 rounded-xl sm:rounded-2xl">
                      <span className="font-medium text-gray-800 text-sm sm:text-base">Quinta-feira</span>
                      {getBusinessHoursDisplay()}
                    </div>
                    <div className="flex justify-between items-center p-3 sm:p-4 bg-gray-50 rounded-xl sm:rounded-2xl">
                      <span className="font-medium text-gray-800 text-sm sm:text-base">Sexta-feira</span>
                      {getBusinessHoursDisplay()}
                    </div>
                    
                    <div className="flex justify-between items-center p-3 sm:p-4 bg-red-50 rounded-xl sm:rounded-2xl">
                      <span className="font-medium text-gray-800 text-sm sm:text-base">Sábado</span>
                      <span className="text-red-500 font-medium text-sm sm:text-base">{getSaturdayHours()}</span>
                    </div>
                    <div className="flex justify-between items-center p-3 sm:p-4 bg-red-50 rounded-xl sm:rounded-2xl">
                      <span className="font-medium text-gray-800 text-sm sm:text-base">Domingo</span>
                      <span className="text-red-500 font-medium text-sm sm:text-base">{getSundayHours()}</span>
                    </div>
                  </div>
                </div>

                {/* Agendamento Rápido - Mobile Optimized */}
                <div className="bg-white/90 backdrop-blur-sm rounded-2xl sm:rounded-3xl p-6 sm:p-8 border border-gray-100">
                  <div className="flex items-center space-x-3 sm:space-x-4 mb-6 sm:mb-8">
                    <div className="w-12 sm:w-16 h-12 sm:h-16 bg-gradient-to-br from-[#25D366] to-[#128C7E] rounded-xl sm:rounded-2xl flex items-center justify-center shadow-lg">
                      <Calendar className="w-6 sm:w-8 h-6 sm:h-8 text-white" />
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold text-gray-800">Agendamento Rápido</h3>
                  </div>
                  
                  <div className="space-y-4 sm:space-y-6">
                    <div className="p-4 sm:p-6 bg-gradient-to-r from-[#29ABE0]/10 to-[#115DA8]/10 rounded-xl sm:rounded-2xl">
                      <h4 className="font-bold text-gray-800 mb-2 text-sm sm:text-base">Consulta de Avaliação</h4>
                      <p className="text-gray-600 mb-3 sm:mb-4 text-sm sm:text-base">Consulta para avaliar seu caso e apresentar o plano de tratamento personalizado.</p>
                      <div className="flex items-center space-x-2 text-[#29ABE0] font-medium text-xs sm:text-sm">
                        <Clock className="w-3 sm:w-4 h-3 sm:h-4" />
                        <span>Duração: 45 minutos</span>
                      </div>
                    </div>
                    
                    <div className="p-4 sm:p-6 bg-gradient-to-r from-[#25D366]/10 to-[#128C7E]/10 rounded-xl sm:rounded-2xl">
                      <h4 className="font-bold text-gray-800 mb-2 text-sm sm:text-base">Consulta de Acompanhamento</h4>
                      <p className="text-gray-600 mb-3 sm:mb-4 text-sm sm:text-base">Para pacientes em tratamento, verificação do progresso e ajustes necessários.</p>
                      <div className="flex items-center space-x-2 text-[#25D366] font-medium text-xs sm:text-sm">
                        <Clock className="w-3 sm:w-4 h-3 sm:h-4" />
                        <span>Duração: 30 minutos</span>
                      </div>
                    </div>

                    <Button
                      onClick={handleWhatsAppClick}
                      className="w-full bg-gradient-to-r from-[#25D366] to-[#128C7E] hover:from-[#1DB954] hover:to-[#0F7B6C] text-white py-3 sm:py-4 rounded-xl sm:rounded-2xl font-medium transition-all duration-300 text-base sm:text-lg"
                    >
                      <Calendar className="w-4 sm:w-5 h-4 sm:h-5 mr-2" />
                      Agendar Consulta
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* CTA Final - Redesigned for Mobile */}
        <div className="relative mx-3 sm:mx-6 lg:mx-auto max-w-4xl">
          {/* Main Card */}
          <div className="relative bg-gradient-to-br from-white via-gray-50/80 to-white backdrop-blur-sm rounded-3xl lg:rounded-[2rem] p-6 sm:p-8 lg:p-12 shadow-xl border border-gray-200/50 overflow-hidden">
            {/* Animated Background Elements */}
            <div className="absolute top-0 left-0 w-32 sm:w-48 h-32 sm:h-48 bg-gradient-to-br from-[#29ABE0]/10 to-transparent rounded-full blur-2xl animate-pulse"></div>
            <div className="absolute bottom-0 right-0 w-40 sm:w-56 h-40 sm:h-56 bg-gradient-to-tl from-[#115DA8]/10 to-transparent rounded-full blur-2xl animate-pulse delay-1000"></div>

            {/* Content */}
            <div className="relative z-10 text-center">
              {/* Title */}
              <h3 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold bg-gradient-to-r from-gray-800 via-gray-700 to-gray-800 bg-clip-text text-transparent mb-4 sm:mb-6 leading-tight">
                Pronto para Transformar
                <br className="hidden sm:block" />
                <span className="text-[#29ABE0]">seu Sorriso?</span>
              </h3>

              {/* Video */}
              <div className="mb-8 sm:mb-10 lg:mb-12 max-w-2xl mx-auto">
                <video
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-auto rounded-2xl shadow-2xl"
                >
                  <source src="/invisalign/video1.mp4" type="video/mp4" />
                  Seu navegador não suporta o elemento de vídeo.
                </video>
              </div>

              {/* CTA Buttons - Stack on Mobile */}
              <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center">
                {/* Primary WhatsApp Button */}
                <Button
                  onClick={handleWhatsAppClick}
                  className="group relative bg-gradient-to-r from-[#25D366] via-[#1DA953] to-[#128C7E] hover:from-[#1DB954] hover:via-[#16A34A] hover:to-[#0F7B6C] text-white font-bold px-6 sm:px-8 lg:px-10 py-4 sm:py-5 lg:py-6 rounded-2xl sm:rounded-3xl text-base sm:text-lg lg:text-xl shadow-2xl hover:shadow-[#25D366]/30 transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 border border-[#25D366]/20 hover:border-[#25D366]/40 overflow-hidden w-full sm:w-auto min-h-[56px] sm:min-h-[64px]"
                >
                  {/* Shimmer Effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/25 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out"></div>

                  {/* Button Content */}
                  <div className="relative z-10 flex items-center justify-center">
                    <svg className="w-5 sm:w-6 h-5 sm:h-6 mr-3 group-hover:scale-110 transition-transform duration-300" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893A11.821 11.821 0 0020.531 3.488"/>
                    </svg>
                    <span className="font-bold">Agendar Avaliação</span>
                  </div>
                </Button>

                {/* Secondary Phone Button */}
                <Button
                  onClick={handlePhoneClick}
                  variant="outline"
                  className="group border-2 border-[#29ABE0] text-[#29ABE0] hover:bg-[#29ABE0] hover:text-white font-semibold px-6 sm:px-8 lg:px-10 py-4 sm:py-5 lg:py-6 rounded-2xl sm:rounded-3xl text-base sm:text-lg lg:text-xl transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 w-full sm:w-auto min-h-[56px] sm:min-h-[64px] shadow-lg hover:shadow-xl"
                >
                  <Phone className="w-5 sm:w-6 h-5 sm:h-6 mr-3 group-hover:scale-110 transition-transform duration-300" />
                  <span className="font-bold">Ligar Agora</span>
                </Button>
              </div>

              {/* Trust Indicators */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mt-8 sm:mt-10 lg:mt-12 pt-6 sm:pt-8 border-t border-gray-200/50">
                <div className="text-center">
                  <div className="text-2xl sm:text-3xl font-bold text-[#29ABE0] mb-1">100%</div>
                  <div className="text-xs sm:text-sm text-gray-600 font-medium">Avaliação</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl sm:text-3xl font-bold text-[#115DA8] mb-1">15+</div>
                  <div className="text-xs sm:text-sm text-gray-600 font-medium">Anos Experiência</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
