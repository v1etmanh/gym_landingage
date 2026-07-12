import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink, MapPin, Phone, Dumbbell, Activity, Heart, Flame, Shield, Timer, Award, CheckCircle, Zap, Target } from 'lucide-react';
import LogoLoop from '../components/LogoLoop';
import { motion, useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { getMembershipPlans } from '../data/membershipPlans';
import { useLanguage } from '../i18n/useLanguage';
import './HomePage.css';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const MotionLink = motion.create(Link);
const heroImage = '/landscape/Bản sao của KSP02574-Edit.jpg';
const featureImage = '/landscape/Bản sao của KSP02624-HDR-Edit.jpg';
const googleMapEmbed = 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3833.7362513029293!2d108.22060427604329!3d16.07917068460181!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31421908d1e57315%3A0x11b76a5229896e5b!2sVIO%20FITNESS%20%26%20GYM%20DA%20NANG!5e0!3m2!1sen!2s!4v1783831729531!5m2!1sen!2s';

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

const statValues = ['15+', '1K+', '12+'];
const programImages = [
  '/landscape/Bản sao của KSP02434-HDR-Edit.jpg',
  '/landscape/Bản sao của KSP02459-HDR-Edit.jpg',
  '/landscape/Bản sao của KSP02494-HDR-Edit.jpg',
];

const gallery = [
  { src: '/landscape/Bản sao của KSP02414-HDR-Edit.jpg', alt: 'Strength training equipment at VIO FITNESS Da Nang' },
  { src: '/landscape/Bản sao của KSP02449-HDR-Edit.jpg', alt: 'Dark premium training floor at VIO FITNESS' },
  { src: '/landscape/Bản sao của KSP02434-HDR-Edit.jpg', alt: 'Personal training zone inside VIO FITNESS' },
  { src: '/landscape/Bản sao của KSP02459-HDR-Edit.jpg', alt: 'International fitness club equipment in Da Nang' },
];

const withTag = (plans, key, tag) => {
  const plan = plans.find((item) => item.key === key);
  return plan ? { ...plan, tag } : null;
};

const googleReviews = [
  {
    name: 'Tran Huynh Dai Nghia',
    quote: 'Clean, modern, well-equipped. Great atmosphere and a healthy drink bar after workouts.',
  },
  {
    name: 'Veronique Vysotkaya',
    quote: 'Clean, stylish, well-designed. New equipment, welcoming staff, and a sauna after workouts.',
  },
  {
    name: 'Maria Stadler',
    quote: 'Everything is new and clean. Friendly staff, cool AC, and protein shakes at the cafe.',
  },
];

const contactHref = [
  { href: 'https://www.facebook.com/viofitnessdanang/?locale=vi_VN', icon: ExternalLink },
  { href: 'tel:0961119495', icon: Phone },
  { href: 'https://maps.app.goo.gl/bMJE82942XTw4XA26', icon: MapPin },
];

const wordVariants = {
  hidden: { y: '110%', opacity: 0 },
  visible: (index) => ({
    y: 0,
    opacity: 1,
    transition: { duration: 0.72, delay: 0.16 + index * 0.08, ease: [0.22, 1, 0.36, 1] },
  }),
};

const MagneticLink = ({ children, className, to }) => {
  const shouldReduceMotion = useReducedMotion();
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

const HomePage = () => {
  const rootRef = useRef(null);
  const threadPathRef = useRef(null);
  const galleryTrackRef = useRef(null);
  const gallerySectionRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const { language, t } = useLanguage();
  const plans = getMembershipPlans(language);
  const featuredMemberships = [
    withTag(plans, '1-day', t.home.membershipTags[0]),
    withTag(plans, '1-month', t.home.membershipTags[1]),
    withTag(plans, '3-months', t.home.membershipTags[2]),
    withTag(plans, '12-months', t.home.membershipTags[3]),
  ].filter(Boolean);
  const programs = t.home.programs.map((program, index) => ({
    ...program,
    image: programImages[index],
  }));
  const stats = statValues.map((value, index) => ({
    value,
    label: t.home.stats[index],
  }));
  const contactLinks = contactHref.map((link, index) => ({
    ...link,
    label: t.home.contactLinks[index],
  }));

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
    { scope: rootRef, dependencies: [shouldReduceMotion] },
  );

  return (
    <div className="home-page" ref={rootRef}>
      <svg className="gold-thread" viewBox="0 0 100 720" preserveAspectRatio="none" aria-hidden="true">
        <path
          ref={threadPathRef}
          d="M50 4 C18 72 82 112 51 178 C21 242 76 282 50 348 C18 428 81 462 52 536 C34 584 40 642 68 716"
        />
      </svg>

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
              <MagneticLink to="/contact" className="vio-btn vio-btn-primary">
                <span>{t.home.book}</span>
                <ArrowRight size={18} />
              </MagneticLink>
              <MagneticLink to="/services" className="vio-btn vio-btn-secondary">
                <span>{t.home.viewMembership}</span>
              </MagneticLink>
            </motion.div>
          </motion.div>
        </div>
      </section>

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

      <section className="story-section section">
        <div className="container story-grid">
          <div className="section-kicker" data-reveal>BRAND STORY</div>
          <div className="story-copy" data-reveal>
            <h2>{t.home.storyTitle}</h2>
            <p>{t.home.storyText}</p>
            <div className="inline-stats" aria-label="VIO FITNESS highlights">
              {stats.map((stat) => (
                <span key={stat.label}>
                  <strong>{stat.value}</strong> {stat.label}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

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

      <section className="membership-section section">
        <div className="container">
          <div className="section-header-row" data-reveal>
            <span className="section-kicker">MEMBERSHIP</span>
            <h2 className="section-title">{t.home.membershipTitle}</h2>
            <p className="section-subtitle">{t.home.membershipSubtitle}</p>
          </div>

          <div className="membership-board">
            {featuredMemberships.map((plan) => (
              <Link
                to="/contact"
                className={`membership-card ${plan.featured ? 'featured' : ''}`}
                key={`${plan.category}-${plan.duration}`}
                data-reveal
              >
                <span className="membership-kicker">{plan.category}</span>
                <span className="membership-badge">{plan.tag}</span>
                <h3>{plan.duration}</h3>
                <div className="membership-price">
                  <span>{plan.price}</span>
                  <small>{plan.currency}</small>
                </div>
                <p>{plan.note}</p>
                <span className="membership-action">{t.home.talk} <ArrowRight size={16} /></span>
              </Link>
            ))}
          </div>

          <div className="membership-cta" data-reveal>
            <p>{t.home.membershipNeed}</p>
            <Link to="/services" className="vio-btn vio-btn-secondary">
              {t.home.membershipAll} <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <section className="reviews-section section">
        <div className="container">
          <div className="section-header-row" data-reveal>
            <span className="section-kicker">GOOGLE MAPS REVIEWS</span>
            <h2 className="section-title">{t.home.reviewsTitle}</h2>
            <p className="section-subtitle">{t.home.reviewsSubtitle}</p>
          </div>
          <div className="reviews-grid">
            {googleReviews.map((review) => (
              <article className="review-card" key={review.name} data-reveal>
                <div className="review-rating" aria-label="Five star review">★★★★★</div>
                <blockquote>“{review.quote}”</blockquote>
                <footer>{review.name}</footer>
              </article>
            ))}
          </div>
          <a
            className="map-review-link"
            href="https://maps.app.goo.gl/bMJE82942XTw4XA26"
            target="_blank"
            rel="noreferrer"
          >
            {t.home.reviewLink} <ArrowRight size={16} />
          </a>
        </div>
      </section>

      <section className="final-contact-section section">
        <div className="container final-contact-grid">
          <div className="final-contact-copy" data-reveal>
            <span className="section-kicker">CONTACT</span>
            <h2 className="section-title">{t.home.contactTitle}</h2>
            <p>15 Trần Phú - 02 Nguyễn Du, Hải Châu, Đà Nẵng</p>
            <div className="final-contact-links">
              {contactLinks.map(({ label, href, icon: Icon }) => (
                <a href={href} key={label} target={href.startsWith('http') ? '_blank' : undefined} rel={href.startsWith('http') ? 'noreferrer' : undefined}>
                  <Icon size={16} />
                  {label}
                </a>
              ))}
            </div>
          </div>
          <div className="final-map" data-reveal>
            <iframe
              src={googleMapEmbed}
              title="VIO FITNESS & GYM DA NANG Google Maps location"
              width="600"
              height="450"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
