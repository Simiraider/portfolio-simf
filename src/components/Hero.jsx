import React from 'react';
import { Linkedin, Github } from 'lucide-react';
import { portfolioConfig } from '../data/portfolioData';
import fotoLanding1 from '../../images/fotolanding1.png';

export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen pt-28 pb-16 flex items-center justify-center relative overflow-hidden bg-radial from-[#121826] to-[#0a0c10]"
    >
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-600/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-7 space-y-6 text-left">
            <span className="text-gray-400 font-medium tracking-wide text-sm sm:text-base block uppercase">
              {portfolioConfig.name}
            </span>

            <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight leading-tight">
              {portfolioConfig.roleTitle}
              <span className="block mt-2 text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-cyan-400 to-blue-400">
                {portfolioConfig.roleSubtitle}
              </span>
            </h1>

            <div className="flex items-center space-x-4 pt-2">
              <a
                href={portfolioConfig.socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-300 hover:text-white hover:bg-blue-600 hover:border-blue-500 transition-all duration-200 hover:scale-110 shadow-sm"
              >
                <Linkedin size={18} />
              </a>
              <a
                href={portfolioConfig.socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-300 hover:text-white hover:bg-blue-600 hover:border-blue-500 transition-all duration-200 hover:scale-110 shadow-sm"
              >
                <Github size={18} />
              </a>
            </div>

            <div className="pt-8 grid grid-cols-3 gap-3 sm:gap-6 border-t border-white/10 max-w-lg">
              {portfolioConfig.stats.map((stat, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="text-2xl sm:text-3xl font-extrabold text-white">
                    {stat.value}
                  </div>
                  <div className="text-xs text-gray-400 font-medium leading-snug">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative group">
              <div className="absolute -inset-1 rounded-full bg-gradient-to-tr from-blue-600 to-cyan-400 opacity-30 group-hover:opacity-60 blur-xl transition-all duration-500" />
              
              <div className="relative w-72 h-72 sm:w-84 sm:h-84 md:w-96 md:h-96 rounded-full overflow-hidden border-2 border-white/10 shadow-2xl bg-gradient-to-b from-[#1b2233] to-[#0d1017]">
                <img
                  src={fotoLanding1}
                  alt={portfolioConfig.name}
                  className="w-full h-full object-cover object-top filter grayscale contrast-110 group-hover:filter-none transition-all duration-500 hover:scale-105"
                />
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
