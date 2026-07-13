import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const programImages = [
  '/landscape/Bản sao của KSP02434-HDR-Edit.jpg',
  '/landscape/Bản sao của KSP02459-HDR-Edit.jpg',
  '/landscape/Bản sao của KSP02494-HDR-Edit.jpg',
];

const ProgramsSection = ({ t }) => {
  const programs = t.home.programs.map((program, index) => ({
    ...program,
    image: programImages[index],
  }));

  return (
    <section className="programs-section section">
      <div className="container">
        <div className="section-header-row" data-reveal>
          <span className="section-kicker">PROGRAMS</span>
          <h2 className="section-title">{t.home.programsTitle}</h2>
          <p className="section-subtitle">{t.home.programsSubtitle}</p>
        </div>
        <div className="program-grid">
          {programs.map((program) => (
            <Link to="/services" className="program-card" key={program.title} data-reveal>
              <div className="program-image">
                <img src={program.image} alt={`${program.title} at VIO FITNESS`} loading="lazy" />
              </div>
              <div className="program-meta">
                <span>{program.label}</span>
                <ArrowRight size={18} />
              </div>
              <h3>{program.title}</h3>
              <p>{program.text}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProgramsSection;
