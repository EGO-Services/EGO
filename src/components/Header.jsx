import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'

const navLinks = [
  { label: 'Proyectos', href: '/proyectos' },
  { label: 'Nosotros', href: '/nosotros' },
  { label: 'Precios', href: '/precios' },
  { label: 'Contacto', href: '/contacto' },
]

const mobileNavLinks = [
  { label: 'Inicio', href: '/' },
  { label: 'Proyectos', href: '/proyectos' },
  { label: 'Nosotros', href: '/nosotros' },
  { label: 'Precios', href: '/precios' },
  { label: 'Contacto', href: '/contacto' },
]

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname])

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      <header
        style={{
          position: 'fixed',
          top: scrolled ? '12px' : '20px',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 9999,
          borderRadius: '9999px',
          background: 'rgba(12, 6, 8, 0.85)',
          backdropFilter: `blur(${scrolled ? '32px' : '24px'}) saturate(180%)`,
          WebkitBackdropFilter: `blur(${scrolled ? '32px' : '24px'}) saturate(180%)`,
          border: '1px solid rgba(255, 255, 255, 0.08)',
          boxShadow: '0 8px 32px rgba(0,0,0,0.5), 0 0 0 1px rgba(139,0,48,0.12)',
          padding: scrolled ? '7px 18px' : '10px 24px',
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          display: 'flex',
          alignItems: 'center',
          gap: '32px',
          width: 'clamp(320px, 90vw, 720px)',
        }}
      >
        <Link
          to="/"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            textDecoration: 'none',
            flexShrink: 0,
          }}
        >
          <img src="/eclipse-labs-logo.svg" alt="Eclipse Labs" style={{ height: '28px', width: 'auto' }} />
          <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1, gap: '1px' }}>
            <span style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontWeight: 700,
              fontSize: '17px',
              color: 'var(--text-primary)',
              letterSpacing: '-0.02em',
            }}>Eclipse</span>
            <span style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontWeight: 400,
              fontSize: '14px',
              color: 'var(--text-secondary)',
              letterSpacing: '0.04em',
            }}>Labs</span>
          </div>
        </Link>

        <nav style={{
          display: 'flex',
          alignItems: 'center',
          gap: '28px',
          flex: 1,
          justifyContent: 'center',
        }}
          className="desktop-nav"
        >
          {navLinks.map(link => (
            <Link
              key={link.href}
              to={link.href}
              className={`nav-link ${location.pathname === link.href ? 'active' : ''}`}
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: '14px',
                fontWeight: 500,
                textDecoration: 'none',
              }}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <button
          className="mobile-menu-btn"
          onClick={() => setMenuOpen(!menuOpen)}
          style={{
            background: 'transparent',
            border: 'none',
            cursor: 'pointer',
            padding: '8px',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            gap: '5px',
            flexShrink: 0,
            marginLeft: 'auto',
          }}
          aria-label="Menu"
        >
          <span style={{
            display: 'block',
            width: '22px',
            height: '2px',
            background: 'var(--text-primary)',
            borderRadius: '2px',
            transition: 'transform 0.3s ease, opacity 0.3s ease',
            transform: menuOpen ? 'rotate(45deg) translate(5px, 5px)' : 'none',
          }} />
          <span style={{
            display: 'block',
            width: '22px',
            height: '2px',
            background: 'var(--text-primary)',
            borderRadius: '2px',
            transition: 'opacity 0.3s ease',
            opacity: menuOpen ? 0 : 1,
          }} />
          <span style={{
            display: 'block',
            width: '22px',
            height: '2px',
            background: 'var(--text-primary)',
            borderRadius: '2px',
            transition: 'transform 0.3s ease, opacity 0.3s ease',
            transform: menuOpen ? 'rotate(-45deg) translate(5px, -5px)' : 'none',
          }} />
        </button>
      </header>

      <div
        className="mobile-menu-overlay"
        style={{
          position: 'fixed',
          top: '50%',
          left: '50%',
          transform: menuOpen ? 'translate(-50%, -50%) scale(1)' : 'translate(-50%, -50%) scale(0.95)',
          width: '90vw',
          maxWidth: '420px',
          background: 'rgba(12, 6, 8, 0.98)',
          backdropFilter: 'blur(32px)',
          WebkitBackdropFilter: 'blur(32px)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          borderRadius: '24px',
          padding: '40px 32px',
          zIndex: 9998,
          opacity: menuOpen ? 1 : 0,
          pointerEvents: menuOpen ? 'auto' : 'none',
          transition: 'opacity 0.3s ease, transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '32px', width: '100%' }}>
          {mobileNavLinks.map((link, i) => (
            <Link
              key={link.href}
              to={link.href}
              onClick={() => setMenuOpen(false)}
              className={`mobile-nav-link ${location.pathname === link.href ? 'active' : ''}`}
              style={{
                textDecoration: 'none',
                transition: `transform 0.3s ease ${i * 60}ms, opacity 0.3s ease ${i * 60}ms`,
                transform: menuOpen ? 'translateY(0)' : 'translateY(16px)',
                opacity: menuOpen ? 1 : 0,
              }}
            >
              <span style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontSize: '22px',
                fontWeight: 600,
                color: 'var(--text-primary)',
              }}>
                {link.label}
              </span>
            </Link>
          ))}
        </div>
      </div>

      <style>{`
        @media (min-width: 768px) {
          .mobile-menu-btn { display: none !important; }
          .mobile-menu-overlay { display: none !important; }
          .desktop-nav { display: flex !important; }
        }
        @media (max-width: 767px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
          .mobile-menu-overlay {
            inset: 0 !important;
            width: 100% !important;
            max-width: 100% !important;
            border-radius: 0 !important;
            transform: none !important;
            padding: 100px 24px 40px !important;
          }
          .mobile-nav-link {
            position: relative;
            display: inline-block;
          }
          .mobile-nav-link::after {
            content: '';
            position: absolute;
            bottom: -4px;
            left: 0;
            right: 100%;
            height: 2px;
            background: var(--accent-bright);
            transition: right 0.25s ease;
          }
          .mobile-nav-link:hover::after {
            right: 0;
          }
          .mobile-nav-link.active::after {
            right: 0;
          }
        }
      `}</style>
    </>
  )
}