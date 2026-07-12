import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '../../i18n/useLanguage';
import './Navbar.css';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { language, setLanguage, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  const LanguageToggle = ({ className = '' }) => (
    <div className={`language-toggle ${className}`} aria-label="Language selector">
      {['en', 'vi'].map((code) => (
        <button
          type="button"
          key={code}
          className={language === code ? 'active' : ''}
          onClick={() => setLanguage(code)}
          aria-pressed={language === code}
        >
          {code === 'en' ? 'EN' : 'VN'}
        </button>
      ))}
    </div>
  );

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container navbar-container">
        <Link to="/" className="logo">
          <img src="/expected_output/logo.png" alt="VIO FITNESS" className="logo-img" />
        </Link>

        <div className={`nav-links ${mobileMenuOpen ? 'active' : ''}`}>
          {t.nav.links.map((link) => (
            <Link
              key={link.name}
              to={link.to}
              className={`nav-link ${location.pathname === link.to ? 'nav-active' : ''}`}
            >
              {link.name}
            </Link>
          ))}
          <LanguageToggle className="mobile-language-toggle" />
          <div className="mobile-cta">
            <Link to="/contact" className="vio-btn vio-btn-primary">{t.nav.cta}</Link>
          </div>
        </div>

        <div className="navbar-actions">
          <LanguageToggle className="desktop-language-toggle" />
          <div className="desktop-cta">
            <Link to="/contact" className="vio-btn vio-btn-primary">{t.nav.cta}</Link>
          </div>
        </div>

        <button
          className="mobile-toggle"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
