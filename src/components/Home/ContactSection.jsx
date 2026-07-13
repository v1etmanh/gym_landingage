import React from 'react';
import { ExternalLink, Phone, MapPin } from 'lucide-react';

const googleMapEmbed = 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3833.7362513029293!2d108.22060427604329!3d16.07917068460181!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31421908d1e57315%3A0x11b76a5229896e5b!2sVIO%20FITNESS%20%26%20GYM%20DA%20NANG!5e0!3m2!1sen!2s!4v1783831729531!5m2!1sen!2s';

const contactHref = [
  { href: 'https://www.facebook.com/viofitnessdanang/?locale=vi_VN', icon: ExternalLink },
  { href: 'tel:0961119495', icon: Phone },
  { href: 'https://maps.app.goo.gl/bMJE82942XTw4XA26', icon: MapPin },
];

const ContactSection = ({ t }) => {
  const contactLinks = contactHref.map((link, index) => ({
    ...link,
    label: t.home.contactLinks[index],
  }));

  return (
    <section className="final-contact-section section">
      <div className="container final-contact-grid">
        <div className="final-contact-copy" data-reveal>
          <span className="section-kicker">CONTACT</span>
          <h2 className="section-title">{t.home.contactTitle}</h2>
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
  );
};

export default ContactSection;
