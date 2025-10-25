"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMobileOpen]);

  const scrollToSection = (id: string) => {
    setIsMobileOpen(false);
    if (id === "inicio") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '5511999999999';

  const handleWhatsAppClick = () => {
    setIsMobileOpen(false);
    const message = encodeURIComponent("Olá! Gostaria de agendar uma consulta de implantodontia com Dr. Eduardo Weingaertner.");
    window.open(`https://wa.me/${whatsappNumber}?text=${message}`, "_blank");
  };

  const navLinks = [
    { label: "Início", id: "inicio" },
    { label: "Tratamentos", id: "tratamentos" },
    { label: "Sobre", id: "sobre" },
    { label: "Localização", id: "localizacao" },
  ];

  return (
    <>
      {/* Mobile Navbar - Fixed, Simple */}
      <nav className="md:hidden fixed top-0 left-0 right-0 z-50 bg-white shadow-md">
        <div className="flex items-center justify-between px-4 py-4">
          {/* Logo */}
          <button 
            onClick={() => scrollToSection("inicio")}
            className="transition-transform duration-300 hover:scale-105"
          >
            <img 
              src="/assets/dentalprime-branco.png" 
              alt="Dental Prime" 
              className="h-12 w-auto object-contain"
            />
          </button>

          {/* Menu Button */}
          <button
            onClick={() => setIsMobileOpen(!isMobileOpen)}
            className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
            aria-label="Toggle menu"
          >
            <Menu className="h-6 w-6 text-primary" />
          </button>
        </div>
      </nav>

      {/* Desktop Navbar - Floating */}
      <nav 
        className={`hidden md:block fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled 
            ? "py-4" 
            : "py-6"
        }`}
      >
        <div className={`container mx-auto px-4 transition-all duration-500 ${
          isScrolled 
            ? "max-w-2xl bg-gray-50/95 backdrop-blur-lg shadow-lg rounded-full border border-border/50 px-6 py-3" 
            : "max-w-7xl"
        }`}>
          <div className="flex items-center justify-between px-5">
            {/* Left side - Navigation Links */}
            <div className="flex items-center gap-6">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className={`font-medium transition-all duration-300 hover:scale-105 relative
                    after:content-[''] after:absolute after:w-full after:h-0.5 
                    after:bottom-0 after:left-0 after:scale-x-0 
                    after:transition-transform after:duration-300 after:origin-center
                    hover:after:scale-x-100
                    ${isScrolled 
                      ? "text-foreground after:bg-secondary text-sm" 
                      : "after:bg-secondary text-base drop-shadow-lg"
                    }
                  `}
                  style={!isScrolled ? { color: '#306799' } : {}}
                >
                  {link.label}
                </button>
              ))}
            </div>

            {/* Right side - Logo */}
            <button 
              onClick={() => scrollToSection("inicio")}
              className="transition-all duration-300 hover:scale-105"
            >
              <img 
                src="/assets/dentalprime-branco.png" 
                alt="Dental Prime - Branco" 
                className={`w-auto object-contain transition-all duration-300 ${
                  isScrolled 
                    ? "h-16 brightness-100" 
                    : "h-24 brightness-100"
                }`}
                style={{ maxHeight: '96px' }}
              />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Sidebar Menu */}
      <div 
        className={`md:hidden fixed inset-0 z-[60] transition-opacity duration-300 ${
          isMobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        {/* Backdrop */}
        <div 
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          onClick={() => setIsMobileOpen(false)}
        />
        
        {/* Sidebar */}
        <div 
          className={`absolute top-0 right-0 h-full w-[85%] max-w-[320px] bg-white shadow-2xl transition-transform duration-300 ease-out ${
            isMobileOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          {/* Sidebar Header */}
          <div className="flex items-center justify-between p-5 border-b border-gray-200 bg-gradient-to-r from-primary/5 to-transparent">
            <img 
              src="/assets/dentalprime-branco.png" 
              alt="Dental Prime" 
              className="h-14 w-auto object-contain"
            />
            <button
              onClick={() => setIsMobileOpen(false)}
              className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
              aria-label="Close menu"
            >
              <X className="h-6 w-6 text-gray-600" />
            </button>
          </div>
          
          {/* Sidebar Menu Items */}
          <div className="flex flex-col h-[calc(100%-88px)]">
            <nav className="flex-1 p-5">
              <div className="flex flex-col gap-1">
                {navLinks.map((link, index) => (
                  <button
                    key={link.id}
                    onClick={() => scrollToSection(link.id)}
                    className="text-left text-base font-semibold text-gray-700 hover:text-primary hover:bg-primary/5 transition-all duration-200 py-3.5 px-4 rounded-lg group"
                    style={{ 
                      animationDelay: `${index * 50}ms`,
                      animation: isMobileOpen ? 'slideInRight 0.3s ease-out forwards' : 'none'
                    }}
                  >
                    <span className="flex items-center gap-2">
                      {link.label}
                      <span className="opacity-0 group-hover:opacity-100 transition-opacity">→</span>
                    </span>
                  </button>
                ))}
              </div>
            </nav>
            
            {/* WhatsApp Button - Fixed at bottom */}
            <div className="p-5 border-t border-gray-200 bg-gradient-to-t from-gray-50 to-transparent">
              <Button 
                variant="whatsapp" 
                size="lg"
                onClick={handleWhatsAppClick}
                className="w-full shadow-lg"
              >
                <WhatsAppIcon className="h-5 w-5" />
                Falar no WhatsApp
              </Button>
              <p className="text-xs text-gray-500 text-center mt-3">
                Atendimento rápido e personalizado
              </p>
            </div>
          </div>
        </div>
      </div>
      
      <style jsx>{`
        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
      `}</style>
    </>
  );
};

export default Navbar;
