import React from 'react';
import { Layers, Gamepad2, Database } from 'lucide-react';
import { portfolioConfig } from '../data/portfolioData';

const iconMap = {
  Layers: Layers,
  Gamepad2: Gamepad2,
  Database: Database,
};

export default function Roles() {
  return (
    <section id="roles" className="py-24 relative bg-[#0a0c10] border-t border-white/5">
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Roles
          </h2>
          <p className="text-gray-400 text-sm sm:text-base">
            En qué me destaco o me especializo
          </p>
          <div className="w-12 h-1 bg-blue-500 mx-auto rounded-full mt-2" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {portfolioConfig.roles.map((role, idx) => {
            const IconComponent = iconMap[role.icon] || Layers;
            return (
              <div
                key={idx}
                className="card-dark rounded-2xl p-8 flex flex-col items-center text-center group transition-all duration-300 hover:-translate-y-2 relative overflow-hidden"
              >
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div className="w-16 h-16 rounded-2xl bg-blue-600/10 border border-blue-500/20 flex items-center justify-center text-blue-400 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300 group-hover:scale-110 shadow-lg shadow-blue-500/10 mb-6">
                  <IconComponent size={30} />
                </div>

                <h3 className="text-xl font-bold text-white mb-4 group-hover:text-blue-400 transition-colors">
                  {role.title}
                </h3>

                <p className="text-gray-400 text-sm leading-relaxed font-normal">
                  {role.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
