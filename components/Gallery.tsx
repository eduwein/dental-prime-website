"use client";

import Image from "next/image";

const Gallery = () => {
  return (
    <section id="sobre" className="relative h-[60vh] md:h-[70vh] overflow-hidden">
      {/* Parallax Image - fixed background with parallax effect */}
      <div className="fixed inset-0 w-full h-full -z-10">
        <Image
          src="/assets/Vivian - Clínica-25.jpg"
          alt="Consultório Dental Prime"
          fill
          className="object-cover"
          priority
        />
      </div>
      
      {/* Overlay for better text contrast */}
      <div className="absolute inset-0 bg-black/30" />
      
      {/* Content overlay */}
      <div className="relative z-10 h-full flex items-center justify-center">
        <div className="text-center text-white">
          <h2 className="text-4xl md:text-6xl font-bold drop-shadow-2xl">
            Nosso Consultório
          </h2>
        </div>
      </div>
    </section>
  );
};

export default Gallery;
