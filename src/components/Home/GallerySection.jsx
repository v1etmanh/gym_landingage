import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const gallery = [
  { src: '/landscape/Bản sao của KSP02414-HDR-Edit.jpg', alt: 'Strength training equipment at VIO FITNESS Da Nang' },
  { src: '/landscape/Bản sao của KSP02449-HDR-Edit.jpg', alt: 'Dark premium training floor at VIO FITNESS' },
  { src: '/landscape/Bản sao của KSP02434-HDR-Edit.jpg', alt: 'Personal training zone inside VIO FITNESS' },
  { src: '/landscape/Bản sao của KSP02459-HDR-Edit.jpg', alt: 'International fitness club equipment in Da Nang' },
];

const GallerySection = ({ t }) => {
  const galleryTrackRef = useRef(null);
  const gallerySectionRef = useRef(null);

  useGSAP(
    () => {
      const track = galleryTrackRef.current;
      const section = gallerySectionRef.current;
      if (track && section && window.matchMedia('(min-width: 900px)').matches) {
        const travel = track.scrollWidth - section.offsetWidth;
        gsap.to(track, {
          x: () => -travel,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: () => `+=${Math.max(travel, 600)}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });
      }
    },
    { scope: gallerySectionRef }
  );

  return (
    <section className="gallery-section" ref={gallerySectionRef}>
      <div className="gallery-heading container" data-reveal>
        <span className="section-kicker">FACILITY GALLERY</span>
        <h2 className="section-title">{t.home.galleryTitle}</h2>
      </div>
      <div className="gallery-track" ref={galleryTrackRef}>
        {gallery.map((item, index) => (
          <figure className="gallery-frame" key={item.src}>
            <img src={item.src} alt={item.alt} loading={index === 0 ? 'eager' : 'lazy'} />
            <figcaption>{String(index + 1).padStart(2, '0')} / VIO FLOOR</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
};

export default GallerySection;
