import React from 'react';
import './Button.css';

const Button = ({ children, variant = 'primary', icon, onClick, className = '' }) => {
  return (
    <button className={`vio-btn vio-btn-${variant} ${className}`} onClick={onClick}>
      <span>{children}</span>
      {icon && <span className="vio-btn-icon">{icon}</span>}
    </button>
  );
};

export default Button;
