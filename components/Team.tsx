"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";

const Team = () => {
  const { ref: sectionRef, isVisible } = useScrollAnimation({ threshold: 0.1 });
  const { ref: cardsRef, isVisible: cardsVisible } = useScrollAnimation({ threshold: 0.1 });
  const team = [
    {
      name: "Dr. Eduardo",
      specialty: "Cirurgião-Dentista",
      image: "/assets/dr eduardo.png",
      description: "Especialista em Ortodontia e Reabilitação Oral"
    },
    {
      name: "Dra. Vanessa",
      specialty: "Cirurgiã-Dentista",
      image: "/assets/Vanessa3.jpg",
      description: "Especialista em Periodontia, Endodontia e Harmonização Orofacial"
    }
  ];

  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '5511999999999';

  const handleWhatsAppClick = () => {
    const message = encodeURIComponent("Olá! Gostaria de agendar uma consulta de implantodontia com Dr. Eduardo Weingaertner.");
    window.open(`https://wa.me/${whatsappNumber}?text=${message}`, "_blank");
  };

  return (
    <section 
      ref={sectionRef as React.RefObject<HTMLElement>}
      className="w-full py-12 sm:py-16 md:py-20 px-4 sm:px-6 bg-gray-50 overflow-hidden"
    >
      <div className="container mx-auto max-w-7xl w-full">
        <div className={`text-center mb-10 sm:mb-12 md:mb-16 w-full scroll-hidden ${isVisible ? 'scroll-visible' : ''}`}>
          <h2 className="text-[clamp(1.75rem,6vw,3rem)] font-bold text-primary mb-3 sm:mb-4 px-2 leading-tight">
            Nossa Equipe de Especialistas
          </h2>
          <p className="text-[clamp(0.875rem,3.5vw,1.25rem)] text-muted-foreground max-w-2xl mx-auto px-4 leading-relaxed">
            Profissionais dedicados e apaixonados por criar sorrisos perfeitos
          </p>
        </div>
        
        <div 
          ref={cardsRef as React.RefObject<HTMLDivElement>}
          className={`w-full grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 md:gap-8 max-w-5xl mx-auto mb-8 sm:mb-10 md:mb-12 scroll-hidden ${cardsVisible ? 'scroll-visible stagger-children' : ''}`}
        >
          {team.map((member, index) => (
            <Card 
              key={index}
              className="group hover:shadow-strong transition-all duration-300 hover:-translate-y-2 animate-scale-in overflow-hidden w-full"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="relative h-64 sm:h-72 md:h-80 overflow-hidden w-full">
                <img 
                  src={member.image} 
                  alt={member.name}
                  className={`w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 ${
                    member.name === "Dr. Eduardo" ? "object-top" : ""
                  }`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/90 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5 md:p-6 text-background w-full">
                  <h3 className="text-xl sm:text-2xl font-bold mb-1 leading-tight">{member.name}</h3>
                  <p className="text-sm sm:text-base text-background/90 font-medium">{member.specialty}</p>
                </div>
              </div>
              <CardContent className="p-4 sm:p-5 md:p-6 w-full">
                <p className="text-sm sm:text-base text-muted-foreground text-center leading-relaxed">
                  {member.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="text-center animate-fade-in w-full px-2">
          <p className="text-base sm:text-lg text-foreground mb-3 sm:mb-4 leading-relaxed">
            Agende uma consulta com nossos especialistas
          </p>
          <Button 
            variant="whatsapp" 
            size="lg"
            onClick={handleWhatsAppClick}
            className="w-full sm:w-auto sm:min-w-[240px] h-12 md:h-14 text-sm sm:text-base"
          >
            <WhatsAppIcon className="h-4 w-4 sm:h-5 sm:w-5 flex-shrink-0" />
            <span className="truncate">Agendar pelo WhatsApp</span>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Team;
