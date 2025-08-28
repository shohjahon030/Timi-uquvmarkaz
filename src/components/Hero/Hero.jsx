import React from 'react';
import { ChevronRight, Play } from 'lucide-react';
import './Hero.css';

const Hero = () => {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="hero">
      <div className="hero-background"></div>
      <div className="hero-overlay"></div>
      
      <div className="hero-container">
        <div className="hero-content">
          <h1 className="hero-title">
            Professional
            <br />
            <span className="hero-title-accent">Web Solutions</span>
          </h1>
          
          <p className="hero-description">
            TIMI - sizning raqamli g'oyalaringizni hayotga tatbiq etuvchi professional jamoa. 
            Zamonaviy veb-saytlar, mobil ilovalar va raqamli yechimlar yaratamiz.
          </p>
          
          <div className="hero-buttons">
            <button 
              className="btn-primary"
              onClick={() => scrollToSection('contact')}
            >
              Loyiha boshlash
              <ChevronRight className="btn-icon" />
            </button>
            
            <button 
              className="btn-secondary"
              onClick={() => scrollToSection('portfolio')}
            >
              <Play className="btn-icon" />
              Demo ko'rish
            </button>
          </div>
        </div>
        
        <div className="hero-stats">
          <div className="stat-item">
            <h3>100+</h3>
            <p>Muvaffaqiyatli loyihalar</p>
          </div>
          <div className="stat-item">
            <h3>50+</h3>
            <p>Xursand mijozlar</p>
          </div>
          <div className="stat-item">
            <h3>3+</h3>
            <p>Yillik tajriba</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;