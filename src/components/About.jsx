import React from 'react';
import { portfolioConfig } from '../data/portfolioData';
import fotoLanding2 from '../../images/fotolanding2.png';

export default function About() {
  return (
    <section id="about" className="about">
      <div className="about__background" />

      <div className="about__container">
        <div className="about__grid">
          <div className="about__image-wrapper">
            <div className="about__image-container">
              <div className="about__image-glow" />
              <div className="about__image">
                <img
                  src={fotoLanding2}
                  alt="About Simon Flomenboim"
                  className="about__image-content"
                />
              </div>
            </div>
          </div>

          <div className="about__content">
            <div className="about__header">
              <h2 className="about__title">{portfolioConfig.aboutMe.title}</h2>
              <div className="about__title-underline" />
            </div>

            <div className="about__paragraphs">
              {portfolioConfig.aboutMe.paragraphs.map((paragraph, idx) => (
                <p key={idx} className="about__paragraph">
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