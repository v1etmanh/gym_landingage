import React from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, MapPin, Phone, Mail } from 'lucide-react';
import { useLanguage } from '../../i18n/useLanguage';
import './Footer.css';

const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-brand">
          <Link to="/">
            <img src="/expected_output/logo.png" alt="VIO FITNESS" className="footer-logo" />
          </Link>
          <p className="footer-desc">
            {t.footer.description}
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
          <h4 className="footer-title">{t.footer.explore}</h4>
          <ul>
            {t.nav.links.slice(1).map((link) => (
              <li key={link.to}><Link to={link.to}>{link.name}</Link></li>
            ))}
          </ul>
        </div>

        <div className="footer-contact">
          <h4 className="footer-title">{t.footer.contact}</h4>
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
          <p>&copy; {new Date().getFullYear()} VIO FITNESS. {t.footer.rights}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
