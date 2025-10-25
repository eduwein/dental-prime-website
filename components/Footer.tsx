"use client";  
import { MapPin, Phone, Mail, Instagram, Facebook } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";

const Footer = () => {
  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '5511999999999';
  const phoneNumber = process.env.NEXT_PUBLIC_PHONE_NUMBER || '5130374226';
  const clinicEmail = process.env.NEXT_PUBLIC_CLINIC_EMAIL || 'contato@dentalprime.com.br';
  const clinicAddress = process.env.NEXT_PUBLIC_CLINIC_ADDRESS || 'Endereço não configurado';
  const instagramUrl = process.env.NEXT_PUBLIC_INSTAGRAM_URL || 'https://www.instagram.com';
  const facebookUrl = process.env.NEXT_PUBLIC_FACEBOOK_URL || 'https://www.facebook.com';

  const handleWhatsAppClick = () => {
    const message = encodeURIComponent("Olá! Gostaria de agendar uma consulta de implantodontia com Dr. Eduardo Weingaertner.");
    window.open(`https://wa.me/${whatsappNumber}?text=${message}`, "_blank");
  };

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-primary text-primary-foreground pt-10 sm:pt-12 md:pt-16 pb-6 sm:pb-8 w-full overflow-hidden">
      <div className="container mx-auto px-4 w-full">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mb-8 sm:mb-10 md:mb-12 w-full">
          {/* Coluna 1 - Sobre */}
          <div className="w-full">
            <div className="mb-3 sm:mb-4">
              <img 
                src="/assets/logo-s_degrade_branco_vazado_liso.png" 
                alt="Dental Prime Logo" 
                className="h-24 sm:h-28 md:h-32 w-auto object-contain rounded-xl"
              />
            </div>
            <p className="text-primary-foreground/80 text-xs sm:text-sm leading-relaxed">
              Transformando sorrisos com tecnologia, cuidado e excelência há mais de 15 anos.
            </p>
          </div>
          
          {/* Coluna 2 - Links Rápidos */}
          <div className="w-full">
            <h4 className="font-bold mb-3 sm:mb-4 text-sm sm:text-base">Links Rápidos</h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <button 
                  onClick={() => scrollToSection("tratamentos")}
                  className="text-primary-foreground/80 hover:text-secondary transition-colors text-left"
                >
                  Tratamentos
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection("localizacao")}
                  className="text-primary-foreground/80 hover:text-secondary transition-colors text-left"
                >
                  Localização
                </button>
              </li>
              <li>
                <button 
                  onClick={handleWhatsAppClick}
                  className="text-primary-foreground/80 hover:text-secondary transition-colors text-left"
                >
                  Agendar Consulta
                </button>
              </li>
            </ul>
          </div>
          
          {/* Coluna 3 - Contato */}
          <div className="w-full">
            <h4 className="font-bold mb-3 sm:mb-4 text-sm sm:text-base">Contato</h4>
            <ul className="space-y-2 sm:space-y-3 text-xs sm:text-sm">
              <li className="flex items-start gap-2">
                <WhatsAppIcon className="h-4 w-4 sm:h-5 sm:w-5 text-whatsapp flex-shrink-0 mt-0.5" />
                <button 
                  onClick={handleWhatsAppClick}
                  className="text-primary-foreground/80 hover:text-whatsapp transition-colors font-semibold text-left"
                >
                  {whatsappNumber.replace(/^55/, '').replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3')}
                </button>
              </li>
              <li className="flex items-start gap-2">
                <Phone className="h-4 w-4 sm:h-5 sm:w-5 text-secondary flex-shrink-0 mt-0.5" />
                <a 
                  href={`tel:${phoneNumber}`}
                  className="text-primary-foreground/80 hover:text-secondary transition-colors"
                >
                  {phoneNumber.replace(/^55/, '').replace(/(\d{2})(\d{4})(\d{4})/, '($1) $2-$3')}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="h-4 w-4 sm:h-5 sm:w-5 text-secondary flex-shrink-0 mt-0.5" />
                <a 
                  href={`mailto:${clinicEmail}`}
                  className="text-primary-foreground/80 hover:text-secondary transition-colors break-all"
                >
                  {clinicEmail}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 sm:h-5 sm:w-5 text-secondary flex-shrink-0 mt-0.5" />
                <span className="text-primary-foreground/80 leading-relaxed">
                  {clinicAddress}
                </span>
              </li>
            </ul>
          </div>
          
          {/* Coluna 4 - WhatsApp Destaque */}
          <div className="bg-whatsapp/10 rounded-lg sm:rounded-xl p-4 sm:p-5 md:p-6 w-full">
            <h4 className="font-bold mb-2 text-whatsapp flex items-center gap-2 text-sm sm:text-base">
              <WhatsAppIcon className="h-4 w-4 sm:h-5 sm:w-5 flex-shrink-0" />
              Atendimento Rápido
            </h4>
            <p className="text-primary-foreground/80 text-xs sm:text-sm mb-3 sm:mb-4">
              pelo WhatsApp
            </p>
            <p className="text-lg sm:text-xl font-bold mb-3 sm:mb-4">
              {whatsappNumber.replace(/^55/, '').replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3')}
            </p>
            <button 
              onClick={handleWhatsAppClick}
              className="text-whatsapp hover:text-whatsapp/80 transition-colors text-xs sm:text-sm font-semibold underline"
            >
              Clique para conversar →
            </button>
          </div>
        </div>
        
        {/* Redes Sociais */}
        <div className="flex justify-center gap-4 sm:gap-6 mb-6 sm:mb-8 pb-6 sm:pb-8 border-b border-primary-foreground/10 w-full">
          <a 
            href={instagramUrl} 
            target="_blank" 
            rel="noopener noreferrer"
            className="hover:text-secondary transition-colors"
            aria-label="Instagram"
          >
            <Instagram className="h-5 w-5 sm:h-6 sm:w-6" />
          </a>
          <a 
            href={facebookUrl} 
            target="_blank" 
            rel="noopener noreferrer"
            className="hover:text-secondary transition-colors"
            aria-label="Facebook"
          >
            <Facebook className="h-5 w-5 sm:h-6 sm:w-6" />
          </a>
        </div>
        
        {/* Copyright */}
        <div className="text-center text-primary-foreground/60 text-xs sm:text-sm w-full space-y-2">
          <p>© {new Date().getFullYear()} Dental Prime. Todos os direitos reservados.</p>
          <div className="flex items-center justify-center text-xs sm:text-sm">
            <span>Feito com</span>
            <svg className="w-4 h-4 text-red-500 mx-1 animate-pulse" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
            </svg>
            <span>para transformar sorrisos</span>
          </div>
          <p>
            <a 
              href="https://stormcore.com.br" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-primary-foreground/70 hover:text-secondary transition-colors font-medium inline-flex items-center gap-1"
            >
              designed by <span className="font-bold text-secondary">stormcore</span>
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
