import React, { useState } from 'react';
import './Header.css';

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { label: 'Why GoKwik', href: '#', hasDropdown: true },
    { label: 'Products', href: '#', hasDropdown: true },
    { label: 'Knowledge & News', href: '#', hasDropdown: true },
    { label: 'Support Centre', href: '#', hasDropdown: false },
    { label: 'Careers', href: '#', hasDropdown: false },
  ];

  return (
    <>
      {/* Top Banner */}
      <div className="top-banner">
        <div className="container">
          <p className="banner-text">
            Digital Excellence Awards 2025: An Insightful Panel Discussion On "Next-Gen Digital MSME"
            <a href="#" className="banner-link">Know More <span className="arrow">→</span></a>
          </p>
        </div>
      </div>

      {/* Main Header */}
      <header className="header">
        <div className="container">
          <div className="header-content">
            {/* Logo */}
            <a href="/" className="logo">
              <svg viewBox="0 0 120 32" className="logo-svg">
                <text x="0" y="24" className="logo-text-go">Go</text>
                <text x="32" y="24" className="logo-text-kwik">Kwik</text>
              </svg>
            </a>

            {/* Desktop Navigation */}
            <nav className="nav-desktop">
              <ul className="nav-list">
                {navItems.map((item, index) => (
                  <li key={index} className="nav-item">
                    <a href={item.href} className="nav-link">
                      {item.label}
                      {item.hasDropdown && (
                        <svg className="dropdown-icon" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                        </svg>
                      )}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            {/* CTA Button */}
            <div className="header-actions">
              <button className="btn-signup">
                SIGN UP
                <svg className="btn-icon" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </button>

              {/* Mobile Menu Button */}
              <button 
                className="mobile-menu-btn"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M6 18L18 6M6 6l12 12" />
                  </svg>
                ) : (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="nav-mobile">
            <ul className="nav-mobile-list">
              {navItems.map((item, index) => (
                <li key={index} className="nav-mobile-item">
                  <a href={item.href} className="nav-mobile-link">
                    {item.label}
                    {item.hasDropdown && (
                      <svg className="dropdown-icon" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                      </svg>
                    )}
                  </a>
                </li>
              ))}
              <li className="nav-mobile-item">
                <button className="btn-signup-mobile">SIGN UP</button>
              </li>
            </ul>
          </nav>
        )}
      </header>
    </>
  );
};

export default Header;
