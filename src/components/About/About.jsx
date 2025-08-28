import React from 'react';
import { Users, Award, Target, Zap } from 'lucide-react';
import './About.css';

const About = () => {
  const features = [
    {
      icon: Users,
      title: "Professional Jamoa",
      description: "Tajribali dasturchilar va dizaynerlardan iborat jamoamiz har bir loyihaga alohida e'tibor beradi."
    },
    {
      icon: Award,
      title: "Yuqori Sifat",
      description: "Har bir loyihani eng yuqori sifat standartlariga mos ravishda bajarishga harakat qilamiz."
    },
    {
      icon: Target,
      title: "Maqsadga Yo'nalganlik",
      description: "Mijozlarimizning biznes maqsadlariga erishish uchun eng maqbul yechimlarni taklif qilamiz."
    },
    {
      icon: Zap,
      title: "Tez va Samarali",
      description: "Zamonaviy texnologiyalar yordamida loyihalarni tez va samarali amalga oshiramiz."
    }
  ];

  const stats = [
    { number: "100+", label: "Tugallangan loyihalar" },
    { number: "50+", label: "Xursand mijozlar" },
    { number: "3+", label: "Yillik tajriba" },
    { number: "24/7", label: "Texnik yordam" }
  ];

  return (
    <section id="about" className="about">
      <div className="about-container">
        <div className="about-content">
          <div className="about-text">
            <h2 className="about-title">Haqimizda</h2>
            <h3 className="about-subtitle">
              Raqamli g'oyalaringizni <span className="highlight">hayotga tatbiq etuvchi</span> professional jamoa
            </h3>
            <p className="about-description">
              TIMI - bu zamonaviy web va mobil ilovalar yaratuvchi professional dasturlash agentligi. 
              Biz mijozlarimizning biznes ehtiyojlarini tushunib, ularga eng yaxshi raqamli yechimlarni taklif qilamiz.
            </p>
            <p className="about-description">
              Jamoamiz tajribali dasturchilar, dizaynerlar va loyiha menejerlaridan iborat bo'lib, 
              har bir loyihani muvaffaqiyatli yakunlash uchun birga ishlaymiz.
            </p>
            
            <div className="about-stats">
              {stats.map((stat, index) => (
                <div key={index} className="stat-item">
                  <div className="stat-number">{stat.number}</div>
                  <div className="stat-label">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="about-features">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={index} className="feature-card">
                  <div className="feature-icon">
                    <Icon size={24} />
                  </div>
                  <div className="feature-content">
                    <h4 className="feature-title">{feature.title}</h4>
                    <p className="feature-description">{feature.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;