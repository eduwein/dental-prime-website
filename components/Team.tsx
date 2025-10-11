"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";

const Team = () => {
  const team = [
    {
      name: "Dr. Eduardo",
      specialty: "Cirurgião-Dentista",
      image: "/assets/dr eduardo.png",
      description: "Especialista em Odontologia Estética e Reabilitação Oral"
    },
    {
      name: "Dra. Vanessa",
      specialty: "Cirurgiã-Dentista",
      image: "/assets/Vanessa3.jpg",
      description: "Especialista em Ortodontia e Harmonização Orofacial"
    }
  ];

  const handleWhatsAppClick = () => {
    window.open("https://wa.me/5511999999999?text=Olá! Gostaria de agendar uma consulta com os especialistas.", "_blank");
  };

  return (
    <section className="py-20 px-4 bg-gradient-section">
      <div className="container mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            Nossa Equipe de Especialistas
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Profissionais dedicados e apaixonados por criar sorrisos perfeitos
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-12">
          {team.map((member, index) => (
            <Card 
              key={index}
              className="group hover:shadow-strong transition-all duration-300 hover:-translate-y-2 animate-scale-in overflow-hidden"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="relative h-80 overflow-hidden">
                <img 
                  src={member.image} 
                  alt={member.name}
                  className={`w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 ${
                    member.name === "Dr. Eduardo" ? "object-top" : ""
                  }`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/90 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 text-background">
                  <h3 className="text-2xl font-bold mb-1">{member.name}</h3>
                  <p className="text-background/90 font-medium">{member.specialty}</p>
                </div>
              </div>
              <CardContent className="p-6">
                <p className="text-muted-foreground text-center">
                  {member.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="text-center animate-fade-in">
          <p className="text-lg text-foreground mb-4">
            Agende uma consulta com nossos especialistas
          </p>
          <Button 
            variant="whatsapp" 
            size="lg"
            onClick={handleWhatsAppClick}
          >
            <WhatsAppIcon className="h-5 w-5" />
            Agendar pelo WhatsApp
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Team;
