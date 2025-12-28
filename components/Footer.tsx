import React from 'react';
import { Instagram, Linkedin, Github } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black py-12 border-t border-white/10">
      <div className="container mx-auto px-6 lg:px-24">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          
          <div className="text-center md:text-left">
            <h4 className="text-xl font-bold text-white mb-2">SeuNome<span className="text-brand-red">.Dev</span></h4>
            <p className="text-gray-500 text-sm">© {new Date().getFullYear()} Todos os direitos reservados.</p>
          </div>

          

          <div className="flex gap-8 text-sm font-medium text-gray-500">
             <a href="#home" className="hover:text-white transition-colors">Início</a>
             <a href="#portfolio" className="hover:text-white transition-colors">Portfólio</a>
             <a href="#contact" className="hover:text-white transition-colors">Contato</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;