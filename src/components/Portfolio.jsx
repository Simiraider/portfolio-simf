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
                aria-label={`${project.title} — ${project.description}`}
                className="portfolio__item"
              >
                <img
                  src={projectImg}
                  alt={project.title}
                  className="portfolio__item-image"
                />
                <div className="portfolio__item-overlay" />
                <div className="portfolio__item-cta">
                  <span>{project.title}</span>
                  <ExternalLink size={13} />
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
