import React, { useState } from 'react';
import { ExternalLink, Github, Eye } from 'lucide-react';
import './Portfolio.css';

const Portfolio = () => {
  const [filter, setFilter] = useState('all');

  const projects = [
    {
      id: 1,
      title: "E-commerce Platform",
      description: "Zamonaviy onlayn savdo platformasi to'liq funksional boshqaruv paneli bilan",
      image: "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&fit=crop",
      category: "web",
      tech: ["React", "Node.js", "MongoDB", "Stripe"],
      liveUrl: "#",
      githubUrl: "#"
    },
    {
      id: 2,
      title: "Mobile Banking App",
      description: "Xavfsiz va foydalanuvchi-do'st mobil bank ilovasi",
      image: "https://images.pexels.com/photos/5849574/pexels-photo-5849574.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&fit=crop",
      category: "mobile",
      tech: ["Flutter", "Firebase", "Dart"],
      liveUrl: "#",
      githubUrl: "#"
    },
    {
      id: 3,
      title: "Corporate Website",
      description: "Professional korporativ web-sayt CMS bilan",
      image: "https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&fit=crop",
      category: "web",
      tech: ["Vue.js", "Laravel", "MySQL"],
      liveUrl: "#",
      githubUrl: "#"
    },
    {
      id: 4,
      title: "Task Management App",
      description: "Jamoa uchun vazifalarni boshqarish va kuzatish tizimi",
      image: "https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&fit=crop",
      category: "software",
      tech: ["React", "Express", "PostgreSQL"],
      liveUrl: "#",
      githubUrl: "#"
    },
    {
      id: 5,
      title: "Food Delivery App",
      description: "Tez va qulay oziq-ovqat yetkazib berish mobil ilovasi",
      image: "https://images.pexels.com/photos/4393668/pexels-photo-4393668.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&fit=crop",
      category: "mobile",
      tech: ["React Native", "Firebase", "Maps API"],
      liveUrl: "#",
      githubUrl: "#"
    },
    {
      id: 6,
      title: "Analytics Dashboard",
      description: "Real-time ma'lumotlar tahlili va reporting tizimi",
      image: "https://images.pexels.com/photos/590020/pexels-photo-590020.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&fit=crop",
      category: "software",
      tech: ["React", "D3.js", "Python", "Django"],
      liveUrl: "#",
      githubUrl: "#"
    }
  ];

  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(project => project.category === filter);

  const categories = [
    { id: 'all', label: 'Barchasi' },
    { id: 'web', label: 'Web Saytlar' },
    { id: 'mobile', label: 'Mobil Ilovalar' },
    { id: 'software', label: 'Dasturiy Ta\'minot' }
  ];

  return (
    <section id="portfolio" className="portfolio">
      <div className="portfolio-container">
        <div className="portfolio-header">
          <h2 className="portfolio-title">Bizning ishlar</h2>
          <p className="portfolio-description">
            Muvaffaqiyatli amalga oshirilgan loyihalarimiz va mijozlarimiz uchun yaratgan yechimlarimiz
          </p>
        </div>

        <div className="portfolio-filters">
          {categories.map(category => (
            <button
              key={category.id}
              className={`filter-btn ${filter === category.id ? 'active' : ''}`}
              onClick={() => setFilter(category.id)}
            >
              {category.label}
            </button>
          ))}
        </div>

        <div className="portfolio-grid">
          {filteredProjects.map(project => (
            <div key={project.id} className="portfolio-card">
              <div className="portfolio-image">
                <img src={project.image} alt={project.title} />
                <div className="portfolio-overlay">
                  <div className="portfolio-actions">
                    <button className="action-btn">
                      <Eye size={20} />
                    </button>
                    <button className="action-btn">
                      <ExternalLink size={20} />
                    </button>
                    <button className="action-btn">
                      <Github size={20} />
                    </button>
                  </div>
                </div>
              </div>
              
              <div className="portfolio-content">
                <h3 className="portfolio-card-title">{project.title}</h3>
                <p className="portfolio-card-description">{project.description}</p>
                
                <div className="tech-stack">
                  {project.tech.map((tech, index) => (
                    <span key={index} className="tech-tag">{tech}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;