import React from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, MapPin, Phone, Mail } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-brand">
          <Link to="/">
            <img src="/expected_output/logo.png" alt="VIO FITNESS" className="footer-logo" />
          </Link>
          <p className="footer-desc">
            Không gian tập luyện hiện đại mang tinh thần quốc tế tại trung tâm Đà Nẵng.
            Kết nối cộng đồng thông qua sức khỏe và phong cách sống năng động.
          </p>
          <div className="social-links">
            <a href="https://www.facebook.com/viofitnessdanang/?locale=vi_VN" className="social-link" target="_blank" rel="noreferrer">
              <ExternalLink size={16} /> Facebook
            </a>
            <a href="https://maps.app.goo.gl/bMJE82942XTw4XA26" className="social-link" target="_blank" rel="noreferrer">
              <MapPin size={16} /> Google Maps
            </a>
          </div>
        </div>

        <div className="footer-links">
          <h4 className="footer-title">Khám Phá</h4>
          <ul>
            <li><Link to="/about">Về Chúng Tôi</Link></li>
            <li><Link to="/services">Dịch Vụ & Giá</Link></li>
            <li><Link to="/knowledge">Kiến Thức Tập Luyện</Link></li>
            <li><Link to="/contact">Liên Hệ</Link></li>
          </ul>
        </div>

        <div className="footer-contact">
          <h4 className="footer-title">Liên Hệ</h4>
          <ul>
            <li>
              <MapPin size={18} className="contact-icon" />
              <span>15 Trần Phú - 02 Nguyễn Du, Hải Châu, Đà Nẵng</span>
            </li>
            <li>
              <Phone size={18} className="contact-icon" />
              <a href="tel:0961119495">0961119495</a>
            </li>
            <li>
              <Mail size={18} className="contact-icon" />
              <span>hello@viofitness.vn</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container">
          <p>&copy; {new Date().getFullYear()} VIO FITNESS. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
