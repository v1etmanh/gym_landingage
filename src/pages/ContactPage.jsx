import React from 'react';
import { Send, MapPin, Phone, Mail, Clock } from 'lucide-react';
import { useLanguage } from '../i18n/useLanguage';
import './ContactPage.css';

const ContactPage = () => {
  const { t } = useLanguage();

  return (
    <div className="contact-page">
      {/* Page Header */}
      <section className="page-header">
        <div className="page-header-bg">
          <img src="/landscape/Bản sao của KSP02574-Edit.jpg" alt="Contact VIO" />
          <div className="page-header-overlay"></div>
        </div>
        <div className="container page-header-content">
          <h1>{t.contact.title}</h1>
          <p>{t.contact.subtitle}</p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="section contact-main-section">
        <div className="container contact-grid">
          {/* Contact Info */}
          <div className="contact-info-side">
            <h2 className="section-title">{t.contact.infoTitle}</h2>
            <p className="contact-intro">
              {t.contact.intro}
            </p>

            <div className="info-boxes">
              <div className="info-box">
                <MapPin size={24} className="info-icon" />
                <div>
                  <h4>{t.contact.address}</h4>
                  <p>15 Trần Phú - 02 Nguyễn Du, Hải Châu, Đà Nẵng</p>
                </div>
              </div>

              <div className="info-box">
                <Phone size={24} className="info-icon" />
                <div>
                  <h4>Hotline</h4>
                  <p><a href="tel:0961119495">0961119495</a></p>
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
                  <h4>{t.contact.hours}</h4>
                  <p>{t.contact.hoursValue}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="contact-form-side">
            <form className="contact-form glass-panel" onSubmit={(e) => e.preventDefault()}>
              <h3 className="form-title">{t.contact.formTitle}</h3>
              <div className="form-row">
                <div className="form-group">
                  <label>{t.contact.fullName}</label>
                  <input type="text" placeholder={t.contact.fullNamePlaceholder} />
                </div>
                <div className="form-group">
                  <label>{t.contact.phone}</label>
                  <input type="tel" placeholder={t.contact.phonePlaceholder} />
                </div>
              </div>
              <div className="form-group">
                <label>{t.contact.email}</label>
                <input type="email" placeholder={t.contact.emailPlaceholder} />
              </div>
              <div className="form-group">
                <label>{t.contact.goal}</label>
                <select>
                  {t.contact.options.map((option) => (
                    <option key={option}>{option}</option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label>{t.contact.message}</label>
                <textarea rows="4" placeholder={t.contact.messagePlaceholder}></textarea>
              </div>
              <button type="submit" className="vio-btn vio-btn-primary full-width">
                <span>{t.contact.submit}</span>
                <Send size={18} />
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="map-section">
        <div className="container">
          <h2 className="section-title text-center">{t.contact.mapTitle}</h2>
          <p className="section-subtitle text-center">15 Trần Phú - 02 Nguyễn Du, Hải Châu, Đà Nẵng</p>
          <div className="map-embed">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3833.7362513029293!2d108.22060427604329!3d16.07917068460181!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31421908d1e57315%3A0x11b76a5229896e5b!2sVIO%20FITNESS%20%26%20GYM%20DA%20NANG!5e0!3m2!1sen!2s!4v1783831729531!5m2!1sen!2s"
              title="VIO FITNESS & GYM DA NANG Google Maps location"
              width="600"
              height="450"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>
          <a className="map-directions-link" href="https://maps.app.goo.gl/bMJE82942XTw4XA26" target="_blank" rel="noreferrer">
            {t.contact.directions}
          </a>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
