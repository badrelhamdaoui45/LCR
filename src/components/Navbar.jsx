import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';

export default function Navbar({ onOpenLegal }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Qui sommes-nous', href: '#about' },
    { name: 'Nos Cagettes', href: '#distribution' },
    { name: 'Nous soutenir', href: '#support' },
    { name: 'Galerie', href: '#gallery' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleLinkClick = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <nav className={`navbar ${isScrolled ? 'navbar-scrolled' : ''}`}>
        <div className="container navbar-container">
          <a href="#hero" className="logo-link" onClick={handleLinkClick}>
            <span className="logo-emoji">🥗</span>
            <span>Légumes & Cagettes Rebelles</span>
          </a>

          {/* Desktop Nav */}
          <ul className="nav-links">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a href={link.href} className="nav-link">
                  {link.name}
                </a>
              </li>
            ))}
            <li>
              <a
                href="https://www.helloasso.com/associations/legumes-et-cagettes-rebelles-annecy"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
                style={{ padding: '8px 20px', fontSize: '14px' }}
              >
                Adhérer / Commander <ArrowUpRight size={14} />
              </a>
            </li>
          </ul>

          {/* Mobile Menu Button */}
          <button
            className="mobile-menu-btn"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </nav>

      {/* Mobile Nav Overlay */}
      <div className={`mobile-nav ${isMobileMenuOpen ? 'mobile-nav-active' : ''}`}>
        <ul className="mobile-nav-links">
          {navLinks.map((link) => (
            <li key={link.name}>
              <a href={link.href} className="mobile-nav-link" onClick={handleLinkClick}>
                {link.name}
              </a>
            </li>
          ))}
          <li style={{ marginTop: '20px' }}>
            <a
              href="https://www.helloasso.com/associations/legumes-et-cagettes-rebelles-annecy"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
              style={{ width: '100%', padding: '12px 24px' }}
              onClick={handleLinkClick}
            >
              Adhérer / Commander <ArrowUpRight size={16} />
            </a>
          </li>
        </ul>
      </div>
    </>
  );
}
