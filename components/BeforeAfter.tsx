"use client";  
import { Button } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";const BeforeAfter = () => {
  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '5511999999999';
  
  const handleWhatsAppClick = () => {
    const message = encodeURIComponent("Olá! Quero essa transformação! Gostaria de agendar uma avaliação.");
    window.open(`https://wa.me/${whatsappNumber}?text=${message}`, "_blank");
  };

  return (
    <section className="py-20 px-4 bg-gray-50">
      <div className="container mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            Transformações Reais
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Resultados que falam por si: veja como transformamos sorrisos
          </p>
        </div>
        
        <div className="max-w-4xl mx-auto mb-12">
          <div className="relative group overflow-hidden rounded-2xl shadow-strong animate-scale-in">
            <img 
              src="/assets/before-after-1.jpg" 
              alt="Antes e depois do tratamento dental" 
              className="w-full h-auto"
            />
            
            {/* Labels */}
            <div className="absolute top-8 left-8 bg-destructive/90 text-destructive-foreground px-4 py-2 rounded-lg font-bold">
              ANTES
            </div>
            <div className="absolute top-8 right-8 bg-whatsapp/90 text-whatsapp-foreground px-4 py-2 rounded-lg font-bold">
              DEPOIS
            </div>
          </div>
          
          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 mt-8 animate-fade-in">
            <div className="text-center p-6 rounded-xl bg-muted">
              <p className="text-3xl font-bold text-secondary mb-2">+500</p>
              <p className="text-sm text-muted-foreground">Sorrisos Transformados</p>
            </div>
            <div className="text-center p-6 rounded-xl bg-muted">
              <p className="text-3xl font-bold text-secondary mb-2">98%</p>
              <p className="text-sm text-muted-foreground">Satisfação dos Pacientes</p>
            </div>
            <div className="text-center p-6 rounded-xl bg-muted">
              <p className="text-3xl font-bold text-secondary mb-2">15+</p>
              <p className="text-sm text-muted-foreground">Anos de Experiência</p>
            </div>
          </div>
        </div>
        
        <div className="text-center animate-fade-in">
          <p className="text-2xl font-bold text-foreground mb-6">
            Quero essa transformação!
          </p>
          <Button 
            variant="whatsapp" 
            size="xl"
            onClick={handleWhatsAppClick}
            className="animate-pulse-soft"
          >
            <WhatsAppIcon className="h-6 w-6" />
            Agendar pelo WhatsApp
          </Button>
        </div>
      </div>
    </section>
  );
};

export default BeforeAfter;
