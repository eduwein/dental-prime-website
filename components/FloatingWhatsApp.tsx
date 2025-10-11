"use client";

import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";

const FloatingWhatsApp = () => {
  const handleWhatsAppClick = () => {
    window.open("https://wa.me/5511999999999?text=Olá! Vim do site e gostaria de saber mais sobre os tratamentos.", "_blank");
  };

  return (
    <button
      onClick={handleWhatsAppClick}
      className="fixed bottom-6 right-6 z-[9999] group"
      aria-label="Falar no WhatsApp"
    >
      {/* Ring effect */}
      <span className="absolute inset-0 rounded-full bg-whatsapp animate-pulse-ring"></span>
      
      {/* Main button */}
      <div className="relative w-20 h-20 md:w-24 md:h-24 rounded-full bg-whatsapp shadow-lg hover:shadow-xl flex items-center justify-center transition-all duration-300 hover:scale-110">
        <WhatsAppIcon className="h-8 w-8 md:h-9 md:w-9 text-white relative z-10" />
      </div>

      {/* Tooltip on hover */}
      <div className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-background border border-border rounded-lg px-4 py-2 shadow-lg opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-300 whitespace-nowrap">
        <p className="text-sm font-semibold text-foreground">Fale conosco</p>
        <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-full border-8 border-transparent border-l-background"></div>
      </div>
    </button>
  );
};

export default FloatingWhatsApp;
