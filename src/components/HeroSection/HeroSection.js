import React from 'react';
import './HeroSection.css';

const HeroSection = () => {
  const brandLogos = [
    { name: 'Plix', className: 'brand-plix' },
    { name: "Levi's", className: 'brand-levis' },
    { name: 'Mivi', className: 'brand-mivi' },
    { name: 'Libas', className: 'brand-libas' },
    { name: 'Blackberrys', className: 'brand-blackberrys' },
    { name: 'Caffeine', className: 'brand-caffeine' },
    { name: 'boAt', className: 'brand-boat' },
    { name: 'Papa Johns', className: 'brand-papajohns' },
  ];

  return (
    <div className="hero-section">
      {/* Hero Headline */}
      <div className="hero-headline">
        <h1 className="hero-title">
          The Only D2C Growth<br />
          Partner You'll Ever<br />
          Need.
        </h1>
      </div>

      {/* Brand Logos */}
      <div className="brand-logos">
        {brandLogos.map((brand, index) => (
          <div key={index} className={`brand-logo ${brand.className}`}>
            <span className="brand-name">{brand.name}</span>
          </div>
        ))}
      </div>

      {/* Stats and Testimonial Card */}
      <div className="testimonial-card">
        <div className="stats-section">
          <div className="stats-circle">
            <span className="stats-number">72%</span>
            <span className="stats-label">Increased conversion rate by<br />in three months.</span>
          </div>
        </div>
        
        <div className="testimonial-content">
          <p className="testimonial-text">
            The platform transformed our<br />
            <strong>online presence</strong> completely.<br />
            We're now reaching customers we<br />
            never could before,
          </p>
          
          <div className="testimonial-author">
            <div className="author-logo">
              <span className="mivi-logo">MIVI</span>
            </div>
            <div className="author-info">
              <span className="author-name">Arnav Kishore</span>
              <span className="author-title">Founder & CEO, Mivi</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
