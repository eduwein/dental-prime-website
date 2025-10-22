"use client";  
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Clock, Phone, Mail } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";

const Location = () => {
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

  const handleWhatsAppClick = () => {
    const message = encodeURIComponent("Olá! Gostaria de mais informações sobre a clínica.");
    window.open(`https://wa.me/${whatsappNumber}?text=${message}`, "_blank");
  };

  const handleMapsClick = () => {
    window.open("https://maps.google.com", "_blank");
  };

  return (
    <section id="localizacao" className="py-12 sm:py-16 md:py-20 px-4 bg-gray-50 w-full overflow-hidden">
      <div className="container mx-auto w-full">
        <div className="text-center mb-8 sm:mb-12 md:mb-16 animate-fade-in w-full">
          <h2 className="text-[clamp(1.75rem,6vw,3rem)] font-bold text-primary mb-3 sm:mb-4 leading-tight">
            Onde Estamos
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto px-2 mb-4">
            Localização privilegiada no <span className="font-bold text-primary">centro da cidade</span> para sua comodidade
          </p>
          <div className="flex flex-wrap justify-center gap-3 sm:gap-4 max-w-2xl mx-auto">
            <div className="flex items-center gap-2 bg-secondary/10 px-4 py-2 rounded-full">
              <MapPin className="h-5 w-5 text-secondary" />
              <span className="text-sm sm:text-base font-semibold text-primary">Centro da Cidade</span>
            </div>
            <div className="flex items-center gap-2 bg-secondary/10 px-4 py-2 rounded-full">
              <svg className="h-5 w-5 text-secondary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              <span className="text-sm sm:text-base font-semibold text-primary">Fácil Acesso</span>
            </div>
            <div className="flex items-center gap-2 bg-secondary/10 px-4 py-2 rounded-full">
              <svg className="h-5 w-5 text-secondary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7v8a2 2 0 002 2h6M8 7V5a2 2 0 012-2h4.586a1 1 0 01.707.293l4.414 4.414a1 1 0 01.293.707V15a2 2 0 01-2 2h-2M8 7H6a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2v-2" />
              </svg>
              <span className="text-sm sm:text-base font-semibold text-primary">Região de fácil estacionamento</span>
            </div>
          </div>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 w-full">
          {/* Coluna Esquerda - Informações de Contato */}
          <div className="space-y-3 sm:space-y-4 animate-slide-in-right w-full">
            <div className="bg-primary rounded-xl sm:rounded-2xl p-5 sm:p-6 md:p-8 text-primary-foreground w-full">
              <h3 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6 leading-tight">
                Estamos Prontos para Atender Você!
              </h3>
              
              <div className="space-y-3 sm:space-y-4 md:space-y-6 w-full">
                {/* Endereço */}
                <Card className="bg-background/10 border-none w-full">
                  <CardContent className="p-3 sm:p-4 flex items-start gap-3 sm:gap-4">
                    <MapPin className="h-5 w-5 sm:h-6 sm:w-6 text-secondary flex-shrink-0 mt-1" />
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-primary-foreground mb-1 text-sm sm:text-base">Endereço</p>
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
                  <CardContent className="p-3 sm:p-4 flex items-start gap-3 sm:gap-4">
                    <Clock className="h-5 w-5 sm:h-6 sm:w-6 text-secondary flex-shrink-0 mt-1" />
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-primary-foreground mb-1 text-sm sm:text-base">Horário</p>
                      <div className="text-primary-foreground/90 text-xs sm:text-sm space-y-1">
                        <p>{businessDays}: {morningStart} - {morningEnd} / {afternoonStart} - {afternoonEnd}</p>
                        <p>Sábado: {saturdayHours}</p>
                        <p>Domingo: Fechado</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                
                {/* WhatsApp - DESTAQUE */}
                <Card className="bg-whatsapp border-none w-full">
                  <CardContent className="p-3 sm:p-4 flex items-start gap-3 sm:gap-4">
                    <WhatsAppIcon className="h-5 w-5 sm:h-6 sm:w-6 text-whatsapp-foreground flex-shrink-0 mt-1" />
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-whatsapp-foreground mb-1 text-sm sm:text-base">WhatsApp</p>
                      <p className="text-whatsapp-foreground text-base sm:text-lg font-bold mb-1">
                        {whatsappNumber.replace(/^55/, '').replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3')}
                      </p>
                      <p className="text-whatsapp-foreground/90 text-xs sm:text-sm mb-2 sm:mb-3">
                        Resposta rápida e agendamento fácil!
                      </p>
                      <Button 
                        variant="outline"
                        size="sm"
                        onClick={handleWhatsAppClick}
                        className="bg-background/20 border-whatsapp-foreground text-whatsapp-foreground hover:bg-background/30 w-full sm:w-auto min-w-[160px] h-9 sm:h-auto text-xs sm:text-sm"
                      >
                        Iniciar Conversa
                      </Button>
                    </div>
                  </CardContent>
                </Card>
                
                {/* Telefone */}
                <Card className="bg-background/10 border-none w-full">
                  <CardContent className="p-3 sm:p-4 flex items-start gap-3 sm:gap-4">
                    <Phone className="h-5 w-5 sm:h-6 sm:w-6 text-secondary flex-shrink-0 mt-1" />
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-primary-foreground mb-1 text-sm sm:text-base">Telefone</p>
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
                  <CardContent className="p-3 sm:p-4 flex items-start gap-3 sm:gap-4">
                    <Mail className="h-5 w-5 sm:h-6 sm:w-6 text-secondary flex-shrink-0 mt-1" />
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-primary-foreground mb-1 text-sm sm:text-base">Email</p>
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
          <div className="h-[400px] sm:h-[500px] md:h-[600px] lg:h-full min-h-[400px] animate-fade-in w-full">
            <div className="w-full h-full rounded-xl sm:rounded-2xl overflow-hidden shadow-strong">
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
