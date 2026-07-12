import React from 'react';
import { Send, MapPin, Phone, Mail, Clock } from 'lucide-react';
import './ContactPage.css';

const ContactPage = () => {
  return (
    <div className="contact-page">
      {/* Page Header */}
      <section className="page-header">
        <div className="page-header-bg">
          <img src="/landscape/Bản sao của KSP02574-Edit.jpg" alt="Contact VIO" />
          <div className="page-header-overlay"></div>
        </div>
        <div className="container page-header-content">
          <h1>Liên Hệ</h1>
          <p>Kết nối với VIO FITNESS — Chúng tôi luôn sẵn sàng hỗ trợ bạn</p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="section contact-main-section">
        <div className="container contact-grid">
          {/* Contact Info */}
          <div className="contact-info-side">
            <h2 className="section-title">Thông Tin Liên Hệ</h2>
            <p className="contact-intro">
              Bạn có câu hỏi hoặc muốn tư vấn về các gói tập? Hãy để lại thông tin,
              đội ngũ VIO sẽ liên hệ với bạn trong thời gian sớm nhất.
            </p>

            <div className="info-boxes">
              <div className="info-box">
                <MapPin size={24} className="info-icon" />
                <div>
                  <h4>Địa Chỉ</h4>
                  <p>Tầng 3, Tòa nhà ABC, 123 Lê Duẩn, Hải Châu, Đà Nẵng</p>
                </div>
              </div>

              <div className="info-box">
                <Phone size={24} className="info-icon" />
                <div>
                  <h4>Hotline</h4>
                  <p>090 123 4567</p>
                </div>
              </div>

              <div className="info-box">
                <Mail size={24} className="info-icon" />
                <div>
                  <h4>Email</h4>
                  <p>hello@viofitness.vn</p>
                </div>
              </div>

              <div className="info-box">
                <Clock size={24} className="info-icon" />
                <div>
                  <h4>Giờ Hoạt Động</h4>
                  <p>05:30 — 22:00 (Thứ 2 — Chủ Nhật)</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="contact-form-side">
            <form className="contact-form glass-panel" onSubmit={(e) => e.preventDefault()}>
              <h3 className="form-title">Gửi Thông Tin Tư Vấn</h3>
              <div className="form-row">
                <div className="form-group">
                  <label>Họ và Tên</label>
                  <input type="text" placeholder="Nhập họ và tên..." />
                </div>
                <div className="form-group">
                  <label>Số Điện Thoại</label>
                  <input type="tel" placeholder="Nhập số điện thoại..." />
                </div>
              </div>
              <div className="form-group">
                <label>Email (Không bắt buộc)</label>
                <input type="email" placeholder="Nhập email..." />
              </div>
              <div className="form-group">
                <label>Mục Tiêu Tập Luyện</label>
                <select>
                  <option>Giảm mỡ, tăng cơ</option>
                  <option>Cải thiện sức khỏe</option>
                  <option>Tập luyện thi đấu</option>
                  <option>Khác</option>
                </select>
              </div>
              <div className="form-group">
                <label>Nội Dung</label>
                <textarea rows="4" placeholder="Bạn cần tư vấn thêm về vấn đề gì?"></textarea>
              </div>
              <button type="submit" className="vio-btn vio-btn-primary full-width">
                <span>Gửi Thông Tin</span>
                <Send size={18} />
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="map-section">
        <div className="container">
          <h2 className="section-title text-center">Vị Trí Phòng Tập</h2>
          <p className="section-subtitle text-center">Trung tâm Quận Hải Châu — TP. Đà Nẵng</p>
          <div className="map-embed">
            <div className="map-placeholder">
              <MapPin size={48} className="map-marker" />
              <h3>Google Maps</h3>
              <p>Tích hợp bản đồ tại đây</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
