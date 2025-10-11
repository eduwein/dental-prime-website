"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      name: "Ana Paula Costa",
      text: "Experiência incrível! A equipe é super atenciosa e o resultado ficou perfeito. Meu sorriso nunca esteve tão bonito!",
      rating: 5,
      date: "Há 2 semanas"
    },
    {
      name: "Carlos Eduardo",
      text: "Fiz implantes dentários e o processo foi muito mais tranquilo do que imaginava. Profissionais extremamente competentes!",
      rating: 5,
      date: "Há 1 mês"
    },
    {
      name: "Marina Oliveira",
      text: "O clareamento dental superou minhas expectativas. Atendimento cinco estrelas e ambiente super confortável!",
      rating: 5,
      date: "Há 3 semanas"
    },
    {
      name: "Roberto Silva",
      text: "Melhor clínica odontológica que já conheci. Tecnologia de ponta e resultados impecáveis!",
      rating: 5,
      date: "Há 1 semana"
    },
    {
      name: "Juliana Fernandes",
      text: "Equipe maravilhosa e muito profissional. Recomendo de olhos fechados!",
      rating: 5,
      date: "Há 4 dias"
    }
  ];

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const getVisibleTestimonials = () => {
    const prev = (currentIndex - 1 + testimonials.length) % testimonials.length;
    const next = (currentIndex + 1) % testimonials.length;
    return [prev, currentIndex, next];
  };

  const handleWhatsAppClick = () => {
    window.open("https://wa.me/5511999999999?text=Olá! Quero ser o próximo a sorrir com confiança! Gostaria de agendar uma consulta.", "_blank");
  };

  return (
    <section className="py-20 px-4 bg-background">
      <div className="container mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 mb-4">
            <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>
            <h2 className="text-3xl md:text-4xl font-bold text-primary">
              Avaliações do Google
            </h2>
          </div>
          <div className="flex items-center justify-center gap-2 mb-2">
            <span className="text-5xl font-bold text-foreground">4.9</span>
            <div className="flex flex-col items-start">
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <span className="text-sm text-muted-foreground">Baseado em 50+ avaliações</span>
            </div>
          </div>
        </div>
        
        {/* Carousel */}
        <div className="relative max-w-6xl mx-auto mb-12">
          <div className="flex items-center justify-center gap-4 md:gap-6">
            {/* Previous card (mobile hidden) */}
            <div className="hidden md:block flex-shrink-0 w-64 opacity-50 scale-90 transition-all duration-300">
              <Card className="bg-card border border-border">
                <CardContent className="p-5">
                  <div className="flex gap-0.5 mb-3">
                    {[...Array(testimonials[getVisibleTestimonials()[0]].rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground mb-3 line-clamp-3">
                    &quot;{testimonials[getVisibleTestimonials()[0]].text}&quot;
                  </p>
                  <div>
                    <p className="font-semibold text-foreground text-sm">
                      {testimonials[getVisibleTestimonials()[0]].name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {testimonials[getVisibleTestimonials()[0]].date}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Center card (featured) */}
            <div className="flex-shrink-0 w-80 md:w-96 transition-all duration-300">
              <Card className="bg-card border-2 border-secondary shadow-lg">
                <CardContent className="p-6 md:p-8">
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-base text-muted-foreground mb-4 italic">
                    &quot;{testimonials[currentIndex].text}&quot;
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-secondary/20 flex items-center justify-center">
                      <span className="text-secondary font-bold text-lg">
                        {testimonials[currentIndex].name.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <p className="font-bold text-foreground">
                        {testimonials[currentIndex].name}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {testimonials[currentIndex].date}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Next card (mobile hidden) */}
            <div className="hidden md:block flex-shrink-0 w-64 opacity-50 scale-90 transition-all duration-300">
              <Card className="bg-card border border-border">
                <CardContent className="p-5">
                  <div className="flex gap-0.5 mb-3">
                    {[...Array(testimonials[getVisibleTestimonials()[2]].rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground mb-3 line-clamp-3">
                    &quot;{testimonials[getVisibleTestimonials()[2]].text}&quot;
                  </p>
                  <div>
                    <p className="font-semibold text-foreground text-sm">
                      {testimonials[getVisibleTestimonials()[2]].name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {testimonials[getVisibleTestimonials()[2]].date}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Navigation buttons */}
          <button
            onClick={prevSlide}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 w-12 h-12 rounded-full bg-background border-2 border-border shadow-md flex items-center justify-center hover:bg-secondary/10 hover:border-secondary transition-all duration-300"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="h-6 w-6 text-foreground" />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 w-12 h-12 rounded-full bg-background border-2 border-border shadow-md flex items-center justify-center hover:bg-secondary/10 hover:border-secondary transition-all duration-300"
            aria-label="Next testimonial"
          >
            <ChevronRight className="h-6 w-6 text-foreground" />
          </button>

          {/* Dots indicator */}
          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  index === currentIndex 
                    ? "w-8 bg-secondary" 
                    : "w-2 bg-border hover:bg-secondary/50"
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>
        
        {/* CTA */}
        <div className="text-center">
          <p className="text-xl font-semibold text-foreground mb-4">
            Seja o próximo a deixar uma avaliação 5 estrelas!
          </p>
          <Button 
            variant="whatsapp" 
            size="lg"
            onClick={handleWhatsAppClick}
          >
            <WhatsAppIcon className="h-5 w-5" />
            Agendar Avaliação Gratuita
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
