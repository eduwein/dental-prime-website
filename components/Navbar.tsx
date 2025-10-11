"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Show/hide navbar on scroll
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }
      
      setIsScrolled(currentScrollY > 50);
      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  const scrollToSection = (id: string) => {
    setIsOpen(false);
    if (id === "inicio") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleWhatsAppClick = () => {
    setIsOpen(false);
    window.open("https://wa.me/5511999999999?text=Olá! Vim do site e gostaria de agendar uma consulta.", "_blank");
  };

  const navLinks = [
    { label: "Início", id: "inicio" },
    { label: "Tratamentos", id: "tratamentos" },
    { label: "Sobre", id: "sobre" },
    { label: "Localização", id: "localizacao" },
  ];

  return (
    <nav 
      className={`fixed left-1/2 -translate-x-1/2 z-50 transition-all duration-500 ease-out ${
        isVisible ? "top-4" : "-top-24"
      } ${
        isScrolled 
          ? "w-[95%] max-w-7xl bg-background/80 backdrop-blur-lg shadow-strong border border-border/50 rounded-2xl animate-fade-in" 
          : "w-full bg-transparent"
      }`}
    >
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between h-16 md:h-18">
          {/* Logo */}
          <button 
            onClick={() => scrollToSection("inicio")}
            className="text-2xl font-bold transition-all duration-300 hover:scale-105 group"
          >
            <span className={`transition-colors duration-300 ${
              isScrolled ? "text-primary group-hover:text-secondary" : "text-background"
            }`}>
              Dental
            </span>
            <span className={`transition-colors duration-300 ${
              isScrolled ? "text-secondary group-hover:text-primary" : "text-background/90"
            }`}>
              {" "}Prime
            </span>
          </button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link, index) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                style={{ animationDelay: `${index * 0.1}s` }}
                className={`
                  relative font-medium transition-all duration-300 
                  hover:scale-110 animate-fade-in
                  after:content-[''] after:absolute after:w-full after:h-0.5 
                  after:bottom-0 after:left-0 after:scale-x-0 
                  after:transition-transform after:duration-300 after:origin-center
                  hover:after:scale-x-100
                  ${isScrolled 
                    ? "text-foreground after:bg-secondary" 
                    : "text-background after:bg-background"
                  }
                `}
              >
                {link.label}
              </button>
            ))}
            
            <Button 
              variant="whatsapp" 
              size="default"
              onClick={handleWhatsAppClick}
              className="ml-4 animate-fade-in hover:scale-105 transition-transform duration-300 hover:shadow-whatsapp"
              style={{ animationDelay: "0.4s" }}
            >
              <WhatsAppIcon className="h-4 w-4 animate-pulse-soft" />
              WhatsApp
            </Button>
          </div>

          {/* Mobile Menu */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button 
                variant="ghost" 
                size="icon"
                className={`transition-all duration-300 hover:scale-110 hover:bg-secondary/10 ${
                  isScrolled ? "text-foreground" : "text-background"
                }`}
              >
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent 
              side="right" 
              className="w-[300px] bg-gradient-section backdrop-blur-xl border-l border-border/50"
            >
              <div className="flex flex-col gap-6 mt-8">
                {/* Logo in mobile menu */}
                <div className="text-2xl font-bold mb-4 animate-fade-in">
                  <span className="text-primary">Dental</span>
                  <span className="text-secondary"> Prime</span>
                </div>

                {/* Mobile nav links */}
                {navLinks.map((link, index) => (
                  <button
                    key={link.id}
                    onClick={() => scrollToSection(link.id)}
                    style={{ animationDelay: `${index * 0.1}s` }}
                    className="text-left text-lg font-medium text-foreground hover:text-secondary transition-all duration-300 hover:translate-x-2 animate-slide-in-right"
                  >
                    {link.label}
                  </button>
                ))}

                {/* Mobile WhatsApp button */}
                <Button 
                  variant="whatsapp" 
                  size="lg"
                  onClick={handleWhatsAppClick}
                  className="mt-4 w-full animate-scale-in hover:shadow-whatsapp"
                  style={{ animationDelay: "0.4s" }}
                >
                  <WhatsAppIcon className="h-5 w-5 animate-pulse-soft" />
                  Falar no WhatsApp
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
