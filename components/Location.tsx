"use client";  
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Clock, Phone, Mail } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";

const Location = () => {
  const handleWhatsAppClick = () => {
    window.open("https://wa.me/5511999999999?text=Olá! Gostaria de mais informações sobre a clínica.", "_blank");
  };

  const handleMapsClick = () => {
    window.open("https://maps.google.com", "_blank");
  };

  return (
    <section id="localizacao" className="py-20 px-4 bg-background">
      <div className="container mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            Onde Estamos
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Visite-nos e conheça nossa estrutura moderna e acolhedora
          </p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Coluna Esquerda - Informações de Contato */}
          <div className="space-y-4 animate-slide-in-right">
            <div className="bg-primary rounded-2xl p-8 text-primary-foreground">
              <h3 className="text-2xl font-bold mb-6">
                Estamos Prontos para Atender Você!
              </h3>
              
              <div className="space-y-6">
                {/* Endereço */}
                <Card className="bg-background/10 border-none">
                  <CardContent className="p-4 flex items-start gap-4">
                    <MapPin className="h-6 w-6 text-secondary flex-shrink-0 mt-1" />
                    <div>
                      <p className="font-semibold text-primary-foreground mb-1">Endereço</p>
                      <p className="text-primary-foreground/90 text-sm">
                        Av. Paulista, 1000 - Bela Vista<br />
                        São Paulo, SP - 01310-100
                      </p>
                      <button 
                        onClick={handleMapsClick}
                        className="text-secondary hover:text-accent transition-colors text-sm font-medium mt-2 underline"
                      >
                        Ver no Google Maps
                      </button>
                    </div>
                  </CardContent>
                </Card>
                
                {/* Horário */}
                <Card className="bg-background/10 border-none">
                  <CardContent className="p-4 flex items-start gap-4">
                    <Clock className="h-6 w-6 text-secondary flex-shrink-0 mt-1" />
                    <div>
                      <p className="font-semibold text-primary-foreground mb-1">Horário</p>
                      <div className="text-primary-foreground/90 text-sm space-y-1">
                        <p>Seg - Sex: 8h às 18h</p>
                        <p>Sábado: 8h às 12h</p>
                        <p>Domingo: Fechado</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                
                {/* WhatsApp - DESTAQUE */}
                <Card className="bg-whatsapp border-none">
                  <CardContent className="p-4 flex items-start gap-4">
                    <WhatsAppIcon className="h-6 w-6 text-whatsapp-foreground flex-shrink-0 mt-1" />
                    <div className="flex-1">
                      <p className="font-semibold text-whatsapp-foreground mb-1">WhatsApp</p>
                      <p className="text-whatsapp-foreground text-lg font-bold mb-1">
                        (11) 99999-9999
                      </p>
                      <p className="text-whatsapp-foreground/90 text-sm mb-3">
                        Resposta rápida e agendamento fácil!
                      </p>
                      <Button 
                        variant="outline"
                        size="sm"
                        onClick={handleWhatsAppClick}
                        className="bg-background/20 border-whatsapp-foreground text-whatsapp-foreground hover:bg-background/30"
                      >
                        Iniciar Conversa
                      </Button>
                    </div>
                  </CardContent>
                </Card>
                
                {/* Telefone */}
                <Card className="bg-background/10 border-none">
                  <CardContent className="p-4 flex items-start gap-4">
                    <Phone className="h-6 w-6 text-secondary flex-shrink-0 mt-1" />
                    <div>
                      <p className="font-semibold text-primary-foreground mb-1">Telefone</p>
                      <a 
                        href="tel:1133334444"
                        className="text-primary-foreground/90 hover:text-secondary transition-colors text-sm"
                      >
                        (11) 3333-4444
                      </a>
                    </div>
                  </CardContent>
                </Card>
                
                {/* Email */}
                <Card className="bg-background/10 border-none">
                  <CardContent className="p-4 flex items-start gap-4">
                    <Mail className="h-6 w-6 text-secondary flex-shrink-0 mt-1" />
                    <div>
                      <p className="font-semibold text-primary-foreground mb-1">Email</p>
                      <a 
                        href="mailto:contato@dentalprime.com.br"
                        className="text-primary-foreground/90 hover:text-secondary transition-colors text-sm break-all"
                      >
                        contato@dentalprime.com.br
                      </a>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
          
          {/* Coluna Direita - Google Maps */}
          <div className="h-[600px] lg:h-full min-h-[400px] animate-fade-in">
            <div className="w-full h-full rounded-2xl overflow-hidden shadow-strong">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3657.1975833960455!2d-46.656619!3d-23.561684!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce59c8da0aa315%3A0xd59f9431f2c9776a!2sAv.%20Paulista%2C%201000%20-%20Bela%20Vista%2C%20S%C3%A3o%20Paulo%20-%20SP!5e0!3m2!1spt-BR!2sbr!4v1234567890"
                width="100%" 
                height="100%" 
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Localização da Dental Prime"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Location;
