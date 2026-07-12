import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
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
          <h1>Về Chúng Tôi</h1>
          <p>Câu chuyện VIO FITNESS — Tinh thần quốc tế tại Đà Nẵng</p>
        </div>
      </section>

      {/* Story Section */}
      <section className="section story-section">
        <div className="container story-grid">
          <div className="story-text">
            <h2 className="section-title">Không Chỉ Là Nơi Tập Luyện</h2>
            <p>
              VIO FITNESS là không gian tập luyện hiện đại mang tinh thần quốc tế
              tại trung tâm Đà Nẵng, nơi người Việt và người nước ngoài cùng kết nối
              thông qua sức khỏe và phong cách sống năng động.
            </p>
            <p>
              Tại VIO, mỗi hội viên không chỉ tìm thấy một nơi để rèn luyện thể chất,
              mà còn cảm nhận được sự đồng hành, gắn kết và thuộc về một cộng đồng
              cùng hướng đến phiên bản khỏe mạnh hơn mỗi ngày.
            </p>
            <p>
              Bộ nhận diện thương hiệu VIO FITNESS được phát triển theo phong cách
              hiện đại, sang trọng và năng lượng, thể hiện tinh thần chuyển động
              và không ngừng tiến về phía trước.
            </p>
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
            <span className="stat-label">Năm Kinh Nghiệm</span>
          </div>
          <div className="stat-card">
            <Counter target={1000} suffix="+" />
            <span className="stat-label">Hội Viên Tích Cực</span>
          </div>
          <div className="stat-card">
            <Counter target={20} suffix="+" />
            <span className="stat-label">Huấn Luyện Viên</span>
          </div>
          <div className="stat-card">
            <Counter target={50} suffix="+" />
            <span className="stat-label">Lớp Tập Mỗi Tuần</span>
          </div>
        </div>
      </section>

      {/* Video Tour Section */}
      <section className="section video-tour-section">
        <div className="container">
          <h2 className="section-title text-center">Khám Phá Không Gian VIO</h2>
          <p className="section-subtitle text-center">Video review phòng tập — cảm nhận không gian thực tế</p>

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
                  Trình duyệt không hỗ trợ video.
                </video>
                <div className="video-tour-label">
                  Không gian VIO #{index + 1}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Image Gallery */}
      <section className="section gallery-section">
        <div className="container">
          <h2 className="section-title text-center">Hình Ảnh Không Gian</h2>
          <p className="section-subtitle text-center">Cơ sở vật chất và trang thiết bị hiện đại</p>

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
          <h2>Trải Nghiệm Ngay Hôm Nay</h2>
          <p>Đặt lịch tham quan phòng tập hoặc nhận buổi tập thử miễn phí.</p>
          <Link to="/contact" className="vio-btn vio-btn-primary">
            <span>Liên Hệ Tư Vấn</span>
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
