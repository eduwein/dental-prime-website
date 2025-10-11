"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";

const FloatingWhatsApp = () => {
  const [showTooltip, setShowTooltip] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPercent = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
      
      if (scrollPercent > 30 && !hasScrolled) {
        setHasScrolled(true);
        setShowTooltip(true);
        
        // Auto-hide tooltip after 5 seconds
        setTimeout(() => {
          setShowTooltip(false);
        }, 5000);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [hasScrolled]);

  // Re-show tooltip after 30s of no interaction
  useEffect(() => {
    if (!showTooltip && hasScrolled) {
      const timer = setTimeout(() => {
        setShowTooltip(true);
        setTimeout(() => setShowTooltip(false), 5000);
      }, 30000);
      
      return () => clearTimeout(timer);
    }
  }, [showTooltip, hasScrolled]);

  const handleWhatsAppClick = () => {
    window.open("https://wa.me/5511999999999?text=Olá! Vim do site e gostaria de saber mais sobre os tratamentos.", "_blank");
    setShowTooltip(false);
  };

  return (
    <>
      {/* Tooltip/Badge */}
      {showTooltip && (
        <div className="fixed bottom-28 right-8 md:right-24 z-[9998] animate-slide-in-right">
          <div className="bg-background rounded-lg shadow-strong p-4 pr-12 relative max-w-xs">
            <button
              onClick={() => setShowTooltip(false)}
              className="absolute top-2 right-2 text-muted-foreground hover:text-foreground transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
            <p className="text-sm font-semibold text-foreground">
              💬 Tire suas dúvidas!
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              🦷 Agende sua avaliação gratuita
            </p>
          </div>
        </div>
      )}

      {/* Floating Button */}
      <Button
        variant="whatsapp"
        size="icon"
        onClick={handleWhatsAppClick}
        className="fixed bottom-8 right-8 z-[9999] h-[60px] w-[60px] md:h-[70px] md:w-[70px] rounded-full shadow-whatsapp hover:shadow-strong animate-pulse-soft transition-all duration-300 hover:scale-110"
        aria-label="Falar no WhatsApp"
      >
        <WhatsAppIcon className="h-8 w-8 md:h-10 md:w-10" />
      </Button>
    </>
  );
};

export default FloatingWhatsApp;
