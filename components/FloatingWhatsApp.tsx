"use client";

import { useState } from "react";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { Instagram, Facebook, Plus } from "lucide-react";

const FloatingWhatsApp = () => {
  const [isOpen, setIsOpen] = useState(false);

  const handleWhatsAppClick = () => {
    window.open("https://wa.me/5511999999999?text=Olá! Vim do site e gostaria de saber mais sobre os tratamentos.", "_blank");
    setIsOpen(false);
  };

  const handleInstagramClick = () => {
    window.open("https://instagram.com/dentalprime", "_blank");
    setIsOpen(false);
  };

  const handleFacebookClick = () => {
    window.open("https://facebook.com/dentalprime", "_blank");
    setIsOpen(false);
  };

  const socialButtons = [
    {
      icon: WhatsAppIcon,
      onClick: handleWhatsAppClick,
      color: "bg-whatsapp",
      label: "WhatsApp",
      delay: "0ms"
    },
    {
      icon: Instagram,
      onClick: handleInstagramClick,
      color: "bg-pink-500",
      label: "Instagram",
      delay: "50ms"
    },
    {
      icon: Facebook,
      onClick: handleFacebookClick,
      color: "bg-blue-600",
      label: "Facebook",
      delay: "100ms"
    }
  ];

  return (
    <div className="fixed bottom-6 right-6 z-[9999]">
      {/* Social Buttons - appear when open */}
      <div className={`flex flex-col gap-3 mb-3 transition-all duration-300 ${
        isOpen ? "opacity-100 scale-100" : "opacity-0 scale-75 pointer-events-none"
      }`}>
        {socialButtons.map((social) => (
          <button
            key={social.label}
            onClick={social.onClick}
            className={`group relative w-12 h-12 rounded-full ${social.color} shadow-md flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg`}
            style={{ 
              transitionDelay: isOpen ? social.delay : "0ms",
            }}
            aria-label={social.label}
          >
            <social.icon className="h-5 w-5 text-white" />
            
            {/* Tooltip */}
            <div className="absolute right-full mr-3 bg-background/95 backdrop-blur-sm border border-border rounded-lg px-3 py-1.5 shadow-lg opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-200 whitespace-nowrap">
              <span className="text-xs font-medium text-foreground">{social.label}</span>
            </div>
          </button>
        ))}
      </div>

      {/* Main Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`relative w-16 h-16 md:w-18 md:h-18 rounded-full bg-background border-2 border-border shadow-lg flex items-center justify-center transition-all duration-300 hover:scale-105 hover:border-secondary ${
          isOpen ? "" : "animate-pulse-scale"
        }`}
        aria-label="Toggle social menu"
      >
        {/* Icon */}
        <Plus 
          className={`h-7 w-7 text-foreground transition-transform duration-300 ${
            isOpen ? "rotate-45" : "rotate-0"
          }`} 
        />
      </button>

      {/* Overlay for mobile - close on tap outside */}
      {isOpen && (
        <div 
          className="fixed inset-0 -z-10"
          onClick={() => setIsOpen(false)}
        />
      )}
    </div>
  );
};

export default FloatingWhatsApp;
