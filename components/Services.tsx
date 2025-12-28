import React from 'react';
import { Layout, MapPin, PenTool, MessageCircle } from 'lucide-react';
import { Service } from '../types';
import Button from './Button';

const servicesList: Service[] = [
  {
    title: "Web Design Premium",
    description: "Sites modernos, bonitos e que passam confiança instantânea para seu cliente. Layout exclusivo.",
    icon: <Layout className="w-8 h-8 text-brand-red" />
  },
  {
    title: "SEO Local (Google)",
    description: "Otimização para sua loja aparecer nas pesquisas da sua região e no Google Maps.",
    icon: <MapPin className="w-8 h-8 text-brand-red" />
  },
  {
    title: "Copywriting Persuasivo",
    description: "Não uso textos genéricos. Escrevo ofertas que convencem o visitante a comprar ou agendar.",
    icon: <PenTool className="w-8 h-8 text-brand-red" />
  },
  {
    title: "Integração WhatsApp",
    description: "Botões de ação estrategicamente posicionados para receber pedidos direto no seu Zap.",
    icon: <MessageCircle className="w-8 h-8 text-brand-red" />
  }
];

const Services: React.FC = () => {
  return (
    <section id="services" className="py-24 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-brand-red rounded-full blur-[150px] opacity-10 pointer-events-none"></div>

      <div className="container mx-auto px-6 lg:px-24 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Tudo que seu negócio precisa para crescer</h2>
          <p className="text-gray-400">
            Simplifiquei o processo. Você não precisa contratar uma agência cara. Eu cuido de tudo, do design à venda.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {servicesList.map((service, index) => (
            <div 
              key={index} 
              className="bg-neutral-900/50 backdrop-blur-sm p-8 rounded-2xl border border-white/5 hover:border-brand-red/40 hover:-translate-y-2 transition-all duration-300"
            >
              <div className="mb-6 bg-brand-red/10 w-16 h-16 rounded-full flex items-center justify-center border border-brand-red/20 shadow-[0_0_15px_rgba(237,44,44,0.2)]">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
            <div className="bg-gradient-to-r from-neutral-900 to-brand-black border border-white/10 p-8 md:p-12 rounded-3xl max-w-4xl mx-auto shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-brand-red to-transparent opacity-50"></div>
                
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">Pronto para começar sem riscos?</h3>
                <p className="text-gray-400 mb-8 max-w-xl mx-auto">
                    Solicite seu teste de 7 dias agora. Eu crio, você aprova, e só depois conversamos sobre pagamento.
                </p>
                <div id="contact" className="flex justify-center">
                    <Button 
                        onClick={() => window.open('https://wa.me/5511999999999', '_blank')}
                        className="text-lg px-8 py-4 shadow-[0_0_30px_rgba(237,44,44,0.4)] mx-auto"
                    >
                        <MessageCircle className="mr-2" />
                        Chamar no WhatsApp
                    </Button>
                </div>
                <p className="mt-4 text-xs text-gray-500">Resposta média: 15 minutos</p>
            </div>
        </div>

      </div>
    </section>
  );
};

export default Services;