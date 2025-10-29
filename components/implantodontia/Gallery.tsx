'use client';

import { useScrollAnimation } from '@/hooks/use-scroll-animation';
import { ZoomIn } from 'lucide-react';
import { useState } from 'react';

interface GalleryImage {
  src: string;
  title: string;
  description: string;
}

const images: GalleryImage[] = [
  {
    src: '/dentadura 1.jpg',
    title: 'Prótese Protocolo sobre Implantes',
    description: 'Solução completa para reabilitação oral'
  },
  {
    src: '/dentadura 2.jpg',
    title: 'Coroa de Porcelana sobre Implante',
    description: 'Resultado estético e funcional'
  }
];

export default function Gallery() {
  const { ref: headerRef, isVisible: headerVisible } = useScrollAnimation();
  const { ref: galleryRef, isVisible: galleryVisible } = useScrollAnimation();
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);

  return (
    <section className="py-12 md:py-16 lg:py-24 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6">
        {/* Header */}
        <div 
          ref={headerRef as React.RefObject<HTMLDivElement>}
          className={`text-center mb-8 md:mb-12 lg:mb-16 ${
            headerVisible ? 'scroll-visible' : 'scroll-hidden'
          }`}
        >
          <h2 className="text-3xl md:text-4xl font-light text-gray-800">
            Conheça mais sobre nosso trabalho
          </h2>
        </div>

        {/* Gallery Grid */}
        <div 
          ref={galleryRef as React.RefObject<HTMLDivElement>}
          className={`grid md:grid-cols-2 gap-6 md:gap-8 lg:gap-12 max-w-5xl mx-auto ${
            galleryVisible ? 'stagger-children' : ''
          }`}
        >
          {images.map((image, index) => (
            <button
              key={index}
              onClick={() => setSelectedImage(image)}
              className={`group relative rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 aspect-[4/3] ${
                galleryVisible ? 'scroll-visible' : 'scroll-hidden'
              }`}
            >
              <img
                src={image.src}
                alt={image.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <h3 className="text-xl md:text-2xl font-medium mb-2">{image.title}</h3>
                  <p className="text-sm md:text-base text-gray-200">{image.description}</p>
                  <div className="mt-4 flex items-center gap-2 text-sm">
                    <ZoomIn size={18} />
                    <span>Clique para ampliar</span>
                  </div>
                </div>
              </div>

              {/* Icon on hover */}
              <div className="absolute top-4 right-4 w-10 h-10 bg-white/90 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <ZoomIn className="text-gray-800" size={20} />
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div 
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-4 right-4 text-white hover:text-gray-300 transition-colors"
            aria-label="Fechar"
          >
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          
          <div className="max-w-6xl w-full">
            <img
              src={selectedImage.src}
              alt={selectedImage.title}
              className="w-full h-auto rounded-lg shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
            <div className="mt-4 text-center text-white">
              <h3 className="text-2xl font-medium mb-2">{selectedImage.title}</h3>
              <p className="text-gray-300">{selectedImage.description}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
