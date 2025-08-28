import React from 'react';
import { ArrowUp, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-section">
            <h3 className="footer-logo">TIMI</h3>
            <p className="footer-description">
              Professional web dasturlash agentligi. Sizning raqamli g'oyalaringizni 
              hayotga tatbiq etishda eng yaxshi hamkor.
            </p>
            <div className="social-links">
              <a href="#" className="social-link facebook">
                <Facebook size={20} />
              </a>
              <a href="#" className="social-link twitter">
                <Twitter size={20} />
              </a>
              <a href="#" className="social-link instagram">
                <Instagram size={20} />
              </a>
              <a href="#" className="social-link linkedin">
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          <div className="footer-section">
            <h4 className="footer-title">Xizmatlar</h4>
            <ul className="footer-links">
              <li><a href="#" className="footer-link">Web Development</a></li>
              <li><a href="#" className="footer-link">Mobile Apps</a></li>
              <li><a href="#" className="footer-link">UI/UX Design</a></li>
              <li><a href="#" className="footer-link">E-commerce</a></li>
              <li><a href="#" className="footer-link">Custom Software</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4 className="footer-title">Tez havolalar</h4>
            <ul className="footer-links">
              <li><button onClick={() => scrollToSection('home')} className="footer-link">Bosh sahifa</button></li>
              <li><button onClick={() => scrollToSection('services')} className="footer-link">Xizmatlar</button></li>
              <li><button onClick={() => scrollToSection('portfolio')} className="footer-link">Portfolio</button></li>
              <li><button onClick={() => scrollToSection('about')} className="footer-link">Haqimizda</button></li>
              <li><button onClick={() => scrollToSection('contact')} className="footer-link">Aloqa</button></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4 className="footer-title">Aloqa</h4>
            <div className="contact-info">
              <div className="contact-item">
                <Phone size={18} />
                <span>+998 90 123 45 67</span>
              </div>
              <div className="contact-item">
                <Mail size={18} />
                <span>info@timi.uz</span>
              </div>
              <div className="contact-item">
                <MapPin size={18} />
                <span>Toshkent, Yunusobod tumani</span>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-bottom-content">
            <p className="copyright">
              © {currentYear} TIMI. Barcha huquqlar himoyalangan.
            </p>
            <div className="footer-bottom-links">
              <a href="#" className="footer-bottom-link">Maxfiylik siyosati</a>
              <a href="#" className="footer-bottom-link">Foydalanish shartlari</a>
            </div>
          </div>
        </div>
      </div>

      <button 
        className="scroll-to-top"
        onClick={scrollToTop}
        title="Yuqoriga qaytish"
      >
        <ArrowUp size={24} />
      </button>
    </footer>
  );
};

export default Footer;