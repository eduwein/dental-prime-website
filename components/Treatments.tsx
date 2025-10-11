"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Smile, 
  Sparkles, 
  Crown, 
  Activity,
  Heart,
  Stethoscope,
  Zap,
  Star,
  Shield,
  Moon,
  Volume2,
  Clipboard,
  Gem,
  ChevronLeft,
  ChevronRight
} from "lucide-react";

const Treatments = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const treatments = [
    {
      icon: Smile,
      title: "Aparelhos ortodônticos",
      description: "Corrija o alinhamento dos dentes com aparelhos fixos ou móveis personalizados para um sorriso perfeito."
    },
    {
      icon: Zap,
      title: "Invisalign",
      description: "Ortodontia invisível com alinhadores transparentes removíveis de última geração, discretos e eficazes."
    },
    {
      icon: Activity,
      title: "Implantes dentários",
      description: "Recupere dentes perdidos com implantes de titânio duráveis e com aparência natural."
    },
    {
      icon: Heart,
      title: "Tratamento da gengiva (Periodontia)",
      description: "Cuide da saúde das gengivas e previna doenças periodontais com tratamento especializado."
    },
    {
      icon: Stethoscope,
      title: "Tratamento de canal (Endodontia)",
      description: "Salve dentes comprometidos com tratamento endodôntico moderno e indolor."
    },
    {
      icon: Clipboard,
      title: "Clínica Geral",
      description: "Atendimento odontológico completo para todas as necessidades da sua família."
    },
    {
      icon: Gem,
      title: "Lentes de contato Dentais",
      description: "Transforme seu sorriso com lâminas ultrafinas de porcelana de alta qualidade."
    },
    {
      icon: Star,
      title: "Planejamento do Sorriso",
      description: "Design digital personalizado do seu novo sorriso antes de iniciar o tratamento."
    },
    {
      icon: Shield,
      title: "Prevenção",
      description: "Limpezas e check-ups regulares para manter sua saúde bucal sempre em dia."
    },
    {
      icon: Moon,
      title: "Tratamento para Bruxismo",
      description: "Proteja seus dentes do ranger noturno com placas personalizadas e confortáveis."
    },
    {
      icon: Volume2,
      title: "Placa de Ronco",
      description: "Solução eficaz para reduzir o ronco e melhorar a qualidade do seu sono."
    },
    {
      icon: Sparkles,
      title: "Clareamento Dental",
      description: "Dentes mais brancos e brilhantes com clareamento a laser ou caseiro supervisionado."
    },
    {
      icon: Crown,
      title: "Prótese Dentárias",
      description: "Próteses fixas e removíveis sob medida para restaurar função e estética do sorriso."
    },
    {
      icon: Crown,
      title: "Coroas de Porcelana",
      description: "Restaurações estéticas e resistentes em porcelana de alta qualidade e durabilidade."
    }
  ];

  const itemsPerPage = 3;
  const totalPages = Math.ceil(treatments.length / itemsPerPage);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % totalPages);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + totalPages) % totalPages);
  };

  const getVisibleTreatments = () => {
    const start = currentIndex * itemsPerPage;
    return treatments.slice(start, start + itemsPerPage);
  };

  const handleWhatsAppClick = (treatment: string) => {
    const message = encodeURIComponent(`Olá! Gostaria de saber mais sobre ${treatment}.`);
    window.open(`https://wa.me/5511999999999?text=${message}`, "_blank");
  };

  return (
    <section id="tratamentos" className="py-20 px-4 bg-gradient-section">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            Nossos Tratamentos
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Soluções completas para transformar seu sorriso com excelência e tecnologia
          </p>
        </div>
        
        {/* Carrossel Container */}
        <div className="relative">
          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 min-h-[400px]">
            {getVisibleTreatments().map((treatment, index) => (
              <Card 
                key={currentIndex * itemsPerPage + index}
                className="group hover:shadow-strong transition-all duration-300 hover:-translate-y-2 flex flex-col h-full"
              >
                <CardHeader>
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-accent/10 group-hover:bg-accent transition-colors duration-300 mb-4">
                    <treatment.icon className="h-8 w-8 text-accent group-hover:text-accent-foreground transition-colors duration-300" />
                  </div>
                  <CardTitle className="text-xl text-foreground min-h-[56px]">
                    {treatment.title}
                  </CardTitle>
                </CardHeader>
                
                <CardContent className="flex-1">
                  <p className="text-muted-foreground">
                    {treatment.description}
                  </p>
                </CardContent>
                
                <CardFooter>
                  <Button 
                    variant="accent" 
                    className="w-full"
                    onClick={() => handleWhatsAppClick(treatment.title)}
                  >
                    Agendar Consulta
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>

          {/* Controles de Navegação */}
          <div className="flex items-center justify-center gap-6">
            <Button
              variant="outline"
              size="icon"
              onClick={prevSlide}
              className="rounded-full hover:bg-accent hover:text-accent-foreground transition-colors h-12 w-12"
              aria-label="Página anterior"
            >
              <ChevronLeft className="h-6 w-6" />
            </Button>

            {/* Indicadores de Página */}
            <div className="flex gap-2">
              {Array.from({ length: totalPages }).map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`h-3 rounded-full transition-all duration-300 ${
                    index === currentIndex 
                      ? "bg-accent w-8" 
                      : "bg-muted hover:bg-accent/50 w-3"
                  }`}
                  aria-label={`Ir para página ${index + 1}`}
                />
              ))}
            </div>

            <Button
              variant="outline"
              size="icon"
              onClick={nextSlide}
              className="rounded-full hover:bg-accent hover:text-accent-foreground transition-colors h-12 w-12"
              aria-label="Próxima página"
            >
              <ChevronRight className="h-6 w-6" />
            </Button>
          </div>

          {/* Contador de Páginas */}
          <div className="text-center mt-4 text-sm text-muted-foreground">
            Página {currentIndex + 1} de {totalPages}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Treatments;
