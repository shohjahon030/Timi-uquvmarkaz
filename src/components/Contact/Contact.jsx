import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, Clock, MessageSquare } from 'lucide-react';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Bu yerda form ma'lumotlarini yuborish logikasi bo'ladi
  };

  const contactInfo = [
    {
      icon: Phone,
      title: "Telefon raqam",
      info: "+998 90 123 45 67",
      color: "blue"
    },
    {
      icon: Mail,
      title: "Email manzil",
      info: "info@timi.uz",
      color: "green"
    },
    {
      icon: MapPin,
      title: "Manzil",
      info: "Toshkent, Yunusobod tumani",
      color: "orange"
    },
    {
      icon: Clock,
      title: "Ish vaqti",
      info: "Dush-Juma: 9:00 - 18:00",
      color: "purple"
    }
  ];

  return (
    <section id="contact" className="contact">
      <div className="contact-container">
        <div className="contact-header">
          <h2 className="contact-title">Biz bilan bog'laning</h2>
          <p className="contact-description">
            Loyihangiz haqida gaplashish uchun bizga murojaat qiling. 
            Biz sizga eng yaxshi yechimni taklif qilamiz.
          </p>
        </div>

        <div className="contact-content">
          <div className="contact-info">
            <div className="contact-cards">
              {contactInfo.map((item, index) => {
                const Icon = item.icon;
                return (
                  <div key={index} className={`contact-card ${item.color}`}>
                    <div className="contact-card-icon">
                      <Icon size={24} />
                    </div>
                    <div className="contact-card-content">
                      <h4 className="contact-card-title">{item.title}</h4>
                      <p className="contact-card-info">{item.info}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="contact-cta">
              <div className="cta-icon">
                <MessageSquare size={40} />
              </div>
              <h3 className="cta-title">Loyihani muhokama qilish</h3>
              <p className="cta-description">
                Bepul maslahat olish va loyihangizni muhokama qilish uchun biz bilan bog'laning.
              </p>
              <button className="cta-button">
                <Phone size={20} />
                Qo'ng'iroq qilish
              </button>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-header">
              <h3>Loyiha haqida ma'lumot yuboring</h3>
              <p>Barcha maydonlarni to'ldiring va biz tez orada siz bilan bog'lanamiz</p>
            </div>

            <div className="form-grid">
              <div className="form-group">
                <label htmlFor="name">Ism va familiya *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  placeholder="Ismingizni kiriting"
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email manzil *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  placeholder="email@example.com"
                />
              </div>

              <div className="form-group">
                <label htmlFor="phone">Telefon raqam *</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  required
                  placeholder="+998 90 123 45 67"
                />
              </div>

              <div className="form-group">
                <label htmlFor="subject">Loyiha turi *</label>
                <select
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  required
                >
                  <option value="">Loyiha turini tanlang</option>
                  <option value="website">Web sayt</option>
                  <option value="mobile">Mobil ilova</option>
                  <option value="ecommerce">E-commerce</option>
                  <option value="custom">Maxsus dastur</option>
                  <option value="design">UI/UX Dizayn</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="message">Loyiha haqida batafsil *</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                required
                rows={6}
                placeholder="Loyihangiz haqida batafsil ma'lumot bering..."
              />
            </div>

            <button type="submit" className="submit-button">
              <Send size={20} />
              Xabar yuborish
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;