import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink, MapPin, Phone } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import './HomePage.css';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const MotionLink = motion.create(Link);
const heroImage = '/landscape/Bản sao của KSP02574-Edit.jpg';
const featureImage = '/landscape/Bản sao của KSP02624-HDR-Edit.jpg';
const googleMapEmbed = 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3833.7362513029293!2d108.22060427604329!3d16.07917068460181!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31421908d1e57315%3A0x11b76a5229896e5b!2sVIO%20FITNESS%20%26%20GYM%20DA%20NANG!5e0!3m2!1sen!2s!4v1783831729531!5m2!1sen!2s';

const heroWords = ['Train', 'together.', 'Belong', 'together.'];

const stats = [
  { value: '15+', label: 'years' },
  { value: '1K+', label: 'members' },
  { value: '12+', label: 'nationalities' },
];

const programs = [
  {
    title: 'Personal Training',
    label: 'PROGRAM 01',
    image: '/landscape/Bản sao của KSP02434-HDR-Edit.jpg',
    text: 'Posture. Strength. Progress.',
  },
  {
    title: 'Strength Floor',
    label: 'PROGRAM 02',
    image: '/landscape/Bản sao của KSP02459-HDR-Edit.jpg',
    text: 'Focused lifting. No noise.',
  },
  {
    title: 'Group Conditioning',
    label: 'PROGRAM 03',
    image: '/landscape/Bản sao của KSP02494-HDR-Edit.jpg',
    text: 'Small groups. Clear rhythm.',
  },
];

const gallery = [
  { src: '/landscape/Bản sao của KSP02414-HDR-Edit.jpg', alt: 'Strength training equipment at VIO FITNESS Da Nang' },
  { src: '/landscape/Bản sao của KSP02449-HDR-Edit.jpg', alt: 'Dark premium training floor at VIO FITNESS' },
  { src: '/landscape/Bản sao của KSP02434-HDR-Edit.jpg', alt: 'Personal training zone inside VIO FITNESS' },
  { src: '/landscape/Bản sao của KSP02459-HDR-Edit.jpg', alt: 'International fitness club equipment in Da Nang' },
];

const memberships = [
  { name: 'Active', price: '3.000.000', note: 'Solo access.' },
  { name: 'Premium', price: '5.000.000', note: 'Guided progress.', featured: true },
  { name: 'Private', price: '10.000.000', note: 'Focused coaching.' },
];

const dayPassCurrencies = [
  { currency: 'VND', amount: '25.000 VND' },
  { currency: 'USD', amount: '1 USD' },
  { currency: 'KRW', amount: '1.000 KRW+' },
  { currency: 'EUR', amount: '1 EUR' },
  { currency: 'RUB', amount: '100 RUB' },
];

const paymentMethods = ['Tiền mặt', 'Thẻ tín dụng', 'Apple Pay', 'PayPal', 'Chuyển khoản ngân hàng'];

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

const contactLinks = [
  { label: 'Facebook', href: 'https://www.facebook.com/viofitnessdanang/?locale=vi_VN', icon: ExternalLink },
  { label: 'Call 0961119495', href: 'tel:0961119495', icon: Phone },
  { label: 'Google Maps', href: 'https://maps.app.goo.gl/bMJE82942XTw4XA26', icon: MapPin },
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
              Premium Fitness Club. Đà Nẵng.
            </motion.span>
            <h1 className="hero-title" aria-label="Train together. Belong together.">
              {heroWords.map((word, index) => (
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
              Private-club energy. International training. Central Da Nang.
            </motion.p>
            <motion.div
              className="hero-actions"
              initial={shouldReduceMotion ? false : { y: 18, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.75, delay: 0.82, ease: [0.22, 1, 0.36, 1] }}
            >
              <MagneticLink to="/contact" className="vio-btn vio-btn-primary">
                <span>Đặt lịch tham quan</span>
                <ArrowRight size={18} />
              </MagneticLink>
              <MagneticLink to="/services" className="vio-btn vio-btn-secondary">
                <span>View membership</span>
              </MagneticLink>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section className="story-section section">
        <div className="container story-grid">
          <div className="section-kicker" data-reveal>BRAND STORY</div>
          <div className="story-copy" data-reveal>
            <h2>Nơi phong độ quốc tế bắt đầu.</h2>
            <p>Không gian tập luyện như một private club. Ít ồn ào. Nhiều tiêu chuẩn.</p>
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
            <h2 className="section-title">Train with precision.</h2>
            <p className="section-subtitle">PT. Strength. Group. HIIT.</p>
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
            <h2 className="section-title">Clean space. Serious equipment.</h2>
            <p>Dark floor. New machines. Sauna. Cafe. Everything has a reason.</p>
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
          <h2 className="section-title">Walk the floor.</h2>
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
            <h2 className="section-title">Choose commitment.</h2>
            <p className="section-subtitle">One visit or full routine.</p>
          </div>

          <div className="day-pass-panel" data-reveal>
            <div>
              <span className="section-kicker">DROP-IN ACCESS</span>
              <h3>1 buổi lẻ.</h3>
              <p>Quick access for travelers. Simple payment at the desk.</p>
            </div>
            <div className="currency-grid" aria-label="Single visit price in multiple currencies">
              {dayPassCurrencies.map((item) => (
                <div className="currency-cell" key={item.currency}>
                  <span>{item.currency}</span>
                  <strong>{item.amount}</strong>
                </div>
              ))}
            </div>
            <div className="payment-note">
              <span>Hỗ trợ nhiều phương thức thanh toán:</span>
              <div>
                {paymentMethods.map((method) => (
                  <em key={method}>{method}</em>
                ))}
              </div>
            </div>
          </div>

          <div className="membership-grid">
            {memberships.map((plan) => (
              <Link to="/contact" className={`membership-card ${plan.featured ? 'featured' : ''}`} key={plan.name} data-reveal>
                {plan.featured && <span className="membership-badge">Recommended</span>}
                <h3>{plan.name}</h3>
                <p>{plan.note}</p>
                <div className="membership-price">
                  <span>{plan.price}</span>
                  <small>VND / tháng</small>
                </div>
                <span className="membership-action">Book a walkthrough <ArrowRight size={16} /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="reviews-section section">
        <div className="container">
          <div className="section-header-row" data-reveal>
            <span className="section-kicker">GOOGLE MAPS REVIEWS</span>
            <h2 className="section-title">What members notice.</h2>
            <p className="section-subtitle">Clean. New. Welcoming.</p>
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
            View VIO FITNESS on Google Maps <ArrowRight size={16} />
          </a>
        </div>
      </section>

      <section className="final-contact-section section">
        <div className="container final-contact-grid">
          <div className="final-contact-copy" data-reveal>
            <span className="section-kicker">CONTACT</span>
            <h2 className="section-title">Visit VIO.</h2>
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
