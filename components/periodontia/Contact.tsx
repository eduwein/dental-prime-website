'use client';

import { Phone, MapPin, Clock, MessageCircle } from 'lucide-react';
import { useScrollAnimation } from '@/hooks/use-scroll-animation';

export default function Contact() {
  const { ref: headerRef, isVisible: headerVisible } = useScrollAnimation({ threshold: 0.1 });
  const { ref: ctaRef, isVisible: ctaVisible } = useScrollAnimation({ threshold: 0.1 });
  const { ref: cardsRef, isVisible: cardsVisible } = useScrollAnimation({ threshold: 0.1 });
  const { ref: infoRef, isVisible: infoVisible } = useScrollAnimation({ threshold: 0.1 });
  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '5511999999999';
  const phoneNumber = process.env.NEXT_PUBLIC_PHONE_NUMBER || '1133334444';
  const clinicName = process.env.NEXT_PUBLIC_CLINIC_NAME || 'Dra Vanessa';
  const clinicAddress = process.env.NEXT_PUBLIC_CLINIC_ADDRESS || 'Endereço não configurado';
  const businessHours = process.env.NEXT_PUBLIC_BUSINESS_HOURS || 'Horário não configurado';
  const businessDays = process.env.NEXT_PUBLIC_BUSINESS_DAYS || 'Segunda à Sexta';
  const morningStart = process.env.NEXT_PUBLIC_MORNING_START || '08:30';
  const morningEnd = process.env.NEXT_PUBLIC_MORNING_END || '11:30';
  const afternoonStart = process.env.NEXT_PUBLIC_AFTERNOON_START || '13:30';
  const afternoonEnd = process.env.NEXT_PUBLIC_AFTERNOON_END || '18:00';
  const saturdayHours = process.env.NEXT_PUBLIC_SATURDAY_HOURS || 'Fechado';
  const sundayHours = process.env.NEXT_PUBLIC_SUNDAY_HOURS || 'Fechado';

  const handleWhatsAppClick = () => {
    const message = encodeURIComponent('Olá! Gostaria de agendar uma consulta de Periodontia com a Dra Vanessa');
    window.open(`https://wa.me/${whatsappNumber}?text=${message}`, '_blank');
  };

  // Formatar números de telefone para exibição
  const formatWhatsApp = (number: string) => {
    // Remove o código do país (55)
    const localNumber = number.replace(/^55/, '');
    // Formato: (XX) XXXXX-XXXX
    return `(${localNumber.slice(0, 2)}) ${localNumber.slice(2, 7)}-${localNumber.slice(7)}`;
  };

  const formatPhone = (number: string) => {
    // Remove o código do país se houver
    const localNumber = number.replace(/^55/, '');
    // Formato: (XX) XXXX-XXXX
    return `(${localNumber.slice(0, 2)}) ${localNumber.slice(2, 6)}-${localNumber.slice(6)}`;
  };

  return (
    <section id="contato" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div 
          ref={headerRef as React.RefObject<HTMLDivElement>}
          className={`text-center mb-16 space-y-4 ${
            headerVisible ? 'scroll-visible' : 'scroll-hidden'
          }`}
        >
          <h2 className="text-4xl font-light text-gray-800">
            Agende sua Avaliação
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Entre em contato e dê o primeiro passo para um sorriso mais saudável
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Botão Principal WhatsApp */}
          <div 
            ref={ctaRef as React.RefObject<HTMLDivElement>}
            className={`mb-12 text-center ${
              ctaVisible ? 'scroll-visible scroll-scale' : 'scroll-hidden'
            }`}
          >
            <button
              onClick={handleWhatsAppClick}
              className="group inline-flex items-center gap-3 bg-gradient-to-r from-green-500 to-green-600 text-white px-10 py-5 rounded-full hover:from-green-600 hover:to-green-700 transition-all shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              <MessageCircle size={28} className="group-hover:rotate-12 transition-transform" />
              <div className="text-left">
                <div className="text-sm font-light">Agende pelo</div>
                <div className="text-xl font-medium">WhatsApp</div>
              </div>
            </button>
            <p className="mt-4 text-gray-500 text-sm">
              Resposta rápida e atendimento personalizado
            </p>
          </div>

          {/* Cards de Contato */}
          <div 
            ref={cardsRef as React.RefObject<HTMLDivElement>}
            className={`grid md:grid-cols-2 gap-8 mb-12 ${
              cardsVisible ? 'stagger-children' : ''
            }`}
          >
            {/* WhatsApp Card */}
            <div className={`bg-gradient-to-br from-green-50 to-white rounded-2xl p-8 shadow-lg border-2 border-green-100 ${cardsVisible ? 'scroll-visible' : 'scroll-hidden'}`}>
              <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mb-4">
                <MessageCircle className="text-green-600" size={32} />
              </div>
              <h3 className="text-2xl font-light text-gray-800 mb-2">WhatsApp</h3>
              <p className="text-gray-600 mb-4">
                Atendimento rápido e direto
              </p>
              <a
                href={`https://wa.me/${whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-green-600 hover:text-green-700 font-medium flex items-center gap-2"
              >
                {formatWhatsApp(whatsappNumber)}
                <span className="text-sm">→</span>
              </a>
            </div>

            {/* Telefone Card */}
            <div className={`bg-gradient-to-br from-peach-50 to-white rounded-2xl p-8 shadow-lg border-2 border-peach-100 ${cardsVisible ? 'scroll-visible' : 'scroll-hidden'}`}>
              <div className="w-16 h-16 rounded-full bg-peach-100 flex items-center justify-center mb-4">
                <Phone className="text-peach-400" size={32} />
              </div>
              <h3 className="text-2xl font-light text-gray-800 mb-2">Telefone Fixo</h3>
              <p className="text-gray-600 mb-4">
                Ligue para agendar sua consulta
              </p>
              <a
                href={`tel:+55${phoneNumber}`}
                className="text-peach-400 hover:text-peach-500 font-medium flex items-center gap-2"
              >
                {formatPhone(phoneNumber)}
                <span className="text-sm">→</span>
              </a>
            </div>
          </div>

          {/* Informações Adicionais */}
          <div 
            ref={infoRef as React.RefObject<HTMLDivElement>}
            className={`grid md:grid-cols-2 gap-8 ${
              infoVisible ? 'stagger-children' : ''
            }`}
          >
            {/* Horário */}
            <div className={`bg-gradient-to-br from-gray-50 to-peach-50 rounded-2xl p-8 shadow-lg ${infoVisible ? 'scroll-visible' : 'scroll-hidden'}`}>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-full bg-peach-100 flex items-center justify-center">
                  <Clock className="text-peach-400" size={24} />
                </div>
                <h4 className="text-xl font-medium text-gray-800">Horário de Atendimento</h4>
              </div>
              <div className="space-y-2 text-gray-600">
                <div className="flex justify-between">
                  <span>{businessDays}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">{morningStart} às {morningEnd}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-medium">{afternoonStart} às {afternoonEnd}</span>
                </div>
                {saturdayHours !== 'Fechado' && (
                  <div className="flex justify-between pt-2 border-t border-gray-200">
                    <span>Sábado</span>
                    <span className="font-medium">{saturdayHours}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Endereço */}
            <div className={`bg-gradient-to-br from-gray-50 to-peach-50 rounded-2xl p-8 shadow-lg ${infoVisible ? 'scroll-visible' : 'scroll-hidden'}`}>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-full bg-peach-100 flex items-center justify-center">
                  <MapPin className="text-peach-400" size={24} />
                </div>
                <h4 className="text-xl font-medium text-gray-800">Localização</h4>
              </div>
              <p className="text-gray-600">
                {clinicAddress}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
