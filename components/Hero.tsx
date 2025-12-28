import React, { useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import Button from './Button';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      <div className="container mx-auto px-6 lg:px-24">
        <div className="flex flex-col-reverse lg:flex-row items-center gap-12 lg:gap-20">
          
          {/* Text Content */}
          <div className="flex-1 text-center lg:text-left z-10">
            
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6">
              Tenha um Site Profissional para o seu Negócio Local <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-red to-red-400">sem Risco.</span>
            </h1>
            
            <p className="text-lg md:text-xl text-gray-400 mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Desenvolvimento seguro, preço acessível e totalmente personalizado. 
              <strong className="text-white"> Teste por 7 dias grátis</strong> antes de pagar qualquer centavo.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <Button onClick={() => window.location.href='#contact'} className="w-full sm:w-auto text-lg">
                Quero meu Teste de 7 Dias
                <ArrowRight size={20} />
              </Button>
              <div className="text-sm text-gray-500 flex items-center gap-2">
                <CheckCircle2 size={16} className="text-green-500" />
                Sem compromisso
              </div>
            </div>
          </div>

          {/* Image & Glow Effect */}
          <div className="flex-1 relative flex justify-center lg:justify-end">
            {/* The Red Glow Behind */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] md:w-[500px] md:h-[500px] bg-brand-red rounded-full blur-[80px] md:blur-[120px] opacity-40 animate-pulse"></div>
            
            {/* Profile Image with Oval Mask/Style */}
            <div className="relative z-10 w-64 h-64 md:w-96 md:h-96 rounded-full border-4 border-brand-red/20 overflow-hidden shadow-2xl shadow-brand-red/20">
              <img 
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                alt="Desenvolvedor Profissional" 
                className="w-full h-full object-cover"
              />
              {/* Inner Gradient Overlay for better text blending if needed */}
              <div className="absolute inset-0 bg-gradient-to-t from-brand-black/50 to-transparent"></div>
            </div>

          
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;