"use client";

import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";

const FloatingWhatsApp = () => {
  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '5511999999999';
  
  const handleWhatsAppClick = () => {
    const message = encodeURIComponent("Olá! Gostaria de agendar uma consulta de implantodontia com Dr. Eduardo Weingaertner.");
    window.open(`https://wa.me/${whatsappNumber}?text=${message}`, "_blank");
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* WhatsApp Button */}
      <button
        onClick={handleWhatsAppClick}
        className="group relative w-16 h-16 md:w-18 md:h-18 rounded-full bg-whatsapp shadow-lg flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-xl"
        aria-label="Abrir WhatsApp"
      >
        <WhatsAppIcon className="h-8 w-8 md:h-9 md:w-9 text-white" />
        
        {/* Tooltip */}
        <div className="absolute right-full mr-3 bg-background/95 backdrop-blur-sm border border-border rounded-lg px-3 py-2 shadow-lg opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-200 whitespace-nowrap">
          <span className="text-sm font-medium text-foreground">Fale conosco no WhatsApp</span>
        </div>
      </button>
    </div>
  );
};

export default FloatingWhatsApp;
