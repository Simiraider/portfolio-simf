import React from 'react';
import { portfolioConfig } from '../data/portfolioData';
import fotoLanding2 from '../../images/fotolanding2.png';

export default function About() {
  return (
    <section id="about" className="py-24 relative bg-[#0d0f14] overflow-hidden">
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl pointer-events-none -translate-y-1/2" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative group">
              <div className="absolute -inset-1 rounded-full bg-gradient-to-tr from-blue-600/40 to-cyan-500/30 blur-lg opacity-40 group-hover:opacity-75 transition-opacity duration-300" />
              
              <div className="relative w-72 h-72 sm:w-80 sm:h-80 md:w-96 md:h-96 rounded-full overflow-hidden border-2 border-white/10 bg-[#131722] shadow-2xl">
                <img
                  src={fotoLanding2}
                  alt="About Simon Flomenboim"
                  className="w-full h-full object-cover object-center filter grayscale contrast-110 group-hover:filter-none transition-all duration-500 group-hover:scale-105"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2">
              <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
                {portfolioConfig.aboutMe.title}
              </h2>
              <div className="w-12 h-1 bg-blue-500 rounded-full" />
            </div>

            <div className="space-y-4 text-gray-300 text-sm sm:text-base leading-relaxed font-normal">
              {portfolioConfig.aboutMe.paragraphs.map((paragraph, idx) => (
                <p key={idx} className="text-gray-300">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
