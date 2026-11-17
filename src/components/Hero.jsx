import React from 'react';
import { Linkedin, Github } from 'lucide-react';
import { portfolioConfig } from '../data/portfolioData';
import fotoLanding1 from '../../images/fotolanding1.png';

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero__background hero__background--blue" />
      <div className="hero__background hero__background--cyan" />

      <div className="hero__container">
        <div className="hero__grid">
          <div className="hero__content">
            <span className="hero__name">{portfolioConfig.name}</span>

            <h1 className="hero__title">
              {portfolioConfig.roleTitle}
              <span className="hero__title-highlight">
                {portfolioConfig.roleSubtitle}
              </span>
            </h1>

            <div className="hero__socials">
              <a
                href={portfolioConfig.socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="hero__social-link"
              >
                <Linkedin size={18} />
              </a>
              <a
                href={portfolioConfig.socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="hero__social-link"
              >
                <Github size={18} />
              </a>
            </div>

            <div className="hero__stats">
              {portfolioConfig.stats.map((stat, idx) => (
                <div key={idx} className="hero__stat">
                  <div className="hero__stat-value">{stat.value}</div>
                  <div className="hero__stat-label">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="hero__image-wrapper">
            <div className="hero__image-glow" />
            <div className="hero__image-container">
              <img
                src={fotoLanding1}
                alt={portfolioConfig.name}
                className="hero__image"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}