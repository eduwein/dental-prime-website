"use client";

import { MapPin } from "lucide-react";

const Gallery = () => {
  const scrollToLocation = () => {
    document.getElementById("localizacao")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="sobre" className="py-20 px-4 bg-background">
      <div className="container mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            Nosso Consultório
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Ambiente moderno, confortável e acolhedor pensado para você
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="group relative overflow-hidden rounded-2xl shadow-soft hover:shadow-strong transition-all duration-300 animate-scale-in">
                        <img
              src="/assets/clinic-1.jpg"
              alt="Consultório Dental Prime - Sala de atendimento"
              className="w-full h-full object-cover rounded-2xl transition-transform duration-300 hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
              <p className="text-background font-semibold text-lg p-6">
                Sala de Espera Confortável
              </p>
            </div>
          </div>
          
          <div className="group relative overflow-hidden rounded-2xl shadow-soft hover:shadow-strong transition-all duration-300 animate-scale-in" style={{ animationDelay: "0.1s" }}>
                        <img
              src="/assets/clinic-2.jpg"
              alt="Consultório Dental Prime - Recepção"
              className="w-full h-full object-cover rounded-2xl transition-transform duration-300 hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
              <p className="text-background font-semibold text-lg p-6">
                Equipamentos de Última Geração
              </p>
            </div>
          </div>
        </div>
        
        <div className="text-center animate-fade-in">
          <button 
            onClick={scrollToLocation}
            className="inline-flex items-center gap-2 text-secondary hover:text-accent transition-colors duration-300 text-lg font-semibold"
          >
            <MapPin className="h-5 w-5" />
            Veja nossa localização
          </button>
        </div>
      </div>
    </section>
  );
};

export default Gallery;
