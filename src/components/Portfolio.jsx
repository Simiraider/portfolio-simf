import React from 'react';
import { ExternalLink } from 'lucide-react';
import { portfolioConfig } from '../data/portfolioData';
import fotoPagina1 from '../../images/fotopagina1.png';
import fotoPagina2 from '../../images/fotopagina2.png';

const projectImages = {
  fotopagina1: fotoPagina1,
  fotopagina2: fotoPagina2,
};

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-24 relative bg-[#0a0c10] border-t border-white/5">
      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Portfolio
          </h2>
          <div className="w-12 h-1 bg-blue-500 mx-auto rounded-full" />
        </div>

        <div className="space-y-12">
          {portfolioConfig.projects.map((project, idx) => {
            const projectImg = projectImages[project.imageKey] || fotoPagina1;
            return (
              <a
                key={project.id || idx}
                href={project.projectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group block relative rounded-2xl overflow-hidden border border-white/10 bg-[#121620] shadow-2xl transition-all duration-500 hover:border-blue-500/50 hover:shadow-blue-500/20 hover:-translate-y-1"
              >
                <div className="relative w-full aspect-[16/9] sm:aspect-[21/9] overflow-hidden bg-black/40">
                  <img
                    src={projectImg}
                    alt={project.title}
                    className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                  
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />

                  <div className="absolute bottom-4 right-4 sm:bottom-6 sm:right-6 flex items-center gap-2 bg-blue-600/90 backdrop-blur-md text-white text-xs sm:text-sm font-semibold px-4 py-2 rounded-full shadow-lg opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                    <span>Visitar proyecto</span>
                    <ExternalLink size={16} />
                  </div>
                </div>

                <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#10141d]">
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-blue-400 transition-colors flex items-center gap-2">
                      {project.title}
                      <ExternalLink size={16} className="text-gray-400 group-hover:text-blue-400" />
                    </h3>
                    <p className="text-gray-400 text-xs sm:text-sm mt-1">
                      {project.description}
                    </p>
                  </div>
                  <span className="text-xs text-blue-400 font-medium whitespace-nowrap self-start sm:self-auto">
                    Abrir enlace ↗
                  </span>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
