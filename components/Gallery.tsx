"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Camera, X, ChevronLeft, ChevronRight } from "lucide-react";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";

const Gallery = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const { ref: sectionRef, isVisible } = useScrollAnimation({ threshold: 0.1 });
  const { ref: gridRef, isVisible: gridVisible } = useScrollAnimation({ threshold: 0.1 });

  const images = [
    {
      src: "/assets/Vivian - Clínica-25.jpg",
      alt: "Consultório Dental Prime - Recepção"
    },
    {
      src: "/assets/Vivian - Clínica-11.jpg",
      alt: "Consultório Dental Prime - Estrutura"
    },
    {
      src: "/assets/Vivian - consultórios-1.jpg",
      alt: "Consultório Dental Prime - Sala de Atendimento"
    },
    {
      src: "/assets/Vivian - consultórios-30.jpg",
      alt: "Consultório Dental Prime - Equipamentos"
    }
  ];

  const openModal = (index: number) => {
    setCurrentImageIndex(index);
    setIsModalOpen(true);
  };
  
  const closeModal = () => setIsModalOpen(false);

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isModalOpen) return;
      if (e.key === "Escape") closeModal();
      if (e.key === "ArrowRight") nextImage();
      if (e.key === "ArrowLeft") prevImage();
    };

    if (isModalOpen) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "unset";
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isModalOpen]);

  return (
    <>
      <section id="sobre" className="relative h-[60vh] md:h-[70vh] overflow-hidden w-full">
        {/* Fixed Background Image with Parallax Effect */}
        <div className="fixed inset-0 w-full h-full -z-10">
          <Image
            src="/assets/Vivian - Clínica-25.jpg"
            alt="Consultório Dental Prime"
            fill
            sizes="100vw"
            className="object-cover object-center"
            priority
          />
        </div>
        
        {/* Overlay for better text contrast */}
        <div className="absolute inset-0 bg-black/40 w-full h-full" />
        
        {/* Content overlay */}
        <div className="relative z-10 h-full flex flex-col items-center justify-center gap-6 px-4 w-full max-w-full">
          <div 
            ref={sectionRef as React.RefObject<HTMLDivElement>}
            className={`text-center text-white max-w-3xl w-full transition-all duration-700 ease-out ${
              isVisible ? 'scroll-visible' : 'scroll-hidden'
            }`}
          >
            <h2 className="text-3xl sm:text-4xl md:text-6xl font-bold drop-shadow-2xl mb-4">
              Nosso Consultório
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-white/90 drop-shadow-lg mb-6">
              Ambiente moderno e acolhedor pensado para você
            </p>
          </div>
          
          {/* Thumbnails Grid */}
          <div 
            ref={gridRef as React.RefObject<HTMLDivElement>}
            className={`grid grid-cols-2 gap-1.5 md:gap-4 w-40 md:w-full md:max-w-4xl md:grid-cols-4 stagger-children transition-all duration-700 ease-out ${
              gridVisible ? 'scroll-visible' : 'scroll-hidden'
            }`}
          >
            {images.map((image, index) => (
              <button
                key={index}
                onClick={() => openModal(index)}
                className="group relative aspect-square rounded-md md:rounded-xl overflow-hidden border-2 md:border-4 border-white/20 hover:border-white transition-all duration-300 hover:scale-105 shadow-xl hover:shadow-2xl"
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(max-width: 768px) 20vw, 25vw"
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <Camera className="h-4 w-4 md:h-8 md:w-8 text-white drop-shadow-lg" />
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Modal Gallery */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[9999] bg-black/95 backdrop-blur-sm animate-fade-in">
          {/* Close button */}
          <button
            onClick={closeModal}
            className="absolute top-4 right-4 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors duration-300 z-50"
            aria-label="Close gallery"
          >
            <X className="h-6 w-6 text-white" />
          </button>

          {/* Image counter */}
          <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-black/50 px-4 py-2 rounded-full z-50">
            <span className="text-white text-sm font-medium">
              {currentImageIndex + 1} / {images.length}
            </span>
          </div>

          {/* Main image */}
          <div className="h-full flex items-center justify-center p-4 md:p-8">
            <div className="relative w-full h-full max-w-6xl max-h-[80vh]">
              <Image
                src={images[currentImageIndex].src}
                alt={images[currentImageIndex].alt}
                fill
                className="object-contain"
                priority
              />
            </div>
          </div>

          {/* Navigation buttons */}
          <button
            onClick={prevImage}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 md:w-14 md:h-14 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-all duration-300"
            aria-label="Previous image"
          >
            <ChevronLeft className="h-6 w-6 md:h-8 md:w-8 text-white" />
          </button>

          <button
            onClick={nextImage}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 md:w-14 md:h-14 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-all duration-300"
            aria-label="Next image"
          >
            <ChevronRight className="h-6 w-6 md:h-8 md:w-8 text-white" />
          </button>

          {/* Thumbnails */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 p-4 bg-black/50 rounded-full">
            {images.map((image, index) => (
              <button
                key={index}
                onClick={() => setCurrentImageIndex(index)}
                className={`relative w-16 h-16 rounded-lg overflow-hidden border-2 transition-all duration-300 ${
                  index === currentImageIndex 
                    ? "border-white scale-110" 
                    : "border-transparent opacity-50 hover:opacity-100"
                }`}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover"
                />
              </button>
            ))}
          </div>
        </div>
      )}
    </>
  );
};

export default Gallery;
