import { Sparkles, Wrench, Smile, Stethoscope, CheckCircle, Shield, Award } from 'lucide-react';
import WhatsAppCTA from './WhatsAppCTA';

const services = [
  {
    icon: Stethoscope,
    title: 'Implantes Unitários',
    description: 'Substituição de dentes perdidos individualmente com implantes de última geração.',
  },
  {
    icon: Sparkles,
    title: 'Prótese Protocolo',
    description: 'Reabilitação completa do arco dentário com prótese fixa sobre implantes.',
  },
  {
    icon: Wrench,
    title: 'Carga Imediata',
    description: 'Colocação de prótese provisória no mesmo dia da cirurgia de implante.',
  },
  {
    icon: Smile,
    title: 'Enxerto Ósseo',
    description: 'Procedimentos de regeneração óssea para casos com pouco volume de osso.',
  },
];

export default function Services() {
  return (
    <section id="servicos" className="py-12 md:py-20 lg:py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center mb-8 md:mb-12 lg:mb-16 space-y-2 md:space-y-4">
          <h2 className="text-3xl md:text-4xl font-light text-gray-800">
            Serviços Especializados
          </h2>
          <p className="text-sm md:text-base text-gray-600 max-w-2xl mx-auto">
            Tratamentos completos em Implantodontia para devolver função e
            estética ao seu sorriso
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 lg:gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-gray-50 to-[#29ABE0]/10 rounded-xl md:rounded-2xl p-6 md:p-8 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1"
            >
              <div className="w-12 h-12 md:w-16 md:h-16 rounded-xl md:rounded-2xl bg-gradient-to-br from-[#29ABE0] to-[#115DA8] flex items-center justify-center mb-4 md:mb-6">
                <service.icon className="text-white" size={28} />
              </div>
              <h3 className="text-lg md:text-xl font-medium text-gray-800 mb-2 md:mb-3">
                {service.title}
              </h3>
              <p className="text-sm md:text-base text-gray-600 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-8 md:mt-12 lg:mt-16 bg-gradient-to-br from-[#29ABE0]/10 to-[#115DA8]/10 rounded-2xl md:rounded-3xl p-6 md:p-8 lg:p-12 shadow-xl border-2 border-[#29ABE0]/20">
          <div className="grid md:grid-cols-2 gap-6 md:gap-8 items-center">
            <div className="space-y-4 md:space-y-6">
              <div>
                <h3 className="text-2xl md:text-3xl font-light text-gray-800 mb-2 md:mb-3">
                  Por que a Implantodontia é essencial?
                </h3>
                <p className="text-[#115DA8] font-medium text-base md:text-lg mb-4 md:mb-6">
                  A solução definitiva para dentes perdidos
                </p>
              </div>

              <div className="space-y-3 md:space-y-4 text-gray-700">
                <p className="leading-relaxed text-sm md:text-base">
                  Os implantes dentários são a solução mais moderna e duradoura para
                  <span className="font-semibold text-gray-800"> recuperar dentes perdidos</span>.
                  Eles funcionam como raízes artificiais que sustentam próteses fixas.
                </p>

                {/* Badges/Benefits */}
                <div className="grid grid-cols-1 gap-2.5 md:gap-3 py-3 md:py-4">
                  <div className="flex items-start gap-2.5 md:gap-3 bg-white/80 rounded-lg md:rounded-xl p-3 md:p-4 shadow-sm border border-[#29ABE0]/20">
                    <div className="w-9 h-9 md:w-10 md:h-10 rounded-full bg-[#29ABE0]/20 flex items-center justify-center flex-shrink-0">
                      <Shield className="text-[#29ABE0]" size={18} />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-800 text-xs md:text-sm mb-0.5 md:mb-1">Durabilidade Superior</h4>
                      <p className="text-gray-600 text-xs leading-relaxed">
                        Com cuidados adequados, implantes podem durar toda a vida
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5 md:gap-3 bg-white/80 rounded-lg md:rounded-xl p-3 md:p-4 shadow-sm border border-[#29ABE0]/20">
                    <div className="w-9 h-9 md:w-10 md:h-10 rounded-full bg-[#29ABE0]/20 flex items-center justify-center flex-shrink-0">
                      <CheckCircle className="text-[#29ABE0]" size={18} />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-800 text-xs md:text-sm mb-0.5 md:mb-1">Preserva Estrutura Óssea</h4>
                      <p className="text-gray-600 text-xs leading-relaxed">
                        Evita perda óssea e mantém a estrutura facial natural
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5 md:gap-3 bg-white/80 rounded-lg md:rounded-xl p-3 md:p-4 shadow-sm border border-[#29ABE0]/20">
                    <div className="w-9 h-9 md:w-10 md:h-10 rounded-full bg-[#29ABE0]/20 flex items-center justify-center flex-shrink-0">
                      <Award className="text-[#29ABE0]" size={18} />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-800 text-xs md:text-sm mb-0.5 md:mb-1">Conforto e Estética</h4>
                      <p className="text-gray-600 text-xs leading-relaxed">
                        Aparência e função naturais, sem desconforto de próteses removíveis
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-r from-[#29ABE0]/10 to-[#115DA8]/10 rounded-lg md:rounded-xl p-3 md:p-4 border-l-4 border-[#29ABE0]">
                  <p className="text-gray-800 text-xs md:text-sm leading-relaxed font-medium">
                    <span className="text-[#115DA8] font-bold">💡 Importante:</span> Uma avaliação
                    completa determina o melhor tipo de implante e tratamento para seu caso,
                    garantindo resultados duradouros e satisfatórios.
                  </p>
                </div>
              </div>

              <div className="pt-3 md:pt-4">
                <WhatsAppCTA size="medium" text="Agende sua Avaliação" />
              </div>
            </div>
            <div className="relative order-first md:order-last">
              <img
                src="/periodontia/atendendo.png"
                alt="Dr. Eduardo atendendo paciente"
                className="w-full h-full object-cover aspect-square rounded-xl md:rounded-2xl shadow-xl"
              />
              <div className="absolute -bottom-3 -right-3 md:-bottom-4 md:-right-4 bg-white rounded-xl md:rounded-2xl p-3 md:p-4 shadow-xl border-2 border-[#29ABE0]/20">
                <div className="text-center">
                  <div className="text-2xl md:text-3xl font-bold text-[#29ABE0]">15+</div>
                  <div className="text-xs text-gray-600 font-medium">Anos de<br/>Experiência</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
