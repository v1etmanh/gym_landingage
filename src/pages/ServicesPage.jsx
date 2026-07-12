import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Check, ArrowRight } from 'lucide-react';
import './ServicesPage.css';

const ProgressBar = ({ label, percentage }) => {
  const barRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            if (barRef.current) barRef.current.style.width = `${percentage}%`;
          }, 300);
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );
    if (barRef.current) observer.observe(barRef.current);
    return () => observer.disconnect();
  }, [percentage]);

  return (
    <div className="progress-wrapper">
      <div className="progress-header">
        <span className="progress-label">{label}</span>
        <span className="progress-value">+{percentage}%</span>
      </div>
      <div className="progress-track">
        <div ref={barRef} className="progress-fill"></div>
      </div>
    </div>
  );
};

const ServicesPage = () => {
  return (
    <div className="services-page">
      {/* Page Header */}
      <section className="page-header">
        <div className="page-header-bg">
          <img src="/landscape/Bản sao của KSP02444-HDR-Edit.jpg" alt="VIO Fitness Services" />
          <div className="page-header-overlay"></div>
        </div>
        <div className="container page-header-content">
          <h1>Dịch Vụ & Bảng Giá</h1>
          <p>Chọn gói tập phù hợp — Bắt đầu hành trình thay đổi</p>
        </div>
      </section>

      {/* Services Overview */}
      <section className="section services-overview">
        <div className="container">
          <div className="overview-grid">
            <div className="overview-text">
              <h2 className="section-title">Chương Trình Tập Luyện Toàn Diện</h2>
              <p>
                VIO FITNESS cung cấp đa dạng hình thức tập luyện từ gym tự do, lớp nhóm (Yoga, Group X, HIIT)
                đến huấn luyện cá nhân 1-1 với PT chuyên nghiệp. Mỗi gói tập đều bao gồm quyền tiếp cận
                toàn bộ không gian hiện đại và dịch vụ hỗ trợ chăm sóc hội viên.
              </p>
            </div>
            <div className="overview-image">
              <img src="/landscape/Bản sao của KSP02494-HDR-Edit.jpg" alt="Training" />
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="section pricing-section">
        <div className="container">
          <div className="pricing-grid">
            {/* Active Plan */}
            <div className="pricing-card glass-panel">
              <h3 className="plan-name">Active Plan</h3>
              <div className="plan-price">
                <span className="amount">3.000.000</span>
                <span className="currency">VNĐ</span>
                <span className="period">/ tháng</span>
              </div>
              <p className="plan-desc">Trải nghiệm không gian tập luyện chuẩn quốc tế.</p>
              <ul className="plan-features">
                <li><Check size={18} className="feature-icon" /> Không giới hạn thời gian tập</li>
                <li><Check size={18} className="feature-icon" /> Tham gia các lớp Yoga, Group X</li>
                <li><Check size={18} className="feature-icon" /> Tủ đồ cá nhân</li>
                <li><Check size={18} className="feature-icon" /> Nước uống miễn phí</li>
              </ul>
              <Link to="/contact" className="vio-btn vio-btn-secondary full-width">Đăng Ký Ngay</Link>
            </div>

            {/* Premium Plan */}
            <div className="pricing-card premium-card glass-panel">
              <div className="premium-badge">Khuyên Dùng</div>
              <h3 className="plan-name">Premium Plan</h3>
              <div className="plan-price">
                <span className="amount">5.000.000</span>
                <span className="currency">VNĐ</span>
                <span className="period">/ tháng</span>
              </div>
              <p className="plan-desc">Huấn luyện cá nhân 1-1, thiết kế lộ trình riêng biệt.</p>

              <div className="expected-results">
                <h4 className="results-title">Hiệu Quả Mong Đợi</h4>
                <ProgressBar label="Sức mạnh cơ bắp" percentage={45} />
                <ProgressBar label="Độ bền bỉ" percentage={30} />
                <ProgressBar label="Giảm mỡ" percentage={15} />
              </div>

              <ul className="plan-features">
                <li><Check size={18} className="feature-icon" /> PT kèm 1-1 (12 buổi/tháng)</li>
                <li><Check size={18} className="feature-icon" /> Lên thực đơn dinh dưỡng</li>
                <li><Check size={18} className="feature-icon" /> Đo Inbody hàng tuần</li>
                <li><Check size={18} className="feature-icon" /> Tất cả quyền lợi Active</li>
              </ul>
              <Link to="/contact" className="vio-btn vio-btn-primary full-width">Đăng Ký Premium</Link>
            </div>

            {/* VIP Plan */}
            <div className="pricing-card glass-panel">
              <h3 className="plan-name">VIP Plan</h3>
              <div className="plan-price">
                <span className="amount">10.000.000</span>
                <span className="currency">VNĐ</span>
                <span className="period">/ tháng</span>
              </div>
              <p className="plan-desc">Dịch vụ đặc quyền và trải nghiệm cao cấp nhất.</p>
              <ul className="plan-features">
                <li><Check size={18} className="feature-icon" /> PT kèm 1-1 không giới hạn</li>
                <li><Check size={18} className="feature-icon" /> Miễn phí thức uống & bữa ăn nhẹ</li>
                <li><Check size={18} className="feature-icon" /> Dịch vụ xông hơi, massage</li>
                <li><Check size={18} className="feature-icon" /> Tất cả quyền lợi Premium</li>
              </ul>
              <Link to="/contact" className="vio-btn vio-btn-secondary full-width">Đăng Ký VIP</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ServicesPage;
