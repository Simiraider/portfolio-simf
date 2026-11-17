import React from 'react';
import { portfolioConfig } from '../data/portfolioData';
import { ArrowUp, Github, Linkedin } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="footer__container">
        <div className="footer__info">
          <div className="footer__name">
            Simon Flomenboim<span className="footer__highlight">.</span>
          </div>
          <p className="footer__subtitle">
            Full Stack Developer & Futuro Ingeniero
          </p>
        </div>

        <div className="footer__socials">
          <a
            href={portfolioConfig.socialLinks.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="footer__social-link"
          >
            <Linkedin size={16} />
          </a>
          <a
            href={portfolioConfig.socialLinks.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="footer__social-link"
          >
            <Github size={16} />
          </a>
        </div>

        <button
          onClick={scrollToTop}
          aria-label="Volver arriba"
          className="footer__scroll-top"
        >
          <span>Volver arriba</span>
          <div className="footer__scroll-icon">
            <ArrowUp size={14} />
          </div>
        </button>
      </div>
    </footer>
  );
}