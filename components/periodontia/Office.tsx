'use client';

import { MapPin, Clock } from 'lucide-react';
import WhatsAppCTA from './WhatsAppCTA';
import { useScrollAnimation } from '@/hooks/use-scroll-animation';

const officeImages = [
  {
    src: '/periodontia/Consultorio1.jpg',
    title: 'Recepção',
    description: 'Ambiente acolhedor e confortável',
  },
  {
    src: '/periodontia/Consultorio2.jpg',
    title: 'Consultório',
    description: 'Equipamentos modernos e esterilizados',
  },
];

export default function Office() {
  const clinicAddress = process.env.NEXT_PUBLIC_CLINIC_ADDRESS || 'Endereço não configurado';
  const businessDays = process.env.NEXT_PUBLIC_BUSINESS_DAYS || 'Segunda à Sexta';
  const morningStart = process.env.NEXT_PUBLIC_MORNING_START || '08:30';
  const morningEnd = process.env.NEXT_PUBLIC_MORNING_END || '11:30';
  const afternoonStart = process.env.NEXT_PUBLIC_AFTERNOON_START || '13:30';
  const afternoonEnd = process.env.NEXT_PUBLIC_AFTERNOON_END || '18:00';
  const saturdayHours = process.env.NEXT_PUBLIC_SATURDAY_HOURS || 'Fechado';
  const sundayHours = process.env.NEXT_PUBLIC_SUNDAY_HOURS || 'Fechado';
  const mapEmbedUrl = process.env.NEXT_PUBLIC_MAP_EMBED_URL || '';
  const { ref: headerRef, isVisible: headerVisible } = useScrollAnimation({ threshold: 0.1 });
  const { ref: imagesRef, isVisible: imagesVisible } = useScrollAnimation({ threshold: 0.1 });
  const { ref: infoRef, isVisible: infoVisible } = useScrollAnimation({ threshold: 0.1 });
  
  return (
    <section id="consultorio" className="py-12 md:py-20 lg:py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6">
        <div 
          ref={headerRef as React.RefObject<HTMLDivElement>}
          className={`text-center mb-8 md:mb-12 lg:mb-16 space-y-2 md:space-y-4 transition-all duration-700 ease-out ${
            headerVisible ? 'scroll-visible' : 'scroll-hidden'
          }`}
        >
          <h2 className="text-3xl md:text-4xl font-light text-gray-800">
            Nosso Consultório
          </h2>
          <p className="text-sm md:text-base text-gray-600 max-w-2xl mx-auto">
            Um espaço projetado para proporcionar conforto e segurança durante seu tratamento
          </p>
        </div>

        <div 
          ref={imagesRef as React.RefObject<HTMLDivElement>}
          className={`grid md:grid-cols-2 gap-4 md:gap-6 lg:gap-8 mb-8 md:mb-10 lg:mb-12 stagger-children transition-all duration-700 ease-out ${
            imagesVisible ? 'scroll-visible' : 'scroll-hidden'
          }`}
        >
          {officeImages.map((image, index) => (
            <div
              key={index}
              className="group relative rounded-xl md:rounded-2xl overflow-hidden shadow-xl aspect-[4/3]"
            >
              <img
                src={image.src}
                alt={image.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
          ))}
        </div>

        <div 
          ref={infoRef as React.RefObject<HTMLDivElement>}
          className={`bg-gradient-to-br from-peach-50 to-gray-50 rounded-xl md:rounded-2xl p-6 md:p-8 lg:p-12 shadow-xl transition-all duration-700 ease-out ${
            infoVisible ? 'scroll-visible scroll-scale' : 'scroll-hidden'
          }`}
        >
          <div className="grid md:grid-cols-2 gap-6 md:gap-8">
            <div className="space-y-4 md:space-y-6">
              <h3 className="text-2xl md:text-3xl font-light text-gray-800">
                Localização e Horários
              </h3>
              <p className="text-sm md:text-base text-gray-600 leading-relaxed">
                Nosso consultório está localizado em uma região de fácil acesso,
                com estacionamento disponível e próximo ao transporte público.
              </p>
              
              <div className="space-y-3 md:space-y-4">
                <div className="flex items-start gap-3 md:gap-4">
                  <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-peach-100 flex items-center justify-center flex-shrink-0">
                    <MapPin className="text-peach-400" size={20} />
                  </div>
                  <div>
                    <div className="text-sm md:text-base font-medium text-gray-800 mb-0.5 md:mb-1">Endereço</div>
                    <p className="text-xs md:text-sm text-gray-600">
                      {clinicAddress}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 md:gap-4">
                  <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-peach-100 flex items-center justify-center flex-shrink-0">
                    <Clock className="text-peach-400" size={20} />
                  </div>
                  <div>
                    <div className="text-sm md:text-base font-medium text-gray-800 mb-1.5 md:mb-2">Horário de Atendimento</div>
                    <div className="space-y-1 text-xs md:text-sm text-gray-600">
                      <div className="flex justify-between gap-4">
                        <span className="font-medium">{businessDays}:</span>
                      </div>
                      <div className="flex justify-between gap-4 pl-4">
                        <span>Manhã:</span>
                        <span>{morningStart} às {morningEnd}</span>
                      </div>
                      <div className="flex justify-between gap-4 pl-4">
                        <span>Tarde:</span>
                        <span>{afternoonStart} às {afternoonEnd}</span>
                      </div>
                      {saturdayHours !== 'Fechado' && (
                        <div className="flex justify-between gap-4 pt-1 border-t border-gray-200">
                          <span className="font-medium">Sábado:</span>
                          <span>{saturdayHours}</span>
                        </div>
                      )}
                      {saturdayHours === 'Fechado' && (
                        <div className="flex justify-between gap-4 pt-1 border-t border-gray-200">
                          <span className="font-medium">Sábado:</span>
                          <span className="text-gray-400">Fechado</span>
                        </div>
                      )}
                      <div className="flex justify-between gap-4">
                        <span className="font-medium">Domingo:</span>
                        <span className="text-gray-400">{sundayHours}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="pt-4 md:pt-6 border-t border-gray-200">
                <p className="text-gray-600 text-xs md:text-sm mb-3 md:mb-4">
                  Venha nos conhecer pessoalmente
                </p>
                <WhatsAppCTA size="medium" text="Agendar Visita" />
              </div>
            </div>

            <div className="relative h-full min-h-[300px] md:min-h-[400px] order-first md:order-last">
              <iframe
                src={mapEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="rounded-xl md:rounded-2xl shadow-lg"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
