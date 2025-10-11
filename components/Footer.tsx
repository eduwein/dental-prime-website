"use client";  
import { MapPin, Phone, Mail, Instagram, Facebook } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";

const Footer = () => {
  const handleWhatsAppClick = () => {
    window.open("https://wa.me/5511999999999", "_blank");
  };

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-primary text-primary-foreground pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          {/* Coluna 1 - Sobre */}
          <div>
            <div className="mb-4">
              <img 
                src="/assets/dentalprime-branco.png" 
                alt="Dental Prime Logo" 
                className="h-32 w-auto object-contain rounded-xl"
              />
            </div>
            <p className="text-primary-foreground/80 text-sm">
              Transformando sorrisos com tecnologia, cuidado e excelência há mais de 15 anos.
            </p>
          </div>
          
          {/* Coluna 2 - Links Rápidos */}
          <div>
            <h4 className="font-bold mb-4">Links Rápidos</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button 
                  onClick={() => scrollToSection("tratamentos")}
                  className="text-primary-foreground/80 hover:text-secondary transition-colors"
                >
                  Tratamentos
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection("localizacao")}
                  className="text-primary-foreground/80 hover:text-secondary transition-colors"
                >
                  Localização
                </button>
              </li>
              <li>
                <button 
                  onClick={handleWhatsAppClick}
                  className="text-primary-foreground/80 hover:text-secondary transition-colors"
                >
                  Agendar Consulta
                </button>
              </li>
            </ul>
          </div>
          
          {/* Coluna 3 - Contato */}
          <div>
            <h4 className="font-bold mb-4">Contato</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <WhatsAppIcon className="h-5 w-5 text-whatsapp flex-shrink-0" />
                <button 
                  onClick={handleWhatsAppClick}
                  className="text-primary-foreground/80 hover:text-whatsapp transition-colors font-semibold"
                >
                  (11) 99999-9999
                </button>
              </li>
              <li className="flex items-start gap-2">
                <Phone className="h-5 w-5 text-secondary flex-shrink-0" />
                <a 
                  href="tel:1133334444"
                  className="text-primary-foreground/80 hover:text-secondary transition-colors"
                >
                  (11) 3333-4444
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="h-5 w-5 text-secondary flex-shrink-0" />
                <a 
                  href="mailto:contato@dentalprime.com.br"
                  className="text-primary-foreground/80 hover:text-secondary transition-colors break-all"
                >
                  contato@dentalprime.com.br
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="h-5 w-5 text-secondary flex-shrink-0" />
                <span className="text-primary-foreground/80">
                  Av. Paulista, 1000<br />
                  São Paulo, SP
                </span>
              </li>
            </ul>
          </div>
          
          {/* Coluna 4 - WhatsApp Destaque */}
          <div className="bg-whatsapp/10 rounded-xl p-6">
            <h4 className="font-bold mb-2 text-whatsapp flex items-center gap-2">
              <WhatsAppIcon className="h-5 w-5" />
              Atendimento Rápido
            </h4>
            <p className="text-primary-foreground/80 text-sm mb-4">
              pelo WhatsApp
            </p>
            <p className="text-xl font-bold mb-4">(11) 99999-9999</p>
            <button 
              onClick={handleWhatsAppClick}
              className="text-whatsapp hover:text-whatsapp/80 transition-colors text-sm font-semibold underline"
            >
              Clique para conversar →
            </button>
          </div>
        </div>
        
        {/* Redes Sociais */}
        <div className="flex justify-center gap-6 mb-8 pb-8 border-b border-primary-foreground/10">
          <a 
            href="https://instagram.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="hover:text-secondary transition-colors"
            aria-label="Instagram"
          >
            <Instagram className="h-6 w-6" />
          </a>
          <a 
            href="https://facebook.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="hover:text-secondary transition-colors"
            aria-label="Facebook"
          >
            <Facebook className="h-6 w-6" />
          </a>
        </div>
        
        {/* Copyright */}
        <div className="text-center text-primary-foreground/60 text-sm">
          <p>© {new Date().getFullYear()} Dental Prime. Todos os direitos reservados.</p>
          <p className="mt-2">CRO/SP 12345 - CNPJ: 00.000.000/0001-00</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
