"use client";  
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Smile, Sparkles, Wrench, Crown } from "lucide-react";

const Treatments = () => {
  const treatments = [
    {
      icon: Sparkles,
      title: "Clareamento Dental",
      description: "Dentes mais brancos e brilhantes em poucas sessões com tecnologia LED de última geração.",
      features: ["Resultado imediato", "Sem sensibilidade", "Seguro e eficaz"]
    },
    {
      icon: Crown,
      title: "Lentes de Contato Dental",
      description: "Transforme seu sorriso com lâminas ultrafinas de porcelana para um resultado natural.",
      features: ["Sorriso perfeito", "Durabilidade", "Mínima invasão"]
    },
    {
      icon: Wrench,
      title: "Implantes Dentários",
      description: "Recupere a função e estética dos dentes perdidos com implantes de titânio.",
      features: ["Solução definitiva", "Conforto total", "Alta tecnologia"]
    },
    {
      icon: Smile,
      title: "Ortodontia Invisível",
      description: "Alinhe seus dentes de forma discreta com alinhadores transparentes personalizados.",
      features: ["Invisível", "Removível", "Resultados rápidos"]
    }
  ];

  const handleWhatsAppClick = (treatment: string) => {
    const message = encodeURIComponent(`Olá! Gostaria de saber mais sobre ${treatment}.`);
    window.open(`https://wa.me/5511999999999?text=${message}`, "_blank");
  };

  return (
    <section id="tratamentos" className="py-20 px-4 bg-gradient-section">
      <div className="container mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            Nossos Tratamentos
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Soluções completas para transformar seu sorriso com excelência e tecnologia
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {treatments.map((treatment, index) => (
            <Card 
              key={index}
              className="group hover:shadow-strong transition-all duration-300 hover:-translate-y-2 animate-scale-in flex flex-col"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardHeader>
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-accent/10 group-hover:bg-accent transition-colors duration-300 mb-4">
                  <treatment.icon className="h-8 w-8 text-accent group-hover:text-accent-foreground transition-colors duration-300" />
                </div>
                <CardTitle className="text-xl text-foreground">
                  {treatment.title}
                </CardTitle>
              </CardHeader>
              
              <CardContent className="flex-1 space-y-4">
                <p className="text-muted-foreground">
                  {treatment.description}
                </p>
                <ul className="space-y-2">
                  {treatment.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-sm text-foreground">
                      <span className="w-1.5 h-1.5 rounded-full bg-secondary mr-2" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </CardContent>
              
              <CardFooter>
                <Button 
                  variant="accent" 
                  className="w-full"
                  onClick={() => handleWhatsAppClick(treatment.title)}
                >
                  Tirar dúvidas no WhatsApp
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Treatments;
