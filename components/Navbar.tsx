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

  const scrollToSection = (id: string) => {
    setIsMobileOpen(false);
    if (id === "inicio") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleWhatsAppClick = () => {
    setIsMobileOpen(false);
    window.open("https://wa.me/5511999999999?text=Olá! Vim do site e gostaria de agendar uma consulta.", "_blank");
  };

  const navLinks = [
    { label: "Início", id: "inicio" },
    { label: "Tratamentos", id: "tratamentos" },
    { label: "Sobre", id: "sobre" },
    { label: "Localização", id: "localizacao" },
  ];

  return (
    <>
      {/* Desktop & Tablet Navbar */}
      <nav 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled 
            ? "py-4" 
            : "py-6"
        }`}
      >
        <div className={`container mx-auto px-4 transition-all duration-500 ${
          isScrolled 
            ? "max-w-2xl bg-background/95 backdrop-blur-lg shadow-lg rounded-full border border-border/50 px-6 py-3" 
            : "max-w-7xl"
        }`}>
          <div className="flex items-center justify-between">
            {/* Left side - Navigation Links (Desktop) */}
            <div className="hidden md:flex items-center gap-6">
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
                      : "text-white after:bg-white text-base drop-shadow-lg"
                    }
                  `}
                >
                  {link.label}
                </button>
              ))}
            </div>

            {/* Mobile Menu Button (Left) */}
            <button
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              className={`md:hidden p-2 rounded-lg transition-all duration-300 ${
                isScrolled 
                  ? "text-foreground hover:bg-secondary/10" 
                  : "text-white hover:bg-white/10"
              }`}
            >
              {isMobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>

            {/* Right side - Logo */}
            <button 
              onClick={() => scrollToSection("inicio")}
              className="transition-all duration-300 hover:scale-105 ml-auto"
            >
              <img 
                src="/assets/logo1.png" 
                alt="Dental Prime Logo" 
                className={`w-auto object-contain transition-all duration-300 ${
                  isScrolled 
                    ? "h-8 brightness-100" 
                    : "h-12 brightness-0 invert drop-shadow-lg"
                }`}
              />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {isMobileOpen && (
        <div className="fixed inset-0 z-40 md:hidden">
          <div 
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setIsMobileOpen(false)}
          />
          <div className="absolute top-20 left-4 right-4 bg-background rounded-2xl shadow-xl p-6 animate-scale-in">
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className="text-left text-lg font-medium text-foreground hover:text-secondary transition-all duration-300 hover:translate-x-2 py-2"
                >
                  {link.label}
                </button>
              ))}
              <Button 
                variant="whatsapp" 
                size="lg"
                onClick={handleWhatsAppClick}
                className="mt-4 w-full"
              >
                <WhatsAppIcon className="h-5 w-5" />
                Falar no WhatsApp
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
