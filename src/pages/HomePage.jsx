import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Play } from 'lucide-react';
import './HomePage.css';

/* ── Counter Component ── */
const Counter = ({ target, suffix = '' }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          let start = 0;
          const increment = target / 100;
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

/* ── HomePage ── */
const HomePage = () => {
  const heroRef = useRef(null);
  const [videoPlaying, setVideoPlaying] = useState(false);
  const mediaVideoRef = useRef(null);

  useEffect(() => {
    const t = setTimeout(() => {
      if (heroRef.current) heroRef.current.classList.add('active');
    }, 200);
    return () => clearTimeout(t);
  }, []);

  const handlePlayVideo = () => {
    if (mediaVideoRef.current) {
      if (videoPlaying) {
        mediaVideoRef.current.pause();
      } else {
        mediaVideoRef.current.play();
      }
      setVideoPlaying(!videoPlaying);
    }
  };

  return (
    <div className="home-page">

      {/* ════════ SECTION 1 — HERO ════════ */}
      <section className="hero-section">
        <div className="hero-bg">
          <video className="hero-video" autoPlay muted loop playsInline>
            <source src="/space_review_video/SOURCE RAW VIDEO KHÔNG GIAN/Bản sao của C0996.MP4" type="video/mp4" />
          </video>
          <div className="hero-overlay"></div>
        </div>

        {/* Decorative vertical text */}
        <div className="hero-vertical-text">VIO FITNESS</div>

        <div className="container hero-container">
          <div className="hero-content" ref={heroRef}>
            <img src="/expected_output/logo.png" alt="VIO FITNESS" className="hero-logo" />
            <span className="hero-badge">Premium Fitness Club — Đà Nẵng</span>
            <h1 className="hero-title">
              Train Harder,<br />
              <span className="text-gradient">Get Stronger.</span>
            </h1>
            <p className="hero-desc">
              Không gian tập luyện hiện đại mang tinh thần quốc tế tại trung tâm Đà Nẵng.
              Đồng hành cùng cộng đồng hướng đến phiên bản khỏe mạnh hơn mỗi ngày.
            </p>
            <div className="hero-actions">
              <Link to="/services" className="vio-btn vio-btn-primary">
                <span>Khám Phá Ngay</span>
                <ArrowRight size={18} />
              </Link>
              <Link to="/about" className="vio-btn vio-btn-secondary">
                Về Chúng Tôi
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ════════ SECTION 2 — BRAND HIGHLIGHTS ════════ */}
      <section className="highlights-strip">
        <div className="container highlights-grid">
          <div className="highlight-stat">
            <Counter target={15} suffix="+" />
            <span className="highlight-label">Năm Kinh Nghiệm</span>
          </div>
          <div className="highlight-divider"></div>
          <div className="highlight-stat">
            <Counter target={1000} suffix="+" />
            <span className="highlight-label">Hội Viên Tích Cực</span>
          </div>
          <div className="highlight-divider"></div>
          <div className="highlight-stat">
            <Counter target={50} suffix="+" />
            <span className="highlight-label">Lớp Tập Mỗi Tuần</span>
          </div>
        </div>
      </section>

      {/* ════════ SECTION 3 — MIXED MEDIA GRID ════════ */}
      <section className="section media-section">
        <div className="container">
          <div className="section-header-row">
            <h2 className="section-title">Không Gian VIO</h2>
            <div className="title-underline"></div>
            <p className="section-subtitle">Cơ sở vật chất và không gian tập luyện đẳng cấp quốc tế</p>
          </div>

          <div className="media-grid">
            {/* Large Video Card */}
            <div className="media-card media-video-card" onClick={handlePlayVideo}>
              <video
                ref={mediaVideoRef}
                className="media-video"
                muted
                loop
                playsInline
                preload="metadata"
              >
                <source src="/space_review_video/SOURCE RAW VIDEO KHÔNG GIAN/Bản sao của C0997.MP4" type="video/mp4" />
              </video>
              <div className={`media-play-overlay ${videoPlaying ? 'playing' : ''}`}>
                <div className="play-btn">
                  <Play size={32} fill="white" />
                </div>
                <span className="play-text">Xem Video Tour</span>
              </div>
            </div>

            {/* Stacked Images */}
            <div className="media-images-stack">
              <div className="media-card media-image-card">
                <img src="/landscape/Bản sao của KSP02414-HDR-Edit.jpg" alt="VIO Gym Equipment" loading="lazy" />
              </div>
              <div className="media-card media-image-card">
                <img src="/landscape/Bản sao của KSP02449-HDR-Edit.jpg" alt="VIO Gym Interior" loading="lazy" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ════════ SECTION 4 — SERVICES PREVIEW ════════ */}
      <section className="section services-preview-section">
        <div className="container">
          <div className="section-header-row">
            <h2 className="section-title">Gói Tập Luyện</h2>
            <div className="title-underline"></div>
            <p className="section-subtitle">Chọn gói phù hợp với mục tiêu của bạn</p>
          </div>

          <div className="services-preview-grid">
            <Link to="/services" className="service-preview-card">
              <img src="/landscape/Bản sao của KSP02434-HDR-Edit.jpg" alt="Active Plan" loading="lazy" />
              <div className="service-preview-overlay">
                <span className="service-tier">Active Plan</span>
                <span className="service-price">3.000.000 VNĐ<small>/tháng</small></span>
                <span className="service-link">
                  Xem Chi Tiết <ArrowRight size={16} />
                </span>
              </div>
            </Link>

            <Link to="/services" className="service-preview-card featured">
              <img src="/landscape/Bản sao của KSP02459-HDR-Edit.jpg" alt="Premium Plan" loading="lazy" />
              <div className="service-preview-overlay">
                <span className="service-badge">Khuyên Dùng</span>
                <span className="service-tier">Premium Plan</span>
                <span className="service-price">5.000.000 VNĐ<small>/tháng</small></span>
                <span className="service-link">
                  Xem Chi Tiết <ArrowRight size={16} />
                </span>
              </div>
            </Link>

            <Link to="/services" className="service-preview-card">
              <img src="/landscape/Bản sao của KSP02494-HDR-Edit.jpg" alt="VIP Plan" loading="lazy" />
              <div className="service-preview-overlay">
                <span className="service-tier">VIP Plan</span>
                <span className="service-price">10.000.000 VNĐ<small>/tháng</small></span>
                <span className="service-link">
                  Xem Chi Tiết <ArrowRight size={16} />
                </span>
              </div>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
