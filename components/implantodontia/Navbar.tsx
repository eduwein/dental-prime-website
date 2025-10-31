'use client';

import { useState, useEffect, useRef } from 'react';
import { Menu, X } from 'lucide-react';
import WhatsAppCTA from './WhatsAppCTA';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('inicio');
  const doctorName = process.env.NEXT_PUBLIC_DOCTOR_NAME || 'Dr. Eduardo';
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      // Detect active section
      const sections = ['inicio', 'sobre', 'servicos', 'depoimentos', 'consultorio', 'faq'];
      const scrollPosition = window.scrollY + 100;

      for (const sectionId of sections) {
        const element = document.getElementById(sectionId === 'inicio' ? 'hero' : sectionId);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetHeight = element.offsetHeight;

          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(sectionId);
            break;
          }
        }
      }

      // If at top of page, set to inicio
      if (window.scrollY < 100) {
        setActiveSection('inicio');
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        isMobileMenuOpen &&
        mobileMenuRef.current &&
        menuButtonRef.current &&
        !mobileMenuRef.current.contains(event.target as Node) &&
        !menuButtonRef.current.contains(event.target as Node)
      ) {
        setIsMobileMenuOpen(false);
      }
    };

    if (isMobileMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isMobileMenuOpen]);

  const scrollToSection = (id: string) => {
    if (id === 'inicio') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-sm shadow-lg py-4'
          : 'md:bg-transparent bg-white/95 md:py-6 py-4 md:shadow-none shadow-lg backdrop-blur-sm'
      }`}
    >
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src="/logo-implante.png"
              alt="Logo Dr. Eduardo"
              className={`w-auto transition-all duration-300 ${
                isScrolled ? 'h-10' : 'h-10 md:h-12'
              }`}
            />
            <div className={`font-light tracking-wide transition-all duration-300 ${
              isScrolled ? 'text-gray-800' : 'text-gray-800 md:text-gray-900 md:drop-shadow-md md:font-medium'
            } ${isScrolled ? 'text-xl' : 'text-xl md:text-2xl'}`}
            style={!isScrolled ? { textShadow: '0 0 0 rgba(255, 255, 255, 0), 1px 1px 3px rgba(255, 255, 255, 0.9)' } : {}}
            >
              {doctorName}
            </div>
          </div>

          <div className="hidden md:flex items-center space-x-3">
            <button
              onClick={() => scrollToSection('inicio')}
              className={`transition-all duration-300 ${
                activeSection === 'inicio'
                  ? isScrolled
                    ? 'text-[#2e679a] font-medium border-b-2 border-[#2e679a] pb-1'
                    : 'bg-white/95 backdrop-blur-sm text-[#2e679a] font-medium px-4 py-2 rounded-full shadow-md border border-white/50'
                  : isScrolled
                    ? 'text-gray-600 hover:text-[#2e679a]'
                    : 'bg-white/90 backdrop-blur-sm text-gray-800 hover:text-[#2e679a] hover:bg-white px-4 py-2 rounded-full shadow-md font-medium border border-white/50'
              }`}
            >
              Início
            </button>
            <button
              onClick={() => scrollToSection('sobre')}
              className={`transition-all duration-300 ${
                activeSection === 'sobre'
                  ? isScrolled
                    ? 'text-[#2e679a] font-medium border-b-2 border-[#2e679a] pb-1'
                    : 'bg-white/95 backdrop-blur-sm text-[#2e679a] font-medium px-4 py-2 rounded-full shadow-md border border-white/50'
                  : isScrolled
                    ? 'text-gray-600 hover:text-[#2e679a]'
                    : 'bg-white/90 backdrop-blur-sm text-gray-800 hover:text-[#2e679a] hover:bg-white px-4 py-2 rounded-full shadow-md font-medium border border-white/50'
              }`}
            >
              Sobre
            </button>
            <button
              onClick={() => scrollToSection('servicos')}
              className={`transition-all duration-300 ${
                activeSection === 'servicos'
                  ? isScrolled
                    ? 'text-[#2e679a] font-medium border-b-2 border-[#2e679a] pb-1'
                    : 'bg-white/95 backdrop-blur-sm text-[#2e679a] font-medium px-4 py-2 rounded-full shadow-md border border-white/50'
                  : isScrolled
                    ? 'text-gray-600 hover:text-[#2e679a]'
                    : 'bg-white/90 backdrop-blur-sm text-gray-800 hover:text-[#2e679a] hover:bg-white px-4 py-2 rounded-full shadow-md font-medium border border-white/50'
              }`}
            >
              Serviços
            </button>
            <button
              onClick={() => scrollToSection('depoimentos')}
              className={`transition-all duration-300 ${
                activeSection === 'depoimentos'
                  ? isScrolled
                    ? 'text-[#2e679a] font-medium border-b-2 border-[#2e679a] pb-1'
                    : 'bg-white/95 backdrop-blur-sm text-[#2e679a] font-medium px-4 py-2 rounded-full shadow-md border border-white/50'
                  : isScrolled
                    ? 'text-gray-600 hover:text-[#2e679a]'
                    : 'bg-white/90 backdrop-blur-sm text-gray-800 hover:text-[#2e679a] hover:bg-white px-4 py-2 rounded-full shadow-md font-medium border border-white/50'
              }`}
            >
              Depoimentos
            </button>
            <button
              onClick={() => scrollToSection('consultorio')}
              className={`transition-all duration-300 ${
                activeSection === 'consultorio'
                  ? isScrolled
                    ? 'text-[#2e679a] font-medium border-b-2 border-[#2e679a] pb-1'
                    : 'bg-white/95 backdrop-blur-sm text-[#2e679a] font-medium px-4 py-2 rounded-full shadow-md border border-white/50'
                  : isScrolled
                    ? 'text-gray-600 hover:text-[#2e679a]'
                    : 'bg-white/90 backdrop-blur-sm text-gray-800 hover:text-[#2e679a] hover:bg-white px-4 py-2 rounded-full shadow-md font-medium border border-white/50'
              }`}
            >
              Consultório
            </button>
            <button
              onClick={() => scrollToSection('faq')}
              className={`transition-all duration-300 ${
                activeSection === 'faq'
                  ? isScrolled
                    ? 'text-[#2e679a] font-medium border-b-2 border-[#2e679a] pb-1'
                    : 'bg-white/95 backdrop-blur-sm text-[#2e679a] font-medium px-4 py-2 rounded-full shadow-md border border-white/50'
                  : isScrolled
                    ? 'text-gray-600 hover:text-[#2e679a]'
                    : 'bg-white/90 backdrop-blur-sm text-gray-800 hover:text-[#2e679a] hover:bg-white px-4 py-2 rounded-full shadow-md font-medium border border-white/50'
              }`}
            >
              FAQ
            </button>
            <WhatsAppCTA size="small" text="Agendar" />
          </div>

          <button
            ref={menuButtonRef}
            className={`md:hidden transition-colors ${
              isScrolled ? 'text-gray-800' : 'text-gray-800'
            }`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isMobileMenuOpen && (
          <div ref={mobileMenuRef} className="md:hidden mt-6 pb-4 space-y-4 animate-fade-in">
            <button
              onClick={() => scrollToSection('inicio')}
              className={`block w-full text-left transition-colors py-2 ${
                activeSection === 'inicio'
                  ? 'text-[#2e679a] font-medium'
                  : 'text-gray-600 hover:text-[#2e679a]'
              }`}
            >
              Início
            </button>
            <button
              onClick={() => scrollToSection('sobre')}
              className={`block w-full text-left transition-colors py-2 ${
                activeSection === 'sobre'
                  ? 'text-[#2e679a] font-medium'
                  : 'text-gray-600 hover:text-[#2e679a]'
              }`}
            >
              Sobre
            </button>
            <button
              onClick={() => scrollToSection('servicos')}
              className={`block w-full text-left transition-colors py-2 ${
                activeSection === 'servicos'
                  ? 'text-[#2e679a] font-medium'
                  : 'text-gray-600 hover:text-[#2e679a]'
              }`}
            >
              Serviços
            </button>
            <button
              onClick={() => scrollToSection('depoimentos')}
              className={`block w-full text-left transition-colors py-2 ${
                activeSection === 'depoimentos'
                  ? 'text-[#2e679a] font-medium'
                  : 'text-gray-600 hover:text-[#2e679a]'
              }`}
            >
              Depoimentos
            </button>
            <button
              onClick={() => scrollToSection('consultorio')}
              className={`block w-full text-left transition-colors py-2 ${
                activeSection === 'consultorio'
                  ? 'text-[#2e679a] font-medium'
                  : 'text-gray-600 hover:text-[#2e679a]'
              }`}
            >
              Consultório
            </button>
            <button
              onClick={() => scrollToSection('faq')}
              className={`block w-full text-left transition-colors py-2 ${
                activeSection === 'faq'
                  ? 'text-[#2e679a] font-medium'
                  : 'text-gray-600 hover:text-[#2e679a]'
              }`}
            >
              FAQ
            </button>
            <div className="pt-2">
              <WhatsAppCTA size="medium" text="Agendar Consulta" className="w-full" />
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
