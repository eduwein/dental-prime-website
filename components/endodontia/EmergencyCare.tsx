'use client';

import { AlertTriangle, Droplet, Snowflake, Pill, Phone, Clock } from 'lucide-react';
import WhatsAppCTA from './WhatsAppCTA';
import { useScrollAnimation } from '@/hooks/use-scroll-animation';

export default function EmergencyCare() {
  const { ref: headerRef, isVisible: headerVisible } = useScrollAnimation({ threshold: 0.1 });
  const { ref: stepsRef, isVisible: stepsVisible } = useScrollAnimation({ threshold: 0.1 });
  const { ref: alertRef, isVisible: alertVisible } = useScrollAnimation({ threshold: 0.1 });
  const { ref: ctaRef, isVisible: ctaVisible } = useScrollAnimation({ threshold: 0.1 });
  
  return (
    <section id="alivio-imediato" className="py-12 md:py-20 lg:py-24 bg-gradient-to-br from-red-50 to-orange-50">
      <div className="container mx-auto px-4 sm:px-6">
        {/* Título de Urgência */}
        <div 
          ref={headerRef as React.RefObject<HTMLDivElement>}
          className={`text-center mb-8 md:mb-12 space-y-3 md:space-y-4 ${
            headerVisible ? 'scroll-visible' : 'scroll-hidden'
          }`}
        >
          <div className="inline-flex items-center gap-2 bg-red-100 text-red-700 px-4 py-2 rounded-full font-bold text-sm md:text-base border-2 border-red-300 shadow-lg animate-pulse">
            <AlertTriangle size={20} />
            <span>VOCÊ ESTÁ COM DOR AGORA?</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900">
            O Que Fazer Agora? 
            <span className="block text-2xl md:text-3xl font-light text-red-600 mt-2">
              (Alívio Imediato)
            </span>
          </h2>
          <p className="text-base md:text-lg text-gray-700 max-w-3xl mx-auto leading-relaxed">
            Se a dor é intensa, a prioridade é aliviá-la enquanto você agenda sua consulta.
            Siga estes passos simples e seguros:
          </p>
        </div>

        {/* Grid de Passos */}
        <div className="max-w-5xl mx-auto mb-8 md:mb-12">
          <div 
            ref={stepsRef as React.RefObject<HTMLDivElement>}
            className={`grid md:grid-cols-3 gap-4 md:gap-6 ${
              stepsVisible ? 'stagger-children' : ''
            }`}
          >
            {/* Passo 1 */}
            <div className={`bg-white rounded-2xl p-6 shadow-xl border-2 border-green-200 hover:shadow-2xl transition-all ${stepsVisible ? 'scroll-visible' : 'scroll-hidden'}`}>
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Droplet className="text-green-600" size={32} />
              </div>
              <div className="text-center">
                <div className="bg-green-600 text-white text-sm font-bold px-3 py-1 rounded-full inline-block mb-3">
                  PASSO 1
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Limpe a Área</h3>
                <p className="text-sm text-gray-700 leading-relaxed">
                  Faça bochechos com água morna e use fio dental suavemente. 
                  Remover detritos pode trazer um alívio surpreendente.
                </p>
              </div>
            </div>

            {/* Passo 2 */}
            <div className={`bg-white rounded-2xl p-6 shadow-xl border-2 border-blue-200 hover:shadow-2xl transition-all ${stepsVisible ? 'scroll-visible' : 'scroll-hidden'}`}>
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Snowflake className="text-blue-600" size={32} />
              </div>
              <div className="text-center">
                <div className="bg-blue-600 text-white text-sm font-bold px-3 py-1 rounded-full inline-block mb-3">
                  PASSO 2
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Use Gelo Externo</h3>
                <p className="text-sm text-gray-700 leading-relaxed">
                  Aplique compressa fria (gelo em pano) no lado de fora da bochecha 
                  por 15-20 minutos. O frio reduz inchaço e inflamação.
                </p>
              </div>
            </div>

            {/* Passo 3 */}
            <div className={`bg-white rounded-2xl p-6 shadow-xl border-2 border-purple-200 hover:shadow-2xl transition-all ${stepsVisible ? 'scroll-visible' : 'scroll-hidden'}`}>
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Pill className="text-purple-600" size={32} />
              </div>
              <div className="text-center">
                <div className="bg-purple-600 text-white text-sm font-bold px-3 py-1 rounded-full inline-block mb-3">
                  PASSO 3
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Medicação Segura</h3>
                <p className="text-sm text-gray-700 leading-relaxed">
                  Utilize seu analgésico habitual (Ibuprofeno ou Paracetamol), 
                  seguindo rigorosamente a dosagem da bula.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Alertas - O que NÃO fazer */}
        <div 
          ref={alertRef as React.RefObject<HTMLDivElement>}
          className={`max-w-4xl mx-auto mb-8 md:mb-12 ${
            alertVisible ? 'scroll-visible scroll-scale' : 'scroll-hidden'
          }`}
        >
          <div className="bg-red-50 border-4 border-red-300 rounded-2xl p-6 md:p-8 shadow-xl">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center flex-shrink-0">
                <AlertTriangle className="text-white" size={24} />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-red-800 mb-4">
                  ❌ O que NÃO Fazer:
                </h3>
                <ul className="space-y-3 text-gray-800">
                  <li className="flex items-start gap-3">
                    <span className="text-red-600 font-bold text-xl flex-shrink-0">•</span>
                    <span className="text-sm md:text-base">
                      <strong>Não use calor:</strong> O calor aumenta a pressão e a inflamação interna da polpa, 
                      podendo intensificar a dor.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-red-600 font-bold text-xl flex-shrink-0">•</span>
                    <span className="text-sm md:text-base">
                      <strong>Não aplique medicamentos diretos:</strong> Nunca coloque aspirina, álcool ou cravo 
                      diretamente no dente ou gengiva. Isso causa queimaduras químicas.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-red-600 font-bold text-xl flex-shrink-0">•</span>
                    <span className="text-sm md:text-base">
                      <strong>Não ignore a dor:</strong> Dor espontânea, sensibilidade prolongada ou fístula 
                      são sinais de urgência. Procure atendimento imediatamente!
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* CTA de Urgência */}
        <div 
          ref={ctaRef as React.RefObject<HTMLDivElement>}
          className={`max-w-2xl mx-auto ${
            ctaVisible ? 'scroll-visible scroll-scale' : 'scroll-hidden'
          }`}
        >
          <div className="bg-gradient-to-br from-green-600 to-green-700 text-white rounded-2xl md:rounded-3xl p-8 md:p-10 shadow-2xl text-center border-4 border-green-400">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Clock className="text-green-200 animate-pulse" size={32} />
              <h3 className="text-2xl md:text-3xl font-bold">
                Não Deixe a Dor Agravar
              </h3>
            </div>
            <p className="text-base md:text-lg mb-6 text-green-50">
              Quanto antes você procurar um especialista, mais fácil é o tratamento. 
              <strong className="block mt-2">Atendemos casos de urgência com prioridade!</strong>
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <WhatsAppCTA size="large" text="🆘 Agendar Urgência Agora" className="w-full sm:w-auto" />
              <a 
                href="tel:+5511999999999" 
                className="flex items-center gap-2 bg-white text-green-700 px-8 py-4 rounded-full font-bold hover:bg-green-50 transition-all shadow-lg hover:shadow-xl w-full sm:w-auto justify-center"
              >
                <Phone size={20} />
                Ligar Agora
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
