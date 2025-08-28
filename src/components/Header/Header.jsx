import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import './Header.css';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <header className={`header ${scrolled ? 'scrolled' : ''}`}>
      <div className="header-container">
        <div className="header-content">
          <div className="logo">
            <h1>TIMI</h1>
          </div>
          
          <nav className="desktop-nav">
            <button onClick={() => scrollToSection('home')} className="nav-link">
              Bosh sahifa
            </button>
            <button onClick={() => scrollToSection('services')} className="nav-link">
              Xizmatlar
            </button>
            <button onClick={() => scrollToSection('portfolio')} className="nav-link">
              Portfolio
            </button>
            <button onClick={() => scrollToSection('about')} className="nav-link">
              Haqimizda
            </button>
            <button onClick={() => scrollToSection('contact')} className="nav-link">
              Aloqa
            </button>
          </nav>
          
          <button 
            className="mobile-menu-btn"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
        
        <div className={`mobile-nav ${isMenuOpen ? 'open' : ''}`}>
          <button onClick={() => scrollToSection('home')} className="mobile-nav-link">
            Bosh sahifa
          </button>
          <button onClick={() => scrollToSection('services')} className="mobile-nav-link">
            Xizmatlar
          </button>
          <button onClick={() => scrollToSection('portfolio')} className="mobile-nav-link">
            Portfolio
          </button>
          <button onClick={() => scrollToSection('about')} className="mobile-nav-link">
            Haqimizda
          </button>
          <button onClick={() => scrollToSection('contact')} className="mobile-nav-link">
            Aloqa
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;