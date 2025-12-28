import React from 'react';
import { ExternalLink, ArrowUpRight } from 'lucide-react';
import { Project } from '../types';

const projects: Project[] = [
  {
    title: "Doce Encanto",
    category: "Cardápio Online",
    description: "Sistema rápido para pedidos de delivery.",
    link: "https://doce-encanto-cardapio-online.vercel.app/",
    image: "https://images.unsplash.com/photo-1559339352-11d035aa65de?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" // Cake/Sweets placeholder
  },
  {
    title: "Auto Detailing BR",
    category: "Estética Automotiva",
    description: "Landing page de alta conversão para serviços.",
    link: "https://autodetailingbr.netlify.app/",
    image: "https://images.unsplash.com/photo-1601362840469-51e4d8d58785?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" // Car detailing placeholder
  },
  {
    title: "Estética Luxo",
    category: "Beleza & Bem-estar",
    description: "Design elegante que transmite autoridade.",
    link: "https://esteticaluxo.netlify.app/",
    image: "https://images.unsplash.com/photo-1560750588-73207b1ef5b8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" // Spa placeholder
  },
  {
    title: "90s Tattoo",
    category: "Estúdio de Tatuagem",
    description: "Portfólio visual agressivo para artistas.",
    link: "https://90stattoo.netlify.app/",
    image: "https://images.unsplash.com/photo-1598371839696-5c5bb00bdc28?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" // Tattoo placeholder
  },
  {
    title: "Julio Simas",
    category: "Portfólio Pessoal",
    description: "Personal branding forte e minimalista.",
    link: "https://juliosimas.netlify.app/",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" // Portrait placeholder
  },
  {
    title: "Sabor da Vila",
    category: "Gastronomia",
    description: "Apetite appeal e facilidade de contato.",
    link: "https://sabordavilaa.netlify.app/",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" // Restaurant placeholder
  }
];

const Portfolio: React.FC = () => {
  return (
    <section id="portfolio" className="py-24 bg-brand-black relative">
      <div className="container mx-auto px-6 lg:px-24">
        
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">
            Negócios que já estão <span className="text-brand-red text-glow">faturando mais</span> na internet
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Exemplos reais de cardápios, agendamentos e vitrines virtuais que eu desenvolvi.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <a 
              key={index}
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group block bg-neutral-900/50 rounded-xl overflow-hidden border border-white/5 hover:border-brand-red/50 transition-all duration-300 relative"
            >
              {/* Image Container */}
              <div className="relative h-64 overflow-hidden">
                <div className="absolute inset-0 bg-brand-black/20 group-hover:bg-transparent transition-all z-10"></div>
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 z-20 bg-brand-black/80 p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                    <ExternalLink size={18} className="text-white" />
                </div>
              </div>

              {/* Content */}
              <div className="p-6 relative">
                 {/* Red line accent on hover */}
                <div className="absolute top-0 left-0 w-full h-1 bg-brand-red transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
                
                <p className="text-xs text-brand-red font-bold uppercase tracking-wider mb-2">{project.category}</p>
                <h3 className="text-xl font-bold text-white mb-2 flex items-center justify-between">
                  {project.title}
                  <ArrowUpRight size={18} className="text-gray-500 group-hover:text-brand-red transition-colors" />
                </h3>
                <p className="text-gray-400 text-sm">{project.description}</p>
              </div>
            </a>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Portfolio;