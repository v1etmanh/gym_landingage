import React from 'react';
import { Link } from 'react-router-dom';
import { Link as LinkIcon, Camera, Play, MapPin, Phone, Mail } from 'lucide-react';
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
            <a href="#" className="social-link"><LinkIcon size={20} /></a>
            <a href="#" className="social-link"><Camera size={20} /></a>
            <a href="#" className="social-link"><Play size={20} /></a>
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
              <span>Quận Hải Châu, TP. Đà Nẵng</span>
            </li>
            <li>
              <Phone size={18} className="contact-icon" />
              <span>090 123 4567</span>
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
