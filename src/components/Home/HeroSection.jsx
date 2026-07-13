import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const MotionLink = motion.create(Link);
const heroImage = '/landscape/Bản sao của KSP02574-Edit.jpg';

const wordVariants = {
  hidden: { y: '110%', opacity: 0 },
  visible: (index) => ({
    y: 0,
    opacity: 1,
    transition: { duration: 0.72, delay: 0.16 + index * 0.08, ease: [0.22, 1, 0.36, 1] },
  }),
};

const MagneticLink = ({ children, className, to, shouldReduceMotion }) => {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handlePointerMove = (event) => {
    if (shouldReduceMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    setPosition({
      x: (event.clientX - rect.left - rect.width / 2) * 0.18,
      y: (event.clientY - rect.top - rect.height / 2) * 0.18,
    });
  };

  return (
    <MotionLink
      to={to}
      className={className}
      animate={position}
      transition={{ duration: 0.24, ease: 'easeOut' }}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setPosition({ x: 0, y: 0 })}
    >
      {children}
    </MotionLink>
  );
};

const HeroSection = ({ t, shouldReduceMotion }) => {
  return (
    <section className="hero-section">
      <div className="hero-bg" aria-hidden="true">
        <motion.img
          className="hero-video hero-image"
          src={heroImage}
          alt="VIO FITNESS premium gym interior in Da Nang"
          initial={shouldReduceMotion ? false : { clipPath: 'inset(0 0 100% 0)' }}
          animate={shouldReduceMotion ? undefined : { clipPath: 'inset(0 0 0% 0)' }}
          transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
        />
        <div className="hero-overlay" />
      </div>

      <div className="hero-vertical-text">VIO FITNESS DA NANG</div>

      <div className="container hero-container">
        <motion.div
          className="hero-content"
          initial={shouldReduceMotion ? false : 'hidden'}
          animate="visible"
        >
          <motion.div
            className="hero-mark"
            initial={shouldReduceMotion ? false : { opacity: 0, pathLength: 0 }}
            animate={{ opacity: 1, pathLength: 1 }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
          >
            <svg viewBox="0 0 64 64" aria-hidden="true">
              <path d="M9 8 L28 56 L36 56 L55 8" />
              <path d="M25 8 L32 29 L39 8" />
            </svg>
            <span>VIO FITNESS</span>
          </motion.div>
          <motion.span className="hero-badge" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35 }}>
            {t.home.heroBadge}
          </motion.span>
          <h1 className="hero-title" aria-label={t.home.heroLabel}>
            {t.home.heroWords.map((word, index) => (
              <span className="hero-word-shell" key={`${word}-${index}`}>
                <motion.span custom={index} variants={wordVariants} className="hero-word">
                  {word}
                </motion.span>
              </span>
            ))}
          </h1>
          <motion.p
            className="hero-desc"
            initial={shouldReduceMotion ? false : { y: 18, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.75, delay: 0.68, ease: [0.22, 1, 0.36, 1] }}
          >
            {t.home.heroDesc}
          </motion.p>
          <motion.div
            className="hero-actions"
            initial={shouldReduceMotion ? false : { y: 18, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.75, delay: 0.82, ease: [0.22, 1, 0.36, 1] }}
          >
            <MagneticLink to="/contact" className="vio-btn vio-btn-primary" shouldReduceMotion={shouldReduceMotion}>
              <span>{t.home.book}</span>
              <ArrowRight size={18} />
            </MagneticLink>
            <MagneticLink to="/services" className="vio-btn vio-btn-secondary" shouldReduceMotion={shouldReduceMotion}>
              <span>{t.home.viewMembership}</span>
            </MagneticLink>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
