'use client';

import { Instagram, Facebook } from 'lucide-react';

export default function Footer() {
  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '5511999999999';
  const phoneNumber = process.env.NEXT_PUBLIC_PHONE_NUMBER || '1133334444';
  const clinicName = process.env.NEXT_PUBLIC_CLINIC_NAME || 'Dra Vanessa';
  const clinicEmail = process.env.NEXT_PUBLIC_CLINIC_EMAIL || 'contato@dravanessa.com.br';
  const clinicAddress = process.env.NEXT_PUBLIC_CLINIC_ADDRESS || 'Endereço não configurado';
  const instagramUrl = process.env.NEXT_PUBLIC_DOCTOR_VANESSA_INSTAGRAM_URL || '';
  const facebookUrl = process.env.NEXT_PUBLIC_FACEBOOK_URL || '';

  // Formatar números de telefone para exibição
  const formatWhatsApp = (number: string) => {
    const localNumber = number.replace(/^55/, '');
    return `(${localNumber.slice(0, 2)}) ${localNumber.slice(2, 7)}-${localNumber.slice(7)}`;
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-gray-800 text-white py-12">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-2xl font-light mb-4">{clinicName}</h3>
            <p className="text-gray-400 mb-6">
              Especialista em Endodontia comprometida com tratamentos de canal sem dor e preservação dos seus dentes naturais.
            </p>
            <img 
              src="/endodontia/dentalprime-branco.png" 
              alt="Dental Prime" 
              className="h-16 w-auto rounded-lg mb-6"
            />
            
            {/* Redes Sociais */}
            <div className="flex gap-4">
              {instagramUrl && (
                <a
                  href={instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-gray-700 hover:bg-peach-400 flex items-center justify-center transition-all duration-300 hover:scale-110"
                  aria-label="Instagram"
                >
                  <Instagram size={20} />
                </a>
              )}
              {facebookUrl && (
                <a
                  href={facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-gray-700 hover:bg-peach-400 flex items-center justify-center transition-all duration-300 hover:scale-110"
                  aria-label="Facebook"
                >
                  <Facebook size={20} />
                </a>
              )}
            </div>
          </div>

          <div>
            <h4 className="font-medium mb-4">Navegação</h4>
            <div className="space-y-2">
              <button
                onClick={() => scrollToSection('sobre')}
                className="block text-left w-full text-gray-400 hover:text-peach-300 transition-colors cursor-pointer"
              >
                Sobre
              </button>
              <button
                onClick={() => scrollToSection('servicos')}
                className="block text-left w-full text-gray-400 hover:text-peach-300 transition-colors cursor-pointer"
              >
                Serviços
              </button>
              <button
                onClick={() => scrollToSection('depoimentos')}
                className="block text-left w-full text-gray-400 hover:text-peach-300 transition-colors cursor-pointer"
              >
                Depoimentos
              </button>
              <button
                onClick={() => scrollToSection('faq')}
                className="block text-left w-full text-gray-400 hover:text-peach-300 transition-colors cursor-pointer"
              >
                Perguntas Frequentes
              </button>
              <button
                onClick={() => scrollToSection('consultorio')}
                className="block text-left w-full text-gray-400 hover:text-peach-300 transition-colors cursor-pointer"
              >
                Consultório
              </button>
              <button
                onClick={() => scrollToSection('contato')}
                className="block text-left w-full text-gray-400 hover:text-peach-300 transition-colors cursor-pointer"
              >
                Contato
              </button>
            </div>
          </div>

          <div>
            <h4 className="font-medium mb-4">Contato</h4>
            <div className="space-y-2 text-gray-400">
              <p>{formatWhatsApp(whatsappNumber)}</p>
              <p>{clinicEmail}</p>
              <p>{clinicAddress}</p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
          <div className="flex flex-col items-center gap-2">
            <p>2025 {clinicName} - Todos os direitos reservados</p>
            <div className="flex items-center text-sm">
              <span>Feito com</span>
              <svg className="w-4 h-4 text-red-500 mx-1 animate-pulse" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
              </svg>
              <span>para transformar sorrisos</span>
            </div>
            <p className="text-sm">
              Designed by{' '}
              <a 
                href="https://stormcore.com.br" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-peach-400 hover:text-peach-300 transition-colors font-medium"
              >
                StormCore
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
