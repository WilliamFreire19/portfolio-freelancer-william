import React from 'react';
import { Metric } from '../types';

const metrics: Metric[] = [
  { value: "100%", label: "Otimizado", subtext: "Funciona perfeito no celular" },
  { value: "7 Dias", label: "Teste Grátis", subtext: "Você não paga nada agora" },
  { value: "Zero", label: "Risco", subtext: "Pagamento só após aprovação" },
  { value: "24h", label: "Suporte", subtext: "Atendimento dedicado" },
];

const Metrics: React.FC = () => {
  return (
    <section className="py-20 border-y border-white/5 bg-gradient-to-r from-brand-black to-neutral-900">
      <div className="container mx-auto px-6 lg:px-24">
        
        <div className="flex flex-col md:flex-row justify-between items-center mb-16 gap-8">
            <div className="max-w-xl">
                <h2 className="text-3xl font-bold text-white mb-4">O que seu site vai ter</h2>
                <p className="text-gray-400 text-lg">
                    Não é apenas código, é uma <span className="text-white font-semibold">máquina de vendas aberta 24h</span>.
                    Foco total em performance e conversão.
                </p>
            </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {metrics.map((metric, index) => (
            <div key={index} className="text-center group">
              <div className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-500 mb-2 group-hover:from-brand-red group-hover:to-red-400 transition-all duration-300">
                {metric.value}
              </div>
              <div className="text-lg md:text-xl font-bold text-white mb-1">{metric.label}</div>
              <div className="text-sm text-gray-500">{metric.subtext}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Metrics;