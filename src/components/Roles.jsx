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
    <section id="roles" className="roles">
      <div className="roles__container">
        <div className="roles__header">
          <h2 className="roles__title">Roles</h2>
          <p className="roles__subtitle">En qué me destaco o me especializo</p>
          <div className="roles__title-underline" />
        </div>

        <div className="roles__list">
          {portfolioConfig.roles.map((role, idx) => {
            const IconComponent = iconMap[role.icon] || Layers;
            return (
              <div key={idx} className="roles__item">
                <div className="roles__item-icon">
                  <IconComponent size={30} />
                </div>
                <h3 className="roles__item-title">{role.title}</h3>
                <p className="roles__item-description">{role.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}