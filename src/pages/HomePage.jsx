import React, { useRef } from 'react';
import { Dumbbell, Activity, Heart, Flame, Shield, Timer, Award, CheckCircle, Zap, Target } from 'lucide-react';
import LogoLoop from '../components/LogoLoop';
import { useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { useLanguage } from '../i18n/useLanguage';
import './HomePage.css';

// Import extracted sections
import HeroSection from '../components/Home/HeroSection';
import StorySection from '../components/Home/StorySection';
import ProgramsSection from '../components/Home/ProgramsSection';
import WhyVioSection from '../components/Home/WhyVioSection';
import GallerySection from '../components/Home/GallerySection';
import MembershipSection from '../components/Home/MembershipSection';
import ReviewsSection from '../components/Home/ReviewsSection';
import ContactSection from '../components/Home/ContactSection';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const featureLogos = [
  { node: <Dumbbell size={32} />, title: "Strength" },
  { node: <Activity size={32} />, title: "Cardio" },
  { node: <Heart size={32} />, title: "Health" },
  { node: <Flame size={32} />, title: "Burn" },
  { node: <Shield size={32} />, title: "Safety" },
  { node: <Timer size={32} />, title: "Endurance" },
  { node: <Award size={32} />, title: "Quality" },
  { node: <CheckCircle size={32} />, title: "Results" },
  { node: <Zap size={32} />, title: "Energy" },
  { node: <Target size={32} />, title: "Focus" },
];

const HomePage = () => {
  const rootRef = useRef(null);
  const threadPathRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const { language, t } = useLanguage();

  useGSAP(
    () => {
      if (shouldReduceMotion) return;

      const path = threadPathRef.current;
      if (path) {
        const length = path.getTotalLength();
        gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
        gsap.to(path, {
          strokeDashoffset: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: rootRef.current,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 1,
          },
        });
      }

      gsap.utils.toArray('[data-reveal]').forEach((element) => {
        gsap.fromTo(
          element,
          { y: 22, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: { trigger: element, start: 'top 82%', once: true },
          },
        );
      });
    },
    { scope: rootRef, dependencies: [shouldReduceMotion] },
  );

  return (
    <div className="home-page" ref={rootRef}>
      <HeroSection t={t} shouldReduceMotion={shouldReduceMotion} />

      <div className="page-content" style={{ position: 'relative' }}>
        <svg className="gold-thread" viewBox="0 0 100 720" preserveAspectRatio="none" aria-hidden="true">
          <path
            ref={threadPathRef}
            d="M50 4 C18 72 82 112 51 178 C21 242 76 282 50 348 C18 428 81 462 52 536 C34 584 40 642 68 716"
          />
        </svg>

      <div className="features-loop-container" style={{ padding: '3rem 0', background: 'var(--color-bg-main)', overflow: 'hidden', borderTop: '1px solid var(--color-hairline)', borderBottom: '1px solid var(--color-hairline)' }}>
        <LogoLoop
          logos={featureLogos}
          speed={120}
          direction="left"
          logoHeight={32}
          gap={60}
          hoverSpeed={0}
          scaleOnHover
          fadeOut
          fadeOutColor="#100700"
        />
      </div>

      <StorySection t={t} />
      <ProgramsSection t={t} />
      <WhyVioSection t={t} />
      <GallerySection t={t} />
      <MembershipSection t={t} language={language} />
      <ReviewsSection t={t} />
      <ContactSection t={t} />
      </div>
    </div>
  );
};

export default HomePage;
