"use client";  
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Clock, Phone, Mail } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";

const Location = () => {
  const { ref: sectionRef, isVisible } = useScrollAnimation({ threshold: 0.1 });
  const { ref: cardsRef, isVisible: cardsVisible } = useScrollAnimation({ threshold: 0.1 });
  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '5511999999999';
  const phoneNumber = process.env.NEXT_PUBLIC_PHONE_NUMBER || '5130374226';
  const clinicName = process.env.NEXT_PUBLIC_CLINIC_NAME || 'Dental Prime';
  const clinicAddress = process.env.NEXT_PUBLIC_CLINIC_ADDRESS || 'Endereço não configurado';
  const clinicEmail = process.env.NEXT_PUBLIC_CLINIC_EMAIL || 'contato@dentalprime.com.br';
  const morningStart = process.env.NEXT_PUBLIC_MORNING_START || '08:30';
  const morningEnd = process.env.NEXT_PUBLIC_MORNING_END || '11:30';
  const afternoonStart = process.env.NEXT_PUBLIC_AFTERNOON_START || '13:30';
  const afternoonEnd = process.env.NEXT_PUBLIC_AFTERNOON_END || '18:00';
  const businessDays = process.env.NEXT_PUBLIC_BUSINESS_DAYS || 'Segunda à Sexta';
  const saturdayHours = process.env.NEXT_PUBLIC_SATURDAY_HOURS || 'Fechado';
  const mapEmbedUrl = process.env.NEXT_PUBLIC_MAP_EMBED_URL || '';
  const googleMapsLink = process.env.NEXT_PUBLIC_GOOGLE_MAPS_LINK || 'https://www.google.com/maps';

  const handleWhatsAppClick = () => {
    const message = encodeURIComponent("Olá! Gostaria de mais informações sobre a clínica.");
    window.open(`https://wa.me/${whatsappNumber}?text=${message}`, "_blank");
  };

  const handleMapsClick = () => {
    window.open(googleMapsLink, "_blank");
  };

  return (
    <section id="localizacao" className="py-8 sm:py-12 md:py-16 lg:py-20 px-3 sm:px-4 bg-gray-50 w-full overflow-hidden">
      <div className="container mx-auto w-full max-w-7xl">
        <div 
          ref={sectionRef as React.RefObject<HTMLDivElement>}
          className={`text-center mb-6 sm:mb-8 md:mb-12 lg:mb-16 w-full px-2 transition-all duration-700 ease-out ${
            isVisible ? 'scroll-visible' : 'scroll-hidden'
          }`}
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-2 sm:mb-3 md:mb-4 leading-tight">
            Onde Estamos
          </h2>
          <p className="text-sm sm:text-base md:text-lg lg:text-xl text-muted-foreground max-w-3xl mx-auto px-2 mb-3 sm:mb-4">
            Localização privilegiada no <span className="font-bold text-primary">centro da cidade</span> para sua comodidade
          </p>
          <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-2 sm:gap-3 md:gap-4 max-w-2xl mx-auto">
            <div className="flex items-center justify-center gap-2 bg-secondary/10 px-3 sm:px-4 py-2 rounded-full">
              <MapPin className="h-4 w-4 sm:h-5 sm:w-5 text-secondary flex-shrink-0" />
              <span className="text-xs sm:text-sm md:text-base font-semibold text-primary">Centro da Cidade</span>
            </div>
            <div className="flex items-center justify-center gap-2 bg-secondary/10 px-3 sm:px-4 py-2 rounded-full">
              <svg className="h-4 w-4 sm:h-5 sm:w-5 text-secondary flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              <span className="text-xs sm:text-sm md:text-base font-semibold text-primary">Fácil Acesso</span>
            </div>
            <div className="flex items-center justify-center gap-2 bg-secondary/10 px-3 sm:px-4 py-2 rounded-full">
              <svg className="h-4 w-4 sm:h-5 sm:w-5 text-secondary flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7v8a2 2 0 002 2h6M8 7V5a2 2 0 012-2h4.586a1 1 0 01.707.293l4.414 4.414a1 1 0 01.293.707V15a2 2 0 01-2 2h-2M8 7H6a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2v-2" />
              </svg>
              <span className="text-xs sm:text-sm md:text-base font-semibold text-primary whitespace-nowrap">Fácil Estacionamento</span>
            </div>
          </div>
        </div>
        
        <div 
          ref={cardsRef as React.RefObject<HTMLDivElement>}
          className={`grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 md:gap-8 w-full transition-all duration-700 ease-out ${
            cardsVisible ? 'scroll-visible' : 'scroll-hidden'
          }`}
        >
          {/* Coluna Esquerda - Informações de Contato */}
          <div className="space-y-3 sm:space-y-4 w-full">
            <div className="bg-primary rounded-lg sm:rounded-xl md:rounded-2xl p-4 sm:p-5 md:p-6 lg:p-8 text-primary-foreground w-full">
              <h3 className="text-lg sm:text-xl md:text-2xl font-bold mb-3 sm:mb-4 md:mb-6 leading-tight">
                Estamos Prontos para Atender Você!
              </h3>
              
              <div className="space-y-2.5 sm:space-y-3 md:space-y-4 lg:space-y-6 w-full">
                {/* Endereço */}
                <Card className="bg-background/10 border-none w-full">
                  <CardContent className="p-3 sm:p-4 flex items-start gap-2.5 sm:gap-3 md:gap-4">
                    <MapPin className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6 text-secondary flex-shrink-0 mt-0.5 sm:mt-1" />
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-primary-foreground mb-1 text-xs sm:text-sm md:text-base">Endereço</p>
                      <p className="text-primary-foreground/90 text-xs sm:text-sm leading-relaxed mb-2">
                        {clinicAddress}
                      </p>
                      <div className="bg-secondary/20 rounded-lg p-2 mb-2">
                        <p className="text-xs sm:text-sm font-semibold text-secondary-foreground">
                          🎯 Localização Central • Fácil Acesso
                        </p>
                      </div>
                      <button 
                        onClick={handleMapsClick}
                        className="text-secondary hover:text-accent transition-colors text-xs sm:text-sm font-medium underline"
                      >
                        Ver no Google Maps
                      </button>
                    </div>
                  </CardContent>
                </Card>
                
                {/* Horário */}
                <Card className="bg-background/10 border-none w-full">
                  <CardContent className="p-3 sm:p-4 flex items-start gap-2.5 sm:gap-3 md:gap-4">
                    <Clock className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6 text-secondary flex-shrink-0 mt-0.5 sm:mt-1" />
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-primary-foreground mb-1 text-xs sm:text-sm md:text-base">Horário</p>
                      <div className="text-primary-foreground/90 text-xs sm:text-sm space-y-0.5 sm:space-y-1">
                        <p className="leading-relaxed">{businessDays}: {morningStart} - {morningEnd} / {afternoonStart} - {afternoonEnd}</p>
                        <p>Sábado: {saturdayHours}</p>
                        <p>Domingo: Fechado</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                
                {/* WhatsApp - DESTAQUE */}
                <Card className="bg-whatsapp border-none w-full">
                  <CardContent className="p-3 sm:p-4 flex items-start gap-2.5 sm:gap-3 md:gap-4">
                    <WhatsAppIcon className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6 text-whatsapp-foreground flex-shrink-0 mt-0.5 sm:mt-1" />
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-whatsapp-foreground mb-1 text-xs sm:text-sm md:text-base">WhatsApp</p>
                      <p className="text-whatsapp-foreground text-sm sm:text-base md:text-lg font-bold mb-1">
                        {whatsappNumber.replace(/^55/, '').replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3')}
                      </p>
                      <p className="text-whatsapp-foreground/90 text-xs sm:text-sm mb-2">
                        Resposta rápida e agendamento fácil!
                      </p>
                      <Button 
                        variant="outline"
                        size="sm"
                        onClick={handleWhatsAppClick}
                        className="bg-background/20 border-whatsapp-foreground text-whatsapp-foreground hover:bg-background/30 w-full sm:w-auto min-w-[140px] h-8 sm:h-9 text-xs sm:text-sm"
                      >
                        Iniciar Conversa
                      </Button>
                    </div>
                  </CardContent>
                </Card>
                
                {/* Telefone */}
                <Card className="bg-background/10 border-none w-full">
                  <CardContent className="p-3 sm:p-4 flex items-start gap-2.5 sm:gap-3 md:gap-4">
                    <Phone className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6 text-secondary flex-shrink-0 mt-0.5 sm:mt-1" />
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-primary-foreground mb-1 text-xs sm:text-sm md:text-base">Telefone</p>
                      <a 
                        href={`tel:${phoneNumber}`}
                        className="text-primary-foreground/90 hover:text-secondary transition-colors text-xs sm:text-sm"
                      >
                        {phoneNumber.replace(/^55/, '').replace(/(\d{2})(\d{4})(\d{4})/, '($1) $2-$3')}
                      </a>
                    </div>
                  </CardContent>
                </Card>
                
                {/* Email */}
                <Card className="bg-background/10 border-none w-full">
                  <CardContent className="p-3 sm:p-4 flex items-start gap-2.5 sm:gap-3 md:gap-4">
                    <Mail className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6 text-secondary flex-shrink-0 mt-0.5 sm:mt-1" />
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-primary-foreground mb-1 text-xs sm:text-sm md:text-base">Email</p>
                      <a 
                        href={`mailto:${clinicEmail}`}
                        className="text-primary-foreground/90 hover:text-secondary transition-colors text-xs sm:text-sm break-all"
                      >
                        {clinicEmail}
                      </a>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
          
          {/* Coluna Direita - Google Maps */}
          <div className="h-[350px] sm:h-[400px] md:h-[500px] lg:h-full min-h-[350px] w-full">
            <div className="w-full h-full rounded-lg sm:rounded-xl md:rounded-2xl overflow-hidden shadow-strong">
              <iframe 
                src={mapEmbedUrl}
                width="100%" 
                height="100%" 
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title={`Localização ${clinicName}`}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Location;
