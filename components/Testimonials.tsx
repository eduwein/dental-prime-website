"use client";  
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";

const Testimonials = () => {
  const testimonials = [
    {
      name: "Ana Paula Costa",
      text: "Experiência incrível! A equipe é super atenciosa e o resultado ficou perfeito. Meu sorriso nunca esteve tão bonito!",
      rating: 5
    },
    {
      name: "Carlos Eduardo",
      text: "Fiz implantes dentários e o processo foi muito mais tranquilo do que imaginava. Profissionais extremamente competentes!",
      rating: 5
    },
    {
      name: "Marina Oliveira",
      text: "O clareamento dental superou minhas expectativas. Atendimento cinco estrelas e ambiente super confortável!",
      rating: 5
    }
  ];

  const handleWhatsAppClick = () => {
    window.open("https://wa.me/5511999999999?text=Olá! Quero ser o próximo a sorrir com confiança! Gostaria de agendar uma consulta.", "_blank");
  };

  return (
    <section className="py-20 px-4 bg-gradient-section">
      <div className="container mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            O Que Nossos Pacientes Dizem
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Depoimentos reais de quem já transformou seu sorriso conosco
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {testimonials.map((testimonial, index) => (
            <Card 
              key={index}
              className="hover:shadow-strong transition-all duration-300 hover:-translate-y-2 animate-scale-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="p-6 space-y-4">
                {/* Stars */}
                <div className="flex gap-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-whatsapp text-whatsapp" />
                  ))}
                </div>
                
                {/* Text */}
                <p className="text-muted-foreground italic">
                  "{testimonial.text}"
                </p>
                
                {/* Name */}
                <p className="font-bold text-foreground">
                  {testimonial.name}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="text-center animate-fade-in">
          <p className="text-2xl font-bold text-foreground mb-6">
            Seja o próximo a sorrir com confiança!
          </p>
          <Button 
            variant="whatsapp" 
            size="xl"
            onClick={handleWhatsAppClick}
            className="animate-pulse-soft"
          >
            <WhatsAppIcon className="h-6 w-6" />
            Falar no WhatsApp
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
