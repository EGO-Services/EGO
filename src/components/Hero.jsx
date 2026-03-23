import { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { HeroShimmer } from './ui/hero-shimmer';

export default function Hero() {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible({ h1: true, subtitle: true, buttons: true }); },
      { threshold: 0.12 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} id="hero" style={{ position: 'relative', minHeight: '100vh' }}>
      <div style={{ position: 'relative', zIndex: 10, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-start', paddingTop: '18vh', paddingLeft: '24px', paddingRight: '24px', paddingBottom: '80px' }}>
        <div style={{ marginBottom: '24px', opacity: visible.h1 ? 1 : 0, transform: visible.h1 ? 'translateY(0)' : 'translateY(-16px)', transition: 'opacity 0.6s ease 0.15s, transform 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94) 0.15s' }}>
          <HeroShimmer
            lines={[
              { text: 'Tu negocio merece', isAccent: false },
              { text: 'estar online.', isAccent: true },
            ]}
          />
        </div>

        <p style={{ fontSize: '18px', color: 'var(--text-secondary)', maxWidth: '520px', textAlign: 'center', marginBottom: '40px', opacity: visible.subtitle ? 1 : 0, transform: visible.subtitle ? 'translateY(0)' : 'translateY(-12px)', transition: 'opacity 0.6s ease 0.3s, transform 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94) 0.3s' }}>
          Eclipse Labs crea soluciones digitales a medida que impulsan el crecimiento real de tu negocio. Sin plantillas, sin atajos.
        </p>

        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', justifyContent: 'center', opacity: visible.buttons ? 1 : 0, transform: visible.buttons ? 'translateY(0)' : 'translateY(-8px)', transition: 'opacity 0.6s ease 0.45s, transform 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94) 0.45s' }}>
          <Link to="/precios" className="btn-primary" style={{ textDecoration: 'none', display: 'inline-block' }}>Ver nuestros planes</Link>
          <Link to="/nosotros" className="btn-secondary" style={{ textDecoration: 'none', display: 'inline-block' }}>Conocer el equipo</Link>
        </div>
      </div>
    </section>
  );
}