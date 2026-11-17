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
    <section id="portfolio" className="portfolio">
      <div className="portfolio__container">
        <div className="portfolio__header">
          <h2 className="portfolio__title">Portfolio</h2>
          <div className="portfolio__title-underline" />
        </div>

        <div className="portfolio__list">
          {portfolioConfig.projects.map((project, idx) => {
            const projectImg = projectImages[project.imageKey] || fotoPagina1;
            return (
              <a
                key={project.id || idx}
                href={project.projectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="portfolio__item"
              >
                <div className="portfolio__item-image-wrapper">
                  <img
                    src={projectImg}
                    alt={project.title}
                    className="portfolio__item-image"
                  />
                  <div className="portfolio__item-overlay" />
                  <div className="portfolio__item-cta">
                    <span>Visitar proyecto</span>
                    <ExternalLink size={16} />
                  </div>
                </div>

                <div className="portfolio__item-content">
                  <h3 className="portfolio__item-title">{project.title}</h3>
                  <p className="portfolio__item-description">
                    {project.description}
                  </p>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}