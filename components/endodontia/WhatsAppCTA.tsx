'use client';

interface WhatsAppCTAProps {
  text?: string;
  size?: 'small' | 'medium' | 'large';
  className?: string;
}

export default function WhatsAppCTA({ 
  text = 'Agendar Urgência WhatsApp', 
  size = 'medium',
  className = '' 
}: WhatsAppCTAProps) {
  const handleWhatsAppClick = () => {
    const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '5511999999999';
    const clinicName = process.env.NEXT_PUBLIC_CLINIC_NAME || 'Dra Vanessa';
    const message = encodeURIComponent(`Olá! Preciso agendar uma consulta com ${clinicName}. Gostaria de informações sobre tratamento de canal e alívio de dor.`);
    window.open(`https://wa.me/${whatsappNumber}?text=${message}`, '_blank');
  };

  const sizeClasses = {
    small: 'px-4 py-2 text-sm gap-2',
    medium: 'px-6 py-3 text-base gap-2',
    large: 'px-8 py-4 text-base gap-3'
  };

  const iconSizes = {
    small: 'w-4 h-4',
    medium: 'w-5 h-5',
    large: 'w-6 h-6'
  };

  return (
    <button
      onClick={handleWhatsAppClick}
      className={`group relative bg-gradient-to-r from-green-500 to-green-600 text-white rounded-full hover:from-green-600 hover:to-green-700 transition-all duration-300 shadow-lg hover:shadow-green-500/25 transform hover:scale-[1.02] flex items-center justify-center overflow-hidden before:absolute before:inset-0 before:bg-gradient-to-r before:from-transparent before:via-white/20 before:to-transparent before:translate-x-[-100%] hover:before:translate-x-[100%] before:transition-transform before:duration-700 ${sizeClasses[size]} ${className}`}
    >
      {/* Glow effect */}
      <div className="absolute inset-0 bg-green-400/30 rounded-full blur-xl group-hover:bg-green-400/50 transition-all duration-300"></div>
      
      {/* WhatsApp Icon */}
      <svg
        className={`${iconSizes[size]} relative z-10 group-hover:rotate-12 transition-transform duration-300`}
        fill="currentColor"
        viewBox="0 0 24 24"
      >
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.893 3.488"/>
      </svg>
      
      <span className="relative z-10 font-medium group-hover:tracking-wide transition-all duration-300 whitespace-nowrap">
        {text}
      </span>
    </button>
  );
}
