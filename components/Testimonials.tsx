"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/whatsapp-icon";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const { ref: sectionRef, isVisible } = useScrollAnimation({ threshold: 0.1 });
  const { ref: carouselRef, isVisible: carouselVisible } = useScrollAnimation({ threshold: 0.1 });

  const testimonials = [
    {
      name: "Lauri Corrêa",
      text: "Excelentes profissionais, tanto o Dr. Eduardo quanto a Dr. Vanessa. Muito obrigado pelo carinho e dedicação por me devolverem a vontade de sorrir. Há muito obrigado para a Bianca também. Todos profissionais excelentes.",
      rating: 5,
      date: "Avaliação verificada"
    },
    {
      name: "Luiz Fernando Alves",
      text: "Tem muito bom atendimento e presta um ótimo serviço. Recomendo a todos.",
      rating: 5,
      date: "Avaliação verificada"
    },
    {
      name: "Luciana Dumcke",
      text: "Profissionalismo e carinho com o paciente. Grata por tudo que tem feito por mim e por minha família!",
      rating: 5,
      date: "Avaliação verificada"
    },
    {
      name: "Maria Ines Wolf",
      text: "Foi maravilhoso o resultado. Dr Eduardo, um amor de pessoa, foi responsável por me trazer de volta a vontade de sorrir sem medo e vergonha.",
      rating: 5,
      date: "Avaliação verificada"
    },
    {
      name: "Anderson Lacerda (Dj Lacerda)",
      text: "Ambiente top, climatizado, atendimento excelente e profissionais experientes.",
      rating: 5,
      date: "Avaliação verificada"
    },
    {
      name: "Denise Weingaertner",
      text: "Excelentes profissionais. Qualificados e atenciosos. Super recomendo.",
      rating: 5,
      date: "Avaliação verificada"
    },
    {
      name: "Eric Kessler",
      text: "Atendimento EXCEPCIONAL, muito conhecimento e profissionalismo. Fiz extensos tratamentos dentários e me deixaram ainda mais lindo. Parabéns.",
      rating: 5,
      date: "Avaliação verificada"
    },
    {
      name: "Studio Joias by Sil Mazzurana",
      text: "Amo muito ir no consultório, mãos de fadas que a Dra Vanessa tem, me deixa tranquila e cuida de todos da minha família.",
      rating: 5,
      date: "Avaliação verificada"
    },
    {
      name: "Neli Silva",
      text: "Muito obrigado pelo bom atendimento, muito eficiente e muito humano, adorei já indiquei para amigos e familiares. 🤩🤩🤩",
      rating: 5,
      date: "Avaliação verificada"
    },
    {
      name: "Rochele da Silva Santaiana",
      text: "Poderia dizer que é 10 estrelas. Tratamento sério, responsável e muito humano, confio e recomendo.",
      rating: 5,
      date: "Avaliação verificada"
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
        {/* Header */}
        <div className={`text-center mb-8 sm:mb-10 md:mb-12 w-full scroll-hidden ${isVisible ? 'scroll-visible' : ''}`}>
          <div className="inline-flex items-center gap-2 mb-3 sm:mb-4 flex-wrap justify-center">
            <svg className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 flex-shrink-0" viewBox="0 0 24 24" fill="none">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-primary">
              Avaliações do Google
            </h2>
          </div>
          <div className="flex items-center justify-center gap-2 sm:gap-3 mb-2 flex-wrap">
            <span className="text-4xl sm:text-5xl font-bold text-foreground">5.0</span>
            <div className="flex flex-col items-start">
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 sm:h-5 sm:w-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <span className="text-xs sm:text-sm text-muted-foreground whitespace-nowrap">Baseado em 35+ avaliações</span>
            </div>
          </div>
        </div>
        
        {/* Carousel */}
        <div 
          ref={carouselRef as React.RefObject<HTMLDivElement>}
          className={`relative max-w-6xl mx-auto mb-8 sm:mb-10 md:mb-12 w-full px-2 sm:px-0 transition-all duration-700 ease-out ${
            carouselVisible ? 'scroll-visible' : 'scroll-hidden'
          }`}
        >
          <div className="flex items-center justify-center gap-3 sm:gap-4 md:gap-6 w-full">
            {/* Previous card (mobile hidden) */}
            <div className="hidden md:block flex-shrink-0 w-56 lg:w-64 opacity-50 scale-90 transition-all duration-300">
              <Card className="bg-card border border-border">
                <CardContent className="p-4 lg:p-5">
                  <div className="flex gap-0.5 mb-2 lg:mb-3">
                    {[...Array(testimonials[getVisibleTestimonials()[0]].rating)].map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 lg:h-4 lg:w-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-xs lg:text-sm text-muted-foreground mb-2 lg:mb-3 line-clamp-3">
                    &quot;{testimonials[getVisibleTestimonials()[0]].text}&quot;
                  </p>
                  <div>
                    <p className="font-semibold text-foreground text-xs lg:text-sm">
                      {testimonials[getVisibleTestimonials()[0]].name}
                    </p>
                    <p className="text-[0.65rem] lg:text-xs text-muted-foreground">
                      {testimonials[getVisibleTestimonials()[0]].date}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Center card (featured) */}
            <div className="flex-shrink-0 w-full max-w-sm sm:max-w-md md:w-80 lg:w-96 transition-all duration-300">
              <Card className="bg-card border-2 border-secondary shadow-lg">
                <CardContent className="p-5 sm:p-6 md:p-7 lg:p-8">
                  <div className="flex gap-0.5 sm:gap-1 mb-3 sm:mb-4">
                    {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 sm:h-5 sm:w-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-sm sm:text-base text-muted-foreground mb-3 sm:mb-4 italic leading-relaxed">
                    &quot;{testimonials[currentIndex].text}&quot;
                  </p>
                  <div className="flex items-center gap-2 sm:gap-3">
                    <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-secondary/20 flex items-center justify-center flex-shrink-0">
                      <span className="text-secondary font-bold text-base sm:text-lg">
                        {testimonials[currentIndex].name.charAt(0)}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-bold text-foreground text-sm sm:text-base truncate">
                        {testimonials[currentIndex].name}
                      </p>
                      <p className="text-xs sm:text-sm text-muted-foreground">
                        {testimonials[currentIndex].date}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Next card (mobile hidden) */}
            <div className="hidden md:block flex-shrink-0 w-56 lg:w-64 opacity-50 scale-90 transition-all duration-300">
              <Card className="bg-card border border-border">
                <CardContent className="p-4 lg:p-5">
                  <div className="flex gap-0.5 mb-2 lg:mb-3">
                    {[...Array(testimonials[getVisibleTestimonials()[2]].rating)].map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 lg:h-4 lg:w-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-xs lg:text-sm text-muted-foreground mb-2 lg:mb-3 line-clamp-3">
                    &quot;{testimonials[getVisibleTestimonials()[2]].text}&quot;
                  </p>
                  <div>
                    <p className="font-semibold text-foreground text-xs lg:text-sm">
                      {testimonials[getVisibleTestimonials()[2]].name}
                    </p>
                    <p className="text-[0.65rem] lg:text-xs text-muted-foreground">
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
            className="absolute left-0 sm:left-2 md:-left-4 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-full bg-background border-2 border-border shadow-md flex items-center justify-center hover:bg-secondary/10 hover:border-secondary transition-all duration-300 z-10 flex-shrink-0"
            aria-label="Previous testimonial"
            type="button"
          >
            <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6 text-foreground" />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-0 sm:right-2 md:-right-4 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-full bg-background border-2 border-border shadow-md flex items-center justify-center hover:bg-secondary/10 hover:border-secondary transition-all duration-300 z-10 flex-shrink-0"
            aria-label="Next testimonial"
            type="button"
          >
            <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5 md:h-6 md:w-6 text-foreground" />
          </button>

          {/* Dots indicator */}
          <div className="flex justify-center gap-1.5 sm:gap-2 mt-6 sm:mt-7 md:mt-8 w-full">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`h-1.5 sm:h-2 rounded-full transition-all duration-300 ${
                  index === currentIndex 
                    ? "w-6 sm:w-8 bg-secondary" 
                    : "w-1.5 sm:w-2 bg-border hover:bg-secondary/50"
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
                type="button"
              />
            ))}
          </div>
        </div>
        
        {/* CTA */}
        <div className="text-center w-full px-2">
          <p className="text-base sm:text-lg md:text-xl font-semibold text-foreground mb-3 sm:mb-4 leading-relaxed">
            Seja o próximo a deixar uma avaliação 5 estrelas!
          </p>
          <Button 
            variant="whatsapp" 
            size="lg"
            onClick={handleWhatsAppClick}
            className="w-full sm:w-auto sm:min-w-[240px] h-12 md:h-14 text-sm sm:text-base"
          >
            <WhatsAppIcon className="h-4 w-4 sm:h-5 sm:w-5 flex-shrink-0" />
            <span className="truncate">Agendar Avaliação</span>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
