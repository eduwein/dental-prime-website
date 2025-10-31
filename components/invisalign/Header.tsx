"use client";

import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        isMenuOpen &&
        mobileMenuRef.current &&
        menuButtonRef.current &&
        !mobileMenuRef.current.contains(event.target as Node) &&
        !menuButtonRef.current.contains(event.target as Node)
      ) {
        setIsMenuOpen(false);
      }
    };

    if (isMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isMenuOpen]);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  const handleWhatsAppClick = () => {
    const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '5511999999999';
    const doctorName = process.env.NEXT_PUBLIC_DOCTOR_NAME || 'Dr. Eduardo';
    const message = `Olá! Gostaria de agendar uma avaliação para Invisalign com ${doctorName}`;
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out ${
        isScrolled 
          ? 'mt-4 mx-4 md:mx-8 lg:mx-16 rounded-2xl bg-white/90 backdrop-blur-lg shadow-2xl border border-white/20' 
          : 'bg-white/95 backdrop-blur-md shadow-sm'
      }`}
    >
      <div className={`container mx-auto px-6 lg:px-8 transition-all duration-500 ${
        isScrolled ? 'py-2' : 'py-4'
      }`}>
        <div className="flex items-center justify-between">
          <div
            className={`cursor-pointer transition-all duration-300 ${
              isScrolled ? '' : ''
            }`}
            onClick={() => scrollToSection('hero')}
          >
            <img 
              src="/invisalign/logo_invisalign.png" 
              alt="Invisalign" 
              className={`transition-all duration-300 ${
                isScrolled ? 'h-8 sm:h-10 lg:h-12' : 'h-10 sm:h-12 lg:h-16'
              }`}
            />
          </div>

          <nav className="hidden lg:flex items-center space-x-8">
            <button
              onClick={() => scrollToSection('hero')}
              className="hover:text-[#0aabe0] transition-colors font-medium text-[#545456]"
            >
              Início
            </button>
            <button
              onClick={() => scrollToSection('about')}
              className="hover:text-[#0aabe0] transition-colors font-medium text-[#545456]"
            >
              Dr. Eduardo
            </button>
            <button
              onClick={() => scrollToSection('invisalign')}
              className="hover:text-[#0aabe0] transition-colors font-medium text-[#545456]"
            >
              Invisalign
            </button>
            <button
              onClick={() => scrollToSection('testimonials')}
              className="hover:text-[#0aabe0] transition-colors font-medium text-[#545456]"
            >
              Depoimentos
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="hover:text-[#0aabe0] transition-colors font-medium text-[#545456]"
            >
              Contato
            </button>
          </nav>

          <div className="relative inline-block">
            <Button
              onClick={handleWhatsAppClick}
              className={`hidden lg:flex relative bg-gradient-to-r from-[#25D366] to-[#128C7E] hover:from-[#1DB954] hover:to-[#0F7B6C] text-white font-bold rounded-3xl shadow-lg hover:shadow-xl hover:shadow-[#25D366]/30 transition-all duration-300 group transform hover:scale-105 border border-[#25D366]/20 hover:border-[#25D366]/40 overflow-hidden ${
                isScrolled ? 'px-4 py-2 text-sm min-h-[40px]' : 'px-6 py-3 text-base min-h-[48px]'
              }`}
            >
              {/* Animated Background Shimmer */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out"></div>
              
              {/* Content */}
              <div className="relative z-10 flex items-center justify-center">
                {/* WhatsApp Icon SVG */}
                <svg 
                  className={`mr-2 group-hover:scale-125 group-hover:-rotate-6 transition-all duration-300 drop-shadow-sm ${
                    isScrolled ? 'w-4 h-4' : 'w-5 h-5'
                  }`}
                  fill="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893A11.821 11.821 0 0020.531 3.488"/>
                </svg>
                <span className="font-bold tracking-wide">Consulta</span>
              </div>

              {/* Glowing Border Effect */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-[#25D366] to-[#128C7E] opacity-0 group-hover:opacity-20 blur-sm transition-opacity duration-300 -z-10"></div>
            </Button>
          </div>

          {/* Hamburger Menu Button - Animated */}
          <button
            ref={menuButtonRef}
            className="lg:hidden p-2 text-[#545456] relative w-8 h-8 flex flex-col justify-center items-center"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            <span 
              className={`block h-0.5 w-6 bg-current transform transition-all duration-300 ease-in-out ${
                isMenuOpen ? 'rotate-45 translate-y-1.5' : '-translate-y-1'
              }`}
            />
            <span 
              className={`block h-0.5 w-6 bg-current transform transition-all duration-300 ease-in-out ${
                isMenuOpen ? 'opacity-0' : 'opacity-100'
              }`}
            />
            <span 
              className={`block h-0.5 w-6 bg-current transform transition-all duration-300 ease-in-out ${
                isMenuOpen ? '-rotate-45 -translate-y-1.5' : 'translate-y-1'
              }`}
            />
          </button>
        </div>

        {/* Mobile Menu - Animated */}
        <div 
          ref={mobileMenuRef}
          className={`lg:hidden overflow-hidden transition-all duration-500 ease-in-out ${
            isMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
          }`}
        >
          <div className={`mt-4 py-6 bg-white rounded-2xl shadow-xl transform transition-all duration-500 ease-in-out ${
            isMenuOpen ? 'translate-y-0 scale-100' : '-translate-y-4 scale-95'
          }`}>
            <div className="flex flex-col space-y-1 px-6">
              <button
                onClick={() => scrollToSection('hero')}
                className={`text-left py-3 text-[#545456] hover:text-[#0aabe0] transition-all duration-300 font-medium transform ${
                  isMenuOpen ? 'translate-x-0 opacity-100' : '-translate-x-4 opacity-0'
                }`}
                style={{ transitionDelay: isMenuOpen ? '100ms' : '0ms' }}
              >
                Início
              </button>
              <button
                onClick={() => scrollToSection('about')}
                className={`text-left py-3 text-[#545456] hover:text-[#0aabe0] transition-all duration-300 font-medium transform ${
                  isMenuOpen ? 'translate-x-0 opacity-100' : '-translate-x-4 opacity-0'
                }`}
                style={{ transitionDelay: isMenuOpen ? '150ms' : '0ms' }}
              >
                Dr. Eduardo
              </button>
              <button
                onClick={() => scrollToSection('invisalign')}
                className={`text-left py-3 text-[#545456] hover:text-[#0aabe0] transition-all duration-300 font-medium transform ${
                  isMenuOpen ? 'translate-x-0 opacity-100' : '-translate-x-4 opacity-0'
                }`}
                style={{ transitionDelay: isMenuOpen ? '200ms' : '0ms' }}
              >
                Invisalign
              </button>
              <button
                onClick={() => scrollToSection('testimonials')}
                className={`text-left py-3 text-[#545456] hover:text-[#0aabe0] transition-all duration-300 font-medium transform ${
                  isMenuOpen ? 'translate-x-0 opacity-100' : '-translate-x-4 opacity-0'
                }`}
                style={{ transitionDelay: isMenuOpen ? '250ms' : '0ms' }}
              >
                Depoimentos
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className={`text-left py-3 text-[#545456] hover:text-[#0aabe0] transition-all duration-300 font-medium transform ${
                  isMenuOpen ? 'translate-x-0 opacity-100' : '-translate-x-4 opacity-0'
                }`}
                style={{ transitionDelay: isMenuOpen ? '300ms' : '0ms' }}
              >
                Contato
              </button>
              <div className={`pt-4 transform transition-all duration-300 ${
                isMenuOpen ? 'translate-x-0 opacity-100' : '-translate-x-4 opacity-0'
              }`}
              style={{ transitionDelay: isMenuOpen ? '350ms' : '0ms' }}
              >
                <div className="relative inline-block w-full">
                  <Button
                    onClick={handleWhatsAppClick}
                    className="relative w-full bg-gradient-to-r from-[#25D366] to-[#128C7E] hover:from-[#1DB954] hover:to-[#0F7B6C] text-white font-bold px-6 py-4 rounded-3xl text-lg shadow-lg hover:shadow-xl hover:shadow-[#25D366]/40 transition-all duration-300 group transform hover:scale-105 border border-[#25D366]/20 hover:border-[#25D366]/40 overflow-hidden min-h-[56px]"
                  >
                    {/* Animated Background Shimmer */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out"></div>
                    
                    {/* Content */}
                    <div className="relative z-10 flex items-center justify-center">
                      {/* WhatsApp Icon SVG */}
                      <svg 
                        className="w-5 h-5 mr-3 group-hover:scale-125 group-hover:-rotate-6 transition-all duration-300 drop-shadow-sm" 
                        fill="currentColor" 
                        viewBox="0 0 24 24"
                      >
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893A11.821 11.821 0 0020.531 3.488"/>
                      </svg>
                      <span className="font-bold tracking-wide">Agendar Consulta</span>
                    </div>

                    {/* Glowing Border Effect */}
                    <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-[#25D366] to-[#128C7E] opacity-0 group-hover:opacity-20 blur-sm transition-opacity duration-300 -z-10"></div>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
