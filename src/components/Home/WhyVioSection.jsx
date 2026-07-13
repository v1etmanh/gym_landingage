import React from 'react';
import { MapPin } from 'lucide-react';

const featureImage = '/landscape/Bản sao của KSP02624-HDR-Edit.jpg';

const WhyVioSection = ({ t }) => {
  return (
    <section className="media-section section">
      <div className="container media-grid">
        <div className="media-copy" data-reveal>
          <span className="section-kicker">WHY VIO</span>
          <h2 className="section-title">{t.home.whyTitle}</h2>
          <p>{t.home.whyText}</p>
          <div className="location-note">
            <MapPin size={18} />
            <span>15 Trần Phú - 02 Nguyễn Du, Hải Châu.</span>
          </div>
        </div>
        <div className="media-card media-image-feature" data-reveal>
          <img src={featureImage} alt="VIO FITNESS training floor and facilities" loading="lazy" />
          <div className="media-image-label">FACILITY / REAL SPACE</div>
        </div>
      </div>
    </section>
  );
};

export default WhyVioSection;
