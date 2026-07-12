import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { membershipPlans } from '../data/membershipPlans';
import './ServicesPage.css';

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
          <div className="pricing-head" data-reveal>
            <span className="section-kicker">MEMBERSHIP</span>
            <h2 className="section-title">Full price list.</h2>
            <p className="section-subtitle">All packages. Clear and direct.</p>
          </div>

          <div className="pricing-grid">
            {membershipPlans.map((plan) => (
              <article className={`pricing-card ${plan.featured ? 'premium-card' : ''}`} key={`${plan.category}-${plan.duration}`} data-reveal>
                <span className="plan-kicker">{plan.category}</span>
                {plan.featured && <div className="premium-badge">Popular</div>}
                <h3 className="plan-name">{plan.duration}</h3>
                <div className="plan-price">
                  <span className="amount">{plan.price}</span>
                  <span className="currency">{plan.currency}</span>
                </div>
                <p className="plan-desc">{plan.note}</p>
                {plan.features && (
                  <ul className="plan-features">
                    {plan.features.map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>
                )}
                <Link to="/contact" className="vio-btn vio-btn-secondary full-width">
                  Enquire now <ArrowRight size={16} />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ServicesPage;
