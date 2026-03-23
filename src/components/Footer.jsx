import { Link } from 'react-router-dom';
import { Github, Twitter, Linkedin, Mail } from 'lucide-react';
import { SectionParticles } from './ui/section-particles';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      style={{
        background: '#050305',
        padding: '64px 0 32px',
        position: 'relative',
        zIndex: 1,
      }}
    >
      <SectionParticles quantity={30} color="#C0004E" size={0.2} />
      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 20px', position: 'relative', zIndex: 1 }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '48px',
            marginBottom: '48px',
          }}
        >
          <div>
<Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px', textDecoration: 'none' }}>
              <img 
                src="/eclipse-labs-logo.svg" 
                alt="Eclipse Labs" 
                style={{ height: '36px', width: 'auto' }} 
              />
              <span className="wordmark" style={{ fontSize: '22px' }}>
                <span className="wordmark-eclipse">Eclipse</span>
                <span className="wordmark-labs">Labs</span>
              </span>
            </Link>
            <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginBottom: '20px', maxWidth: '280px' }}>
              Tu negocio merece estar online.
            </p>
            <div style={{ display: 'flex', gap: '12px' }}>
              <a href="#" style={{ color: 'var(--text-secondary)', transition: 'color 0.2s ease' }} onMouseEnter={(e) => e.target.style.color = 'var(--text-primary)'} onMouseLeave={(e) => e.target.style.color = 'var(--text-secondary)'}>
                <Twitter size={20} />
              </a>
              <a href="#" style={{ color: 'var(--text-secondary)', transition: 'color 0.2s ease' }} onMouseEnter={(e) => e.target.style.color = 'var(--text-primary)'} onMouseLeave={(e) => e.target.style.color = 'var(--text-secondary)'}>
                <Github size={20} />
              </a>
              <a href="#" style={{ color: 'var(--text-secondary)', transition: 'color 0.2s ease' }} onMouseEnter={(e) => e.target.style.color = 'var(--text-primary)'} onMouseLeave={(e) => e.target.style.color = 'var(--text-secondary)'}>
                <Linkedin size={20} />
              </a>
              <a href="mailto:hola@eclipselabs.dev" style={{ color: 'var(--text-secondary)', transition: 'color 0.2s ease' }} onMouseEnter={(e) => e.target.style.color = 'var(--text-primary)'} onMouseLeave={(e) => e.target.style.color = 'var(--text-secondary)'}>
                <Mail size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 style={{ fontSize: '14px', fontWeight: 600, marginBottom: '16px', color: 'var(--text-primary)' }}>Producto</h4>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              {['Proyectos', 'Precios', 'Contacto'].map((label) => (
                <li key={label} style={{ marginBottom: '12px' }}>
                  <Link
                    to={label === 'Proyectos' ? '/proyectos' : label === 'Precios' ? '/precios' : '/contacto'}
                    style={{ color: 'var(--text-secondary)', textDecoration: 'none', fontSize: '14px', transition: 'color 0.2s ease' }}
                    onMouseEnter={(e) => e.target.style.color = 'var(--text-primary)'}
                    onMouseLeave={(e) => e.target.style.color = 'var(--text-secondary)'}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 style={{ fontSize: '14px', fontWeight: 600, marginBottom: '16px', color: 'var(--text-primary)' }}>Empresa</h4>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              <li style={{ marginBottom: '12px' }}>
                <Link
                  to="/nosotros"
                  style={{ color: 'var(--text-secondary)', textDecoration: 'none', fontSize: '14px', transition: 'color 0.2s ease' }}
                  onMouseEnter={(e) => e.target.style.color = 'var(--text-primary)'}
                  onMouseLeave={(e) => e.target.style.color = 'var(--text-secondary)'}
                >
                  Nosotros
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div
          style={{
            borderTop: '1px solid rgba(255,255,255,0.06)',
            paddingTop: '32px',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '16px',
          }}
        >
          <p style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>
            © {currentYear} Eclipse Labs. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}