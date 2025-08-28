import React from 'react';
import { Globe, Smartphone, Code, Database, Palette, Shield, ChevronRight } from 'lucide-react';
import './Services.css';  // CSS faylini to'g'ri import qilindi

const Services = () => {
  const services = [
    {
      icon: Globe,
      title: "Web Development",
      description: "Zamonaviy va responsive web-saytlar yaratamiz. React, Vue.js, va boshqa eng so'nggi texnologiyalar bilan ishlaymiz.",
      color: "blue"
    },
    {
      icon: Smartphone,
      title: "Mobile Apps",
      description: "iOS va Android uchun native va cross-platform mobil ilovalar ishlab chiqamiz. Flutter va React Native ishlatamiz.",
      color: "purple"
    },
    {
      icon: Code,
      title: "Custom Software",
      description: "Biznesingiz ehtiyojlariga moslashtirilgan maxsus dasturiy ta'minot va CRM tizimlari yaratamiz.",
      color: "orange"
    },
    {
      icon: Database,
      title: "Backend Development",
      description: "Kuchli va xavfsiz backend tizimlari, API lar va ma'lumotlar bazasi arxitekturasini ishlab chiqamiz.",
      color: "green"
    },
    {
      icon: Palette,
      title: "UI/UX Design",
      description: "Foydalanuvchi tajribasini yaxshilaydigan chiroyli va intuitiv dizaynlar yaratamiz.",
      color: "pink"
    },
    {
      icon: Shield,
      title: "Security Solutions",
      description: "Sizning raqamli aktivlaringiz uchun keng qamrovli xavfsizlik yechimlarini taklif qilamiz.",
      color: "red"
    }
  ];

  return (
    <section id="services" className="services">
      <div className="services-container">
        <div className="services-header">
          <h2 className="services-title">Bizning xizmatlar</h2>
          <p className="services-description">
            Sizning biznesingiz uchun keng ko'lamli raqamli yechimlar taqdim etamiz
          </p>
        </div>
        
        <div className="services-grid">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div key={index} className="service-card" data-color={service.color}>
                <div className={`service-icon ${service.color}`}>
                  <Icon size={32} />
                </div>
                <h3 className="service-title">{service.title}</h3>
                <p className="service-description">{service.description}</p>
                <button className="service-btn">
                  Batafsil
                  <ChevronRight size={16} />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
