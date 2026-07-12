import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../i18n/useLanguage';
import './AboutPage.css';

const Counter = ({ target, suffix = '' }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          let start = 0;
          const increment = target / 120;
          const timer = setInterval(() => {
            start += increment;
            if (start >= target) {
              setCount(target);
              clearInterval(timer);
            } else {
              setCount(Math.floor(start));
            }
          }, 16);
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return <span ref={ref} className="counter-number">{count}{suffix}</span>;
};

const AboutPage = () => {
  const { t } = useLanguage();
  // Select 3 representative space review videos
  const spaceVideos = [
    '/space_review_video/SOURCE RAW VIDEO KHÔNG GIAN/Bản sao của C0997.MP4',
    '/space_review_video/SOURCE RAW VIDEO KHÔNG GIAN/Bản sao của C1000.MP4',
    '/space_review_video/SOURCE RAW VIDEO KHÔNG GIAN/Bản sao của C1005.MP4',
  ];

  // Select landscape images for gallery
  const galleryImages = [
    '/landscape/Bản sao của KSP02404-HDR-Edit.jpg',
    '/landscape/Bản sao của KSP02409-HDR-Edit.jpg',
    '/landscape/Bản sao của KSP02428-HDR-Edit.jpg',
    '/landscape/Bản sao của KSP02449-HDR-Edit.jpg',
    '/landscape/Bản sao của KSP02474-HDR-Edit.jpg',
    '/landscape/Bản sao của KSP02519-HDR-Edit.jpg',
  ];

  return (
    <div className="about-page">
      {/* Page Header */}
      <section className="page-header">
        <div className="page-header-bg">
          <img src="/landscape/Bản sao của KSP02429-HDR-Edit.jpg" alt="VIO FITNESS" />
          <div className="page-header-overlay"></div>
        </div>
        <div className="container page-header-content">
          <h1>{t.about.title}</h1>
          <p>{t.about.subtitle}</p>
        </div>
      </section>

      {/* Story Section */}
      <section className="section story-section">
        <div className="container story-grid">
          <div className="story-text">
            <h2 className="section-title">{t.about.storyTitle}</h2>
            {t.about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <div className="story-image">
            <img src="/landscape/Bản sao của KSP02464-HDR-Edit.jpg" alt="VIO Gym Interior" />
          </div>
        </div>
      </section>

      {/* Counter Stats */}
      <section className="stats-section">
        <div className="container stats-grid">
          <div className="stat-card">
            <Counter target={15} suffix="+" />
              <span className="stat-label">{t.about.stats[0]}</span>
          </div>
          <div className="stat-card">
            <Counter target={1000} suffix="+" />
              <span className="stat-label">{t.about.stats[1]}</span>
          </div>
          <div className="stat-card">
            <Counter target={20} suffix="+" />
              <span className="stat-label">{t.about.stats[2]}</span>
          </div>
          <div className="stat-card">
            <Counter target={50} suffix="+" />
              <span className="stat-label">{t.about.stats[3]}</span>
          </div>
        </div>
      </section>

      {/* Video Tour Section */}
      <section className="section video-tour-section">
        <div className="container">
          <h2 className="section-title text-center">{t.about.tourTitle}</h2>
          <p className="section-subtitle text-center">{t.about.tourSubtitle}</p>

          <div className="video-tour-grid">
            {spaceVideos.map((src, index) => (
              <div className="video-tour-card" key={index}>
                <video
                  controls
                  preload="metadata"
                  playsInline
                  className="tour-video"
                >
                  <source src={src} type="video/mp4" />
                  {t.about.unsupportedVideo}
                </video>
                <div className="video-tour-label">
                  {t.about.tourLabel} #{index + 1}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Image Gallery */}
      <section className="section gallery-section">
        <div className="container">
          <h2 className="section-title text-center">{t.about.galleryTitle}</h2>
          <p className="section-subtitle text-center">{t.about.gallerySubtitle}</p>

          <div className="gallery-grid">
            {galleryImages.map((src, index) => (
              <div className="gallery-item" key={index}>
                <img src={src} alt={`VIO Fitness Gallery ${index + 1}`} loading="lazy" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-banner">
        <div className="container cta-container">
          <h2>{t.about.ctaTitle}</h2>
          <p>{t.about.ctaText}</p>
          <Link to="/contact" className="vio-btn vio-btn-primary">
            <span>{t.about.cta}</span>
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
