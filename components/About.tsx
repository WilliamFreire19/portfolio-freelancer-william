import React from 'react';
import Button from './Button';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-neutral-900/30">
      <div className="container mx-auto px-6 lg:px-24">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* Image Column */}
          <div className="flex-1 relative order-2 lg:order-1">
             <div className="absolute -inset-4 bg-brand-red/20 rounded-2xl blur-2xl"></div>
             <img 
              src="https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
              alt="Working on code"
              className="relative rounded-2xl border border-white/10 shadow-2xl grayscale hover:grayscale-0 transition-all duration-500 w-full object-cover h-[500px]"
             />
          </div>

          {/* Text Column */}
          <div className="flex-1 order-1 lg:order-2">
            <h2 className="text-sm font-bold text-brand-red uppercase tracking-widest mb-2">Minha Missão</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-white mb-6">Por que eu faço isso?</h3>
            
            <div className="space-y-6 text-gray-400 text-lg leading-relaxed">
              <p>
                Eu sei que contratar um desenvolvedor pode parecer arriscado e caro. Muitos donos de negócio já tiveram experiências ruins ou medo de investir sem retorno.
              </p>
              <p>
                <strong className="text-white">Por isso, mudei as regras.</strong>
              </p>
              <p>
                Minha paixão é ver negócios locais crescerem. Eu desenvolvo seu site do zero, coloco no ar e te dou <span className="text-brand-red font-bold">7 dias para testar</span>.
              </p>
              <p className="border-l-4 border-brand-red pl-6 italic text-white/90 bg-white/5 py-4 rounded-r-lg">
                "Se aumentar sua credibilidade e seus clientes gostarem, fechamos negócio. Se não, desligamos tudo e continuamos amigos."
              </p>
              <p>
                Segurança total para você e foco em resultado para mim.
              </p>
            </div>

            <div className="mt-8">
              <Button variant="outline">Ver Planos Acessíveis</Button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;