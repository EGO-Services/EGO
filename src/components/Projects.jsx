import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

export default function Projects() {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.12 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const projects = [
    {
      title: 'Site Twilight Community',
      desc: 'Plataforma digital para comunidad de roleplay con herramientas extensas de moderacion.',
      tech: ['Vue.js', 'Django', 'Servidores Custom'],
      image: 'https://images.unsplash.com/photo-1614854262318-831574f15f1f?w=800&q=80',
    },
    {
      title: 'Insight Grid Analytics',
      desc: 'Analitica empresarial con datos en tiempo real y prediccion.',
      tech: ['TailwindCSS', 'Python', 'FastAPI'],
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80',
    },
    {
      title: 'LibreCourse',
      desc: 'Plataforma open-source para educadores y comunidades.',
      tech: ['TailwindCSS', 'Django', 'FastAPI'],
      image: 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=800&q=80',
    },
  ];

  return (
    <section ref={sectionRef} className="section-padding" style={{ position: 'relative', zIndex: 1 }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 20px' }}>
        <div style={{ textAlign: 'center', marginBottom: '60px', opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(16px)', transition: 'all 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)' }}>
          <span className="eyebrow" style={{ marginBottom: '16px', display: 'block' }}>Proyectos</span>
          <h2 style={{ fontSize: 'clamp(32px, 5vw, 48px)', marginBottom: '16px' }}>Lo que construimos</h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '500px', margin: '0 auto' }}>Cada proyecto es una solucion unica, construida desde cero para resolver problemas reales.</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px', alignItems: 'stretch' }} className="projects-grid">
          {projects.map((project, i) => (
            <div key={project.title} className="project-card" style={{ opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(24px)', transition: `all 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94) ${i * 0.12}s` }}>
              <div className="project-card-preview">
                <img src={project.image} alt={project.title} className="project-card-preview-img" />
              </div>
              <div className="project-card-body">
                <h3 className="project-card-title">{project.title}</h3>
                <p className="project-card-desc">{project.desc}</p>
              </div>
              <div className="project-card-footer">
                <div className="project-card-tags">
                  {project.tech.map((t) => (<span key={t} className="tech-chip">{t}</span>))}
                </div>
                <Link to="/proyectos" className="content-link">
                  Ver proyecto
                  <span className="link-arrow">→</span>
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: '48px', opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(24px)', transition: 'all 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94) 0.4s' }}>
          <Link to="/proyectos" className="btn-secondary" style={{ textDecoration: 'none', display: 'inline-block' }}>Ver todos los proyectos</Link>
        </div>
      </div>
    </section>
  );
}