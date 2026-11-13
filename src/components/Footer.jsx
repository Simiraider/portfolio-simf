import React from 'react';
import { portfolioConfig } from '../data/portfolioData';
import { ArrowUp, Github, Linkedin } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#07090c] border-t border-white/5 py-12">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="text-center md:text-left">
          <div className="text-white font-bold text-lg tracking-wider">
            Simon Flomenboim<span className="text-blue-500">.</span>
          </div>
          <p className="text-gray-400 text-xs mt-1">
            Full Stack Developer & Futuro Ingeniero
          </p>
        </div>

        <div className="flex items-center space-x-4">
          <a
            href={portfolioConfig.socialLinks.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-blue-600 hover:border-blue-500 transition-colors"
          >
            <Linkedin size={16} />
          </a>
          <a
            href={portfolioConfig.socialLinks.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-blue-600 hover:border-blue-500 transition-colors"
          >
            <Github size={16} />
          </a>
        </div>

        <button
          onClick={scrollToTop}
          aria-label="Volver arriba"
          className="flex items-center gap-2 text-xs text-gray-400 hover:text-white transition-colors"
        >
          <span>Volver arriba</span>
          <div className="w-7 h-7 rounded-full bg-white/5 flex items-center justify-center">
            <ArrowUp size={14} />
          </div>
        </button>
      </div>
    </footer>
  );
}
