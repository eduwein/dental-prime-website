"use client";

import React from 'react';
import { Instagram, Facebook, Phone, Mail, MapPin, MessageCircle } from 'lucide-react';

const Footer = () => {
  const handleWhatsAppClick = () => {
    const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '5511999999999';
    const message = "Olá! Gostaria de mais informações sobre o tratamento Invisalign";
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  const getFormattedWhatsApp = () => {
    const phoneNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '5511999999999';
    // Assume formato 5511999999999, converte para (11) 99999-9999
    if (phoneNumber.length === 13) {
      return `(${phoneNumber.substring(2, 4)}) ${phoneNumber.substring(4, 9)}-${phoneNumber.substring(9)}`;
    }
    return phoneNumber;
  };

  const getClinicAddress = () => {
    return process.env.NEXT_PUBLIC_CLINIC_ADDRESS || 'Rua das Flores, 123 - São Paulo, SP';
  };

  const getClinicStreetAddress = () => {
    const fullAddress = getClinicAddress();
    const parts = fullAddress.split('. ');
    return parts.length > 1 ? parts[0] : fullAddress;
  };

  const getClinicCityState = () => {
    const fullAddress = getClinicAddress();
    const parts = fullAddress.split('. ');
    return parts.length > 1 ? parts[1] : '';
  };

  const getClinicEmail = () => {
    return process.env.NEXT_PUBLIC_CLINIC_EMAIL || 'contato@dentalprime.com';
  };

  const getInstagramUrl = () => {
    return process.env.NEXT_PUBLIC_DOCTOR_INSTAGRAM_URL || 'https://www.instagram.com/';
  };

  const getFacebookUrl = () => {
    return process.env.NEXT_PUBLIC_DOCTOR_FACEBOOK_URL || 'https://www.facebook.com/';
  };

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white py-20 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-10 left-10 w-64 h-64 bg-gradient-to-br from-[#29ABE0]/5 to-[#115DA8]/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-gradient-to-tr from-[#0aabe0]/5 to-transparent rounded-full blur-3xl"></div>
      
      <div className="container mx-auto px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* Informações da Clínica */}
          <div className="space-y-6">
              <div className="mb-6">
              <img
                src="/invisalign/dentalprime-branco.png"
                alt="DentalPrime Logo"
                className="h-20 sm:h-24 lg:h-28 w-auto mb-2 rounded-2xl"
              />
            </div>
            <div className="space-y-4">
              <div className="flex items-start space-x-4 p-4 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 hover:border-[#29ABE0]/30 transition-all duration-300">
                <div className="w-10 h-10 bg-gradient-to-br from-[#29ABE0] to-[#115DA8] rounded-xl flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-white font-medium">{getClinicStreetAddress()}</p>
                  <p className="text-gray-400 text-sm">{getClinicCityState()}</p>
                </div>
              </div>
              <div className="flex items-center space-x-4 p-4 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 hover:border-[#29ABE0]/30 transition-all duration-300">
                <div className="w-10 h-10 bg-gradient-to-br from-[#25D366] to-[#128C7E] rounded-xl flex items-center justify-center">
                  <Phone className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-white font-medium">{getFormattedWhatsApp()}</p>
                  <p className="text-gray-400 text-sm">WhatsApp disponível</p>
                </div>
              </div>
              <div className="flex items-center space-x-4 p-4 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 hover:border-[#29ABE0]/30 transition-all duration-300">
                <div className="w-10 h-10 bg-gradient-to-br from-[#115DA8] to-[#29ABE0] rounded-xl flex items-center justify-center">
                  <Mail className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-white font-medium">{getClinicEmail()}</p>
                  <p className="text-gray-400 text-sm">Resposta em 24h</p>
                </div>
              </div>
            </div>

            {/* Redes Sociais */}
            <div>
              <h4 className="font-semibold text-white mb-4 flex items-center">
                <div className="w-6 h-6 bg-gradient-to-br from-[#E1306C] to-[#405DE6] rounded-lg flex items-center justify-center mr-3">
                  <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                  </svg>
                </div>
                Siga-nos
              </h4>
              <div className="flex space-x-4">
                <a
                  href={getInstagramUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative w-12 h-12 bg-gradient-to-br from-[#E1306C] via-[#F56040] to-[#FFDC80] rounded-2xl flex items-center justify-center hover:scale-110 transition-all duration-300 overflow-hidden"
                >
                  <Instagram className="w-6 h-6 text-white relative z-10" />
                  <div className="absolute inset-0 bg-gradient-to-br from-[#E1306C] to-[#405DE6] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </a>
                <a
                  href={getFacebookUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative w-12 h-12 bg-[#1877F2] rounded-2xl flex items-center justify-center hover:scale-110 transition-all duration-300 overflow-hidden"
                >
                  <Facebook className="w-6 h-6 text-white relative z-10" />
                  <div className="absolute inset-0 bg-gradient-to-br from-[#1877F2] to-[#42B883] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </a>
              </div>
            </div>
          </div>

          {/* Navegação, CTA e Redes Sociais */}
          <div className="space-y-8">
            {/* Navegação */}
            <div>
              <h3 className="text-xl font-bold text-white mb-6 flex items-center">
                <div className="w-8 h-8 bg-gradient-to-br from-[#29ABE0] to-[#115DA8] rounded-lg flex items-center justify-center mr-3">
                  <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 15a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
                  </svg>
                </div>
                Navegação
              </h3>
              <div className="grid grid-cols-2 gap-3 mb-8">
                {[
                  { name: 'Início', id: 'hero' },
                  { name: 'Dr. Eduardo', id: 'about' },
                  { name: 'Invisalign', id: 'invisalign' },
                  { name: 'Depoimentos', id: 'testimonials' },
                  { name: 'FAQ', id: 'faq' },
                  { name: 'Contato', id: 'contact' }
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className="text-left p-3 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 hover:border-[#29ABE0]/30 hover:bg-[#29ABE0]/5 text-gray-300 hover:text-white transition-all duration-300 group"
                  >
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-[#29ABE0] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                      <span className="text-sm font-medium">{item.name}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* CTA */}
            <div>
              <h3 className="text-xl font-bold text-white mb-6 flex items-center">
                <div className="w-8 h-8 bg-gradient-to-br from-[#25D366] to-[#128C7E] rounded-lg flex items-center justify-center mr-3">
                  <MessageCircle className="w-4 h-4 text-white" />
                </div>
                Agende sua Consulta
              </h3>
              <p className="text-gray-300 mb-6 leading-relaxed">
                Transforme seu sorriso com a tecnologia mais avançada em ortodontia invisível. Consulta sem compromisso!
              </p>
              
              {/* WhatsApp Button */}
              <div className="mb-8">
                <button
                  onClick={handleWhatsAppClick}
                  className="relative bg-gradient-to-r from-[#25D366] to-[#128C7E] hover:from-[#1DB954] hover:to-[#0F7B6C] text-white font-bold px-8 py-4 rounded-2xl shadow-xl hover:shadow-2xl hover:shadow-[#25D366]/40 transition-all duration-300 group transform hover:scale-105 hover:-translate-y-1 border border-[#25D366]/20 hover:border-[#25D366]/40 overflow-hidden w-full"
                >
                  {/* Animated Background Shimmer */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out"></div>
                  
                  {/* Content */}
                  <div className="relative z-10 flex items-center justify-center">
                    {/* WhatsApp Icon SVG */}
                    <svg 
                      className="w-5 h-5 mr-3 group-hover:scale-125 group-hover:-rotate-6 transition-all duration-300 drop-shadow-lg" 
                      fill="currentColor" 
                      viewBox="0 0 24 24"
                    >
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893A11.821 11.821 0 0020.531 3.488"/>
                    </svg>
                    <span className="font-semibold tracking-wide">Fale Conosco</span>
                  </div>

                  {/* Glowing Border Effect */}
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-[#25D366] to-[#128C7E] opacity-0 group-hover:opacity-20 blur-md transition-opacity duration-300 -z-10"></div>
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex flex-col md:flex-row md:items-center space-y-2 md:space-y-0 md:space-x-6">
              <p className="text-gray-400 text-sm">
                © 2025 Dr. Eduardo Invisalign. Todos os direitos reservados.
              </p>
              <div className="flex items-center text-gray-400 text-sm">
                <span>Feito com</span>
                <svg className="w-4 h-4 text-red-500 mx-1 animate-pulse" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
                </svg>
                <span>para transformar sorrisos</span>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-gray-400 text-sm">Designed by</span>
              <a 
                href="https://stormcore.com.br" 
                target="_blank" 
                rel="noopener noreferrer"
                className="group flex items-center space-x-2 px-4 py-2 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 hover:border-[#29ABE0]/30 hover:bg-[#29ABE0]/5 transition-all duration-300"
              >
                <div className="flex items-center space-x-2">
                  <div className="w-6 h-6 bg-gradient-to-br from-[#29ABE0] to-[#115DA8] rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span className="text-white font-semibold group-hover:text-[#29ABE0] transition-colors duration-300">
                    Stormcore
                  </span>
                </div>
                <svg className="w-4 h-4 text-gray-400 group-hover:text-[#29ABE0] group-hover:translate-x-1 transition-all duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
