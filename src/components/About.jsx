import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Target, TrendingUp, Handshake, Zap } from 'lucide-react';

export default function About() {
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

  const values = [
    { icon: <Target size={22} />, title: 'Precision', text: 'Soluciones a medida para tus objetivos especificos. Sin plantillas ni atajos.' },
    { icon: <TrendingUp size={22} />, title: 'Crecimiento', text: 'Estrategias disenadas para ROI medible. Tu inversion se traduce en resultados.' },
    { icon: <Handshake size={22} />, title: 'Alianza', text: 'Acompanamos cada fase de tu negocio. Somos tu equipo tecnico.' },
    { icon: <Zap size={22} />, title: 'Innovacion', text: 'Siempre a la vanguardia tecnologica. Implementamos soluciones modernas.' },
  ];

  return (
    <section id="nosotros" ref={sectionRef} className="section-padding" style={{ position: 'relative', zIndex: 1 }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 20px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', alignItems: 'stretch', gap: '48px' }}>
          <div className={`about-split-left ${visible ? 'visible' : ''}`}>
            <span className="eyebrow" style={{ marginBottom: '16px', display: 'block' }}>Sobre Nosotros</span>
            <h2 style={{ fontSize: 'clamp(32px, 5vw, 48px)', marginBottom: '24px', color: 'var(--text-primary)' }}>Transformamos vision en excelencia digital</h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '32px', lineHeight: 1.7 }}>
              Eclipse Labs es una agencia de soluciones digitales premium dedicada a acelerar el crecimiento de negocios a traves de tecnologia innovadora y estrategias basadas en datos. Fundada sobre el principio de que todo negocio merece acceso a herramientas de optimizacion de primer nivel.
            </p>
            <div>
              <Link to="/nosotros" className="btn-secondary" style={{ textDecoration: 'none', display: 'inline-block' }}>Conocer mas</Link>
            </div>
          </div>

          <div className={`about-split-right ${visible ? 'visible' : ''}`} style={{ height: '100%' }}>
            <div className="values-grid">
              {values.map((v, i) => (
                <div key={i} className={`value-card ${visible ? 'visible' : ''}`}>
                  <div className="value-card-glow" />
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', position: 'relative', zIndex: 1 }}>
                    <div style={{ color: 'var(--accent-bright)', flexShrink: 0 }}>{v.icon}</div>
                    <span className="value-card-title">{v.title}</span>
                  </div>
                  <span className="value-card-text">{v.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}