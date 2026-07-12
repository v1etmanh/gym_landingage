import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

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

  const navLinks = [
    { name: 'Trang Chủ', to: '/' },
    { name: 'Về Chúng Tôi', to: '/about' },
    { name: 'Dịch Vụ & Giá', to: '/services' },
    { name: 'Kiến Thức', to: '/knowledge' },
    { name: 'Liên Hệ', to: '/contact' },
  ];

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container navbar-container">
        <Link to="/" className="logo">
          <img src="/expected_output/logo.png" alt="VIO FITNESS" className="logo-img" />
        </Link>

        <div className={`nav-links ${mobileMenuOpen ? 'active' : ''}`}>
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.to}
              className={`nav-link ${location.pathname === link.to ? 'nav-active' : ''}`}
            >
              {link.name}
            </Link>
          ))}
          <div className="mobile-cta">
            <Link to="/contact" className="vio-btn vio-btn-primary">Đặt lịch tham quan</Link>
          </div>
        </div>

        <div className="desktop-cta">
          <Link to="/contact" className="vio-btn vio-btn-primary">Đặt lịch tham quan</Link>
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
