"use client";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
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
  ChevronRight,
  Check,
  Clock,
  Award
} from "lucide-react";

const Treatments = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const { ref: sectionRef, isVisible } = useScrollAnimation({ threshold: 0.1 });
  const { ref: cardsRef, isVisible: cardsVisible } = useScrollAnimation({ threshold: 0.1 });

  // Detectar se é mobile
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Resetar índice quando mudar mobile/desktop
  useEffect(() => {
    setCurrentIndex(0);
  }, [isMobile]);

  // Auto-rotação a cada 5 segundos
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => {
        const itemsToShow = isMobile ? 1 : 3;
        const totalPagesAdjusted = Math.ceil(treatments.length / itemsToShow);
        return (prev + 1) % totalPagesAdjusted;
      });
    }, 5000); // 5 segundos

    return () => clearInterval(interval);
  }, [isMobile]);

  const treatments = [
    {
      icon: Zap,
      title: "Invisalign",
      description: "Ortodontia invisível com alinhadores transparentes removíveis de última geração, discretos e eficazes.",
      benefits: ["Totalmente invisível", "Removível", "Conforto superior"],
      duration: "6-18 meses",
      badge: "Premium"
    },
    {
      icon: Activity,
      title: "Implantes dentários",
      description: "Recupere dentes perdidos com implantes de titânio duráveis e com aparência natural.",
      benefits: ["Solução permanente", "Aparência natural", "Alta durabilidade"],
      duration: "3-6 meses",
      badge: "Recomendado"
    },
    {
      icon: Heart,
      title: "Tratamento da gengiva",
      description: "Cuide da saúde das gengivas e previna doenças periodontais com tratamento especializado.",
      benefits: ["Previne perdas dentárias", "Elimina sangramento", "Gengivas saudáveis"],
      duration: "Variável",
      badge: "Essencial"
    },
    {
      icon: Smile,
      title: "Aparelhos ortodônticos",
      description: "Corrija o alinhamento dos dentes com aparelhos fixos ou móveis personalizados para um sorriso perfeito.",
      benefits: ["Correção de mordida", "Alinhamento dental", "Melhora da estética facial"],
      duration: "12-24 meses",
      badge: "Popular"
    },
    {
      icon: Stethoscope,
      title: "Tratamento de canal",
      description: "Salve dentes comprometidos com tratamento endodôntico moderno e indolor.",
      benefits: ["Sem dor", "Preserva o dente", "Técnica moderna"],
      duration: "1-3 sessões",
      badge: "Urgente"
    },
    {
      icon: Clipboard,
      title: "Clínica Geral",
      description: "Atendimento odontológico completo para todas as necessidades da sua família.",
      benefits: ["Atendimento familiar", "Prevenção completa", "Tratamentos diversos"],
      duration: "Conforme necessidade",
      badge: "Completo"
    },
    {
      icon: Gem,
      title: "Lentes de contato Dentais",
      description: "Transforme seu sorriso com lâminas ultrafinas de porcelana de alta qualidade.",
      benefits: ["Sorriso perfeito", "Sem desgaste dental", "Resultado imediato"],
      duration: "2-3 consultas",
      badge: "Premium"
    },
    {
      icon: Star,
      title: "Planejamento do Sorriso",
      description: "Design digital personalizado do seu novo sorriso antes de iniciar o tratamento.",
      benefits: ["Visualização prévia", "Planejamento digital", "Resultado garantido"],
      duration: "1 consulta",
      badge: "Tecnologia"
    },
    {
      icon: Shield,
      title: "Prevenção",
      description: "Limpezas e check-ups regulares para manter sua saúde bucal sempre em dia.",
      benefits: ["Previne doenças", "Limpeza profunda", "Orientação profissional"],
      duration: "6 em 6 meses",
      badge: "Essencial"
    },
    {
      icon: Moon,
      title: "Tratamento para Bruxismo",
      description: "Proteja seus dentes do ranger noturno com placas personalizadas e confortáveis.",
      benefits: ["Proteção total", "Alívio de dores", "Placa personalizada"],
      duration: "Uso contínuo",
      badge: "Proteção"
    },
    {
      icon: Volume2,
      title: "Placa de Ronco",
      description: "Solução eficaz para reduzir o ronco e melhorar a qualidade do seu sono.",
      benefits: ["Reduz ronco", "Melhora o sono", "Conforto garantido"],
      duration: "Uso contínuo",
      badge: "Qualidade de vida"
    },
    {
      icon: Sparkles,
      title: "Clareamento Dental",
      description: "Dentes mais brancos e brilhantes com clareamento a laser ou caseiro supervisionado.",
      benefits: ["Resultado rápido", "Tons mais claros", "Seguro e eficaz"],
      duration: "1-4 sessões",
      badge: "Popular"
    },
    {
      icon: Crown,
      title: "Prótese Dentárias",
      description: "Próteses fixas e removíveis sob medida para restaurar função e estética do sorriso.",
      benefits: ["Restaura função", "Estética natural", "Sob medida"],
      duration: "4-6 semanas",
      badge: "Funcional"
    },
    {
      icon: Crown,
      title: "Coroas de Porcelana",
      description: "Restaurações estéticas e resistentes em porcelana de alta qualidade e durabilidade.",
      benefits: ["Alta resistência", "Estética perfeita", "Longa durabilidade"],
      duration: "2-3 consultas",
      badge: "Premium"
    }
  ];

  const itemsPerPage = 3;
  const totalPages = Math.ceil(treatments.length / itemsPerPage);

  const itemsToShow = isMobile ? 1 : 3;
  const totalPagesAdjusted = Math.ceil(treatments.length / itemsToShow);

  const nextSlide = () => {
    setCurrentIndex((prev) => {
      const next = (prev + 1) % totalPagesAdjusted;
      return next;
    });
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => {
      const previous = (prev - 1 + totalPagesAdjusted) % totalPagesAdjusted;
      return previous;
    });
  };

  const getVisibleTreatments = () => {
    const start = currentIndex * itemsToShow;
    return treatments.slice(start, start + itemsToShow);
  };

  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '5511999999999';

  const handleWhatsAppClick = (treatment: string) => {
    const message = encodeURIComponent(`Olá! Gostaria de saber mais sobre ${treatment}.`);
    window.open(`https://wa.me/${whatsappNumber}?text=${message}`, "_blank");
  };

  return (
    <section 
      id="tratamentos" 
      ref={sectionRef as React.RefObject<HTMLElement>}
      className="w-full py-12 sm:py-16 md:py-20 lg:py-24 px-4 sm:px-6 bg-gray-50 overflow-hidden"
    >
      <div className="container mx-auto max-w-7xl w-full">
        {/* Header */}
        <div className={`text-center mb-12 sm:mb-16 md:mb-20 w-full scroll-hidden ${isVisible ? 'scroll-visible' : ''}`}>
          <Badge variant="secondary" className="mb-3 sm:mb-4 text-xs sm:text-sm md:text-base px-3 sm:px-4 py-0.5 sm:py-1">
            Tratamentos Especializados
          </Badge>
          <h2 className="text-[clamp(2rem,7vw,3.75rem)] font-bold text-primary mb-4 sm:mb-6 px-2">
            Nossos Tratamentos
          </h2>
          <p className="text-[clamp(0.875rem,3.5vw,1.25rem)] text-muted-foreground max-w-3xl mx-auto leading-relaxed px-4">
            Oferecemos as mais modernas tecnologias e técnicas odontológicas para proporcionar 
            o melhor cuidado para seu sorriso. Cada tratamento é personalizado para suas necessidades.
          </p>
        </div>
        
        {/* Carrossel Container */}
        <div className="relative w-full">
          {/* Cards Grid */}
          <div 
            ref={cardsRef as React.RefObject<HTMLDivElement>}
            className={`w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8 mb-8 sm:mb-10 md:mb-12 stagger-children transition-all duration-700 ease-out ${
              cardsVisible ? 'scroll-visible' : 'scroll-hidden'
            }`}
          >
            {getVisibleTreatments().map((treatment, index) => (
              <Card 
                key={`treatment-${currentIndex}-${index}`}
                className="group hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 flex flex-col h-full border-2 hover:border-accent bg-gradient-to-br from-white to-gray-50 w-full"
              >
                <CardHeader className="pb-3 sm:pb-4 p-4 sm:p-5 md:p-6">
                  <div className="flex items-start justify-between mb-3 sm:mb-4 gap-2">
                    <div className="inline-flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-xl sm:rounded-2xl bg-gradient-to-br from-accent/20 to-accent/5 group-hover:from-accent group-hover:to-accent/80 transition-all duration-300 shadow-md flex-shrink-0">
                      <treatment.icon className="h-7 w-7 sm:h-8 sm:w-8 md:h-10 md:w-10 text-accent group-hover:text-white transition-colors duration-300" />
                    </div>
                    <Badge variant="outline" className="text-[0.65rem] sm:text-xs font-semibold whitespace-nowrap">
                      {treatment.badge}
                    </Badge>
                  </div>
                  <CardTitle className="text-lg sm:text-xl md:text-2xl text-foreground font-bold leading-tight min-h-[48px] sm:min-h-[56px] md:min-h-[64px]">
                    {treatment.title}
                  </CardTitle>
                </CardHeader>
                
                <CardContent className="flex-1 space-y-4 sm:space-y-5 md:space-y-6 pb-4 sm:pb-5 md:pb-6 px-4 sm:px-5 md:px-6">
                  <p className="text-muted-foreground leading-relaxed text-sm sm:text-base">
                    {treatment.description}
                  </p>
                  
                  {/* Benefícios */}
                  <div className="space-y-2 sm:space-y-3">
                    <h4 className="text-xs sm:text-sm font-semibold text-foreground flex items-center gap-1.5 sm:gap-2">
                      <Award className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-accent flex-shrink-0" />
                      <span>Principais Benefícios</span>
                    </h4>
                    <ul className="space-y-1.5 sm:space-y-2">
                      {treatment.benefits.map((benefit, idx) => (
                        <li key={idx} className="flex items-start gap-1.5 sm:gap-2 text-xs sm:text-sm text-muted-foreground">
                          <Check className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="leading-tight">{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Duração */}
                  <div className="flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm text-muted-foreground bg-accent/5 rounded-lg px-3 sm:px-4 py-2 sm:py-3">
                    <Clock className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-accent flex-shrink-0" />
                    <span className="font-medium whitespace-nowrap">Duração:</span>
                    <span className="truncate">{treatment.duration}</span>
                  </div>
                </CardContent>
                
                <CardFooter className="pt-0 p-4 sm:p-5 md:p-6">
                  <Button 
                    variant="accent" 
                    className="w-full h-10 sm:h-11 md:h-12 text-sm sm:text-base font-semibold shadow-md hover:shadow-lg transition-all"
                    onClick={() => handleWhatsAppClick(treatment.title)}
                  >
                    <span className="truncate">Agendar Avaliação</span>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>

          {/* Controles de Navegação */}
          <div className="flex items-center justify-between md:justify-center gap-3 sm:gap-4 md:gap-8 py-4 sm:py-5 md:py-6 w-full px-2 sm:px-4 md:px-0">
            <Button
              variant="outline"
              size="icon"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                prevSlide();
              }}
              className="rounded-full hover:bg-accent hover:text-white hover:border-accent transition-all h-9 w-9 sm:h-10 sm:w-10 md:h-14 md:w-14 shadow-md flex-shrink-0 relative z-10 cursor-pointer"
              aria-label="Página anterior"
              type="button"
            >
              <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5 md:h-7 md:w-7 pointer-events-none" />
            </Button>

            {/* Indicadores de Página - mostrar apenas alguns no mobile */}
            <div className="flex gap-1.5 sm:gap-2 md:gap-3 flex-1 md:flex-initial justify-center items-center overflow-hidden max-w-[200px] sm:max-w-xs">
              {isMobile ? (
                // No mobile: mostrar apenas 5 indicadores com navegação inteligente
                <>
                  {currentIndex > 1 && (
                    <div className="text-xs text-muted-foreground">...</div>
                  )}
                  {Array.from({ length: Math.min(5, totalPagesAdjusted) }).map((_, idx) => {
                    let pageIndex;
                    if (totalPagesAdjusted <= 5) {
                      pageIndex = idx;
                    } else if (currentIndex <= 2) {
                      pageIndex = idx;
                    } else if (currentIndex >= totalPagesAdjusted - 3) {
                      pageIndex = totalPagesAdjusted - 5 + idx;
                    } else {
                      pageIndex = currentIndex - 2 + idx;
                    }
                    
                    return (
                      <button
                        key={pageIndex}
                        onClick={() => setCurrentIndex(pageIndex)}
                        className={`h-2 rounded-full transition-all duration-300 flex-shrink-0 ${
                          pageIndex === currentIndex 
                            ? "bg-accent w-6 shadow-md" 
                            : "bg-gray-300 hover:bg-accent/50 w-2"
                        }`}
                        aria-label={`Ir para página ${pageIndex + 1}`}
                      />
                    );
                  })}
                  {currentIndex < totalPagesAdjusted - 3 && totalPagesAdjusted > 5 && (
                    <div className="text-xs text-muted-foreground">...</div>
                  )}
                </>
              ) : (
                // No desktop: mostrar todos
                Array.from({ length: totalPagesAdjusted }).map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`h-2 sm:h-2.5 md:h-3 rounded-full transition-all duration-300 flex-shrink-0 ${
                      index === currentIndex 
                        ? "bg-accent w-8 sm:w-10 md:w-12 shadow-md" 
                        : "bg-gray-300 hover:bg-accent/50 w-2 sm:w-2.5 md:w-3"
                    }`}
                    aria-label={`Ir para página ${index + 1}`}
                  />
                ))
              )}
            </div>

            <Button
              variant="outline"
              size="icon"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                nextSlide();
              }}
              className="rounded-full hover:bg-accent hover:text-white hover:border-accent transition-all h-9 w-9 sm:h-10 sm:w-10 md:h-14 md:w-14 shadow-md flex-shrink-0 relative z-10 cursor-pointer"
              aria-label="Próxima página"
              type="button"
            >
              <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5 md:h-7 md:w-7 pointer-events-none" />
            </Button>
          </div>

          {/* Contador de Páginas */}
          <div className="text-center mt-2 w-full">
            <span className="text-xs sm:text-sm font-medium text-muted-foreground bg-gray-100 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full inline-block">
              Página {currentIndex + 1} de {totalPagesAdjusted}
            </span>
          </div>
        </div>

        {/* Call to Action Final */}
        <div className="mt-10 sm:mt-12 md:mt-16 text-center bg-gradient-to-r from-accent/10 via-accent/5 to-accent/10 rounded-xl sm:rounded-2xl p-6 sm:p-8 border-2 border-accent/20 w-full">
          <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-foreground mb-2 sm:mb-3 leading-tight px-2">
            Não encontrou o tratamento que procura?
          </h3>
          <p className="text-sm sm:text-base text-muted-foreground mb-4 sm:mb-5 md:mb-6 max-w-2xl mx-auto px-2 leading-relaxed">
            Nossa equipe está pronta para avaliar seu caso e indicar o melhor tratamento para você.
          </p>
          <Button 
            variant="accent" 
            size="lg"
            className="h-11 sm:h-12 md:h-14 px-6 sm:px-8 text-sm sm:text-base font-semibold shadow-lg w-full sm:w-auto max-w-sm"
            onClick={() => handleWhatsAppClick("Consulta Personalizada")}
          >
            <span className="truncate">Fale com um Especialista</span>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Treatments;
