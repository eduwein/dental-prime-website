'use client';

import { useState, useEffect } from 'react';

export default function FloatingContact() {
  const [showTooltip, setShowTooltip] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Verifica se é mobile (largura menor que 768px)
      const isMobile = window.innerWidth < 768;
      
      if (isMobile) {
        // Pega a segunda seção (sobre)
        const sobreSection = document.getElementById('sobre');
        if (sobreSection) {
          const sobreSectionTop = sobreSection.offsetTop;
          const scrollPosition = window.scrollY;
          
          // Mostra o botão quando passar da segunda seção
          setIsVisible(scrollPosition >= sobreSectionTop);
        }
      } else {
        // No desktop, sempre visível
        setIsVisible(true);
      }
    };

    // Chama na montagem do componente
    handleScroll();

    // Adiciona listener de scroll
    window.addEventListener('scroll', handleScroll);
    window.addEventListener('resize', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  const handleClick = () => {
    const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '5511999999999';
    const clinicName = process.env.NEXT_PUBLIC_CLINIC_NAME || 'Dra Vanessa';
    const message = encodeURIComponent(`🆘 URGÊNCIA - Olá! Estou com dor de dente e preciso de atendimento com ${clinicName}.`);
    window.open(`https://wa.me/${whatsappNumber}?text=${message}`, '_blank');
  };

  return (
    <div className={`fixed bottom-8 right-8 z-50 transition-all duration-300 ${
      isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
    }`}>
      {/* Efeito de pulse animado */}
      <div className="absolute inset-0 animate-ping-slow">
        <div className="w-16 h-16 bg-green-500 rounded-full opacity-75"></div>
      </div>
      
      {/* Botão principal */}
      <button
        onClick={handleClick}
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
        className="relative w-16 h-16 bg-gradient-to-br from-green-400 to-green-600 hover:from-green-500 hover:to-green-700 text-white rounded-full shadow-2xl hover:shadow-green-500/50 transition-all duration-300 hover:scale-110 flex items-center justify-center group overflow-hidden"
        aria-label="Fale no WhatsApp"
      >
        {/* Efeito de brilho ao passar o mouse */}
        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
        
        {/* Ícone do WhatsApp */}
        <svg
          className="w-9 h-9 relative z-10 group-hover:scale-110 transition-transform duration-300"
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.893 3.488"/>
        </svg>
        
        {/* Badge "Online" ou indicador de disponibilidade */}
        <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full border-2 border-white animate-bounce-slow shadow-lg"></div>
      </button>

      {/* Tooltip animado */}
      <div 
        className={`absolute right-full mr-4 top-1/2 -translate-y-1/2 transition-all duration-300 pointer-events-none ${
          showTooltip ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-2'
        }`}
      >
        <div className="relative">
          {/* Seta do tooltip */}
          <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-full">
            <div className="w-0 h-0 border-t-[10px] border-t-transparent border-b-[10px] border-b-transparent border-l-[10px] border-l-green-600"></div>
          </div>
          
          {/* Conteúdo do tooltip */}
          <div className="bg-gradient-to-r from-green-600 to-green-700 text-white px-5 py-3 rounded-xl shadow-2xl whitespace-nowrap">
            <div className="font-bold text-base">🆘 Urgência? Fale Agora!</div>
          </div>
        </div>
      </div>
    </div>
  );
}
