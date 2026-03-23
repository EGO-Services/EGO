import { useEffect, useRef, useState } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Pricing from './components/Pricing';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import { HeroBackground } from './components/ui/background-paths';
import { SectionParticles } from './components/ui/section-particles';

function CustomCursor() {
  const cursorRef = useRef(null);
  const cursorHoverRef = useRef(false);
  const mousePosRef = useRef({ x: 0, y: 0 });
  const cursorPosRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const cursor = cursorRef.current;

    const onMouseMove = (e) => {
      mousePosRef.current = { x: e.clientX, y: e.clientY };
    };

    const onMouseOver = (e) => {
      const target = e.target;
      if (target.tagName === 'A' || target.tagName === 'BUTTON' || target.closest('a') || target.closest('button')) {
        cursorHoverRef.current = true;
      } else {
        cursorHoverRef.current = false;
      }
    };

    const animate = () => {
      cursorPosRef.current.x += (mousePosRef.current.x - cursorPosRef.current.x) * 0.15;
      cursorPosRef.current.y += (mousePosRef.current.y - cursorPosRef.current.y) * 0.15;

      if (cursor) {
        const scale = cursorHoverRef.current ? 1.5 : 1;
        const opacity = cursorHoverRef.current ? 1 : 0.7;
        cursor.style.transform = `translate(${cursorPosRef.current.x - 7}px, ${cursorPosRef.current.y - 7}px) scale(${scale})`;
        cursor.style.opacity = opacity;
      }

      requestAnimationFrame(animate);
    };

    document.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseover', onMouseOver);
    animate();

    return () => {
      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseover', onMouseOver);
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      style={{
        position: 'fixed',
        width: '14px',
        height: '14px',
        borderRadius: '50%',
        border: '1.5px solid var(--accent-bright)',
        pointerEvents: 'none',
        zIndex: 10001,
        opacity: 0.7,
        transition: 'transform 0.1s ease, opacity 0.1s ease',
      }}
      className="custom-cursor"
    />
  );
}

function Landing() {
  const bannerRef = useRef(null);
  const [bannerVisible, setBannerVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setBannerVisible(true); },
      { threshold: 0.12 }
    );
    if (bannerRef.current) observer.observe(bannerRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <HeroBackground />
      <Hero />
      <section style={{ position: 'relative' }}>
        <SectionParticles quantity={60} color="#C0004E" size={0.25} />
        <About />
      </section>
      <section style={{ position: 'relative' }}>
        <SectionParticles quantity={50} color="#C0004E" size={0.2} />
        <Projects />
      </section>
      <Pricing preview />
      <div className="section-divider" style={{ maxWidth: '600px', margin: '0 auto' }} />
      <section ref={bannerRef} className="contact-banner" style={{ padding: '96px 24px', position: 'relative', zIndex: 1, background: 'var(--bg-base)' }}>
        <SectionParticles quantity={40} color="#8B0030" size={0.3} />
        <div className={`contact-banner-inner ${bannerVisible ? 'visible' : ''}`} style={{ position: 'relative', zIndex: 1, maxWidth: '560px', margin: '0 auto', textAlign: 'center', opacity: bannerVisible ? 1 : 0, transform: bannerVisible ? 'scale(1)' : 'scale(0.97)', transition: 'all 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)' }}>
          <h2 style={{ fontSize: 'clamp(32px, 5vw, 48px)', marginBottom: '16px' }}>Listo para empezar?</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '32px', fontSize: '18px' }}>
            Cotizacion gratuita, sin compromiso.
          </p>
          <Link to="/contacto" className="btn-primary" style={{ display: 'inline-block', textDecoration: 'none' }}>
            Contactanos
          </Link>
        </div>
      </section>
    </>
  );
}

function Nosotros() {
  const sectionRef = useRef(null);
  const section2Ref = useRef(null);
  const section3Ref = useRef(null);
  const section4Ref = useRef(null);
  const [visible, setVisible] = useState(false);
  const [visible2, setVisible2] = useState(false);
  const [visible3, setVisible3] = useState(false);
  const [visible4, setVisible4] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible2(true);
      },
      { threshold: 0.1 }
    );
    if (section2Ref.current) observer.observe(section2Ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible3(true);
      },
      { threshold: 0.1 }
    );
    if (section3Ref.current) observer.observe(section3Ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible4(true);
      },
      { threshold: 0.1 }
    );
    if (section4Ref.current) observer.observe(section4Ref.current);
    return () => observer.disconnect();
  }, []);

  const workPrinciples = [
    {
      title: "Sin dogmas tecnológicos",
      text: "Cada stack se elige en función del problema. Necesitás velocidad de desarrollo y un backend robusto? Django. Una interfaz ultra-reactiva con estado complejo? React. Un script de automatización liviano? Python puro. La tecnología es un medio, no un fin.",
    },
    {
      title: "Escalabilidad desde el día uno",
      text: "No construimos soluciones que funcionan hoy y explotan mañana. Cada arquitectura se diseña pensando en el crecimiento, con separación de responsabilidades, APIs bien definidas y código que otro desarrollador puede entender sin un manual.",
    },
    {
      title: "Transparencia total",
      text: "Sabés exactamente qué se está construyendo, por qué se eligió esa tecnología y cuánto va a costar mantenerlo. Sin cajas negras, sin dependencias ocultas, sin lock-in forzado. Tu proyecto es tuyo.",
    },
  ];

  const values = [
    { title: "Precisión", desc: "Soluciones a medida para tus objetivos específicos." },
    { title: "Crecimiento", desc: "Estrategias diseñadas para ROI medible." },
    { title: "Alianza", desc: "Acompañamos cada fase de tu negocio." },
    { title: "Innovación", desc: "Siempre a la vanguardia tecnológica." },
  ];

  return (
    <>
      <section className="section-padding" style={{ position: 'relative', zIndex: 1 }}>
        <SectionParticles quantity={40} color="#C0004E" size={0.2} />
        <div style={{ maxWidth: '900px', margin: '0 auto', padding: '80px 20px 0', textAlign: 'center' }}>
          <span className="eyebrow" style={{ marginBottom: '16px', display: 'block' }}>SOBRE NOSOTROS</span>
          <h1 style={{ fontSize: 'clamp(36px, 6vw, 56px)', marginBottom: '16px' }}>El equipo detrás de Eclipse Labs</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '18px', maxWidth: '600px', margin: '0 auto' }}>
            Construcción de soluciones digitales con criterio técnico y visión estratégica.
          </p>
        </div>
      </section>

      <section ref={sectionRef} className="section-padding" style={{ position: 'relative', zIndex: 1 }}>
        <SectionParticles quantity={50} color="#C0004E" size={0.25} />
        <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 20px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '60px', alignItems: 'start' }}>
            <div className="glass-card" style={{ padding: '40px', border: '1px solid var(--border-subtle)' }}>
              <div style={{ textAlign: 'center', marginBottom: '32px' }}>
                <div style={{
                  width: '120px',
                  height: '120px',
                  borderRadius: '50%',
                  background: 'var(--accent-dim)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 20px',
                  fontSize: '36px',
                  fontWeight: 700,
                  color: 'var(--accent-bright)',
                }}>
                  EG
                </div>
                <h3 style={{ fontSize: '24px', marginBottom: '8px' }}>Emiliano Gandini Outeda</h3>
                <p style={{ fontSize: '16px', color: 'var(--accent-bright)', fontWeight: 600, marginBottom: '16px' }}>
                  Fundador & Lead Developer
                </p>
              </div>

              <div style={{ borderTop: '1px solid var(--border-subtle)', borderBottom: '1px solid var(--border-subtle)', padding: '20px 0', marginBottom: '20px' }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', justifyContent: 'center' }}>
                  {['Full-Stack', 'Estrategia', 'Cloud', 'Automatización', 'Seguridad', 'Data'].map((chip) => (
                    <span key={chip} className="tech-chip">{chip}</span>
                  ))}
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'center', gap: '32px', marginTop: '24px' }}>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '32px', fontWeight: 700, color: 'var(--accent-bright)' }}>9</div>
                  <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Años como dev</div>
                </div>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '32px', fontWeight: 700, color: 'var(--accent-bright)' }}>5</div>
                  <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Años en industria</div>
                </div>
              </div>
            </div>

            <div style={{
              opacity: visible ? 1 : 0,
              transform: visible ? 'translateY(0)' : 'translateY(24px)',
              transition: 'all 0.6s ease',
            }}>
              <span className="eyebrow" style={{ marginBottom: '16px', display: 'block' }}>FUNDADOR</span>
              <h2 style={{ fontSize: 'clamp(28px, 4vw, 40px)', marginBottom: '24px' }}>Experiencia que se traduce en resultados</h2>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: '24px' }}>
                Con 9 años de experiencia como desarrollador y 5 en la industria digital, Emiliano fundó Eclipse Labs con una visión clara: que cada negocio, sin importar su tamaño, merece acceso a soluciones digitales de primer nivel.
              </p>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: '32px' }}>
                Su enfoque combina profundidad técnica con pensamiento estratégico, no solo construimos lo que pedís, sino lo que realmente necesitás para crecer.
              </p>
              <Link to="/proyectos" className="btn-secondary" style={{ textDecoration: 'none', display: 'inline-block' }}>
                Ver nuestros proyectos →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section ref={section2Ref} className="section-padding" style={{ position: 'relative', zIndex: 1 }}>
        <SectionParticles quantity={50} color="#C0004E" size={0.25} />
        <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 20px' }}>
          <div style={{
            opacity: visible2 ? 1 : 0,
            transform: visible2 ? 'translateY(0)' : 'translateY(24px)',
            transition: 'all 0.6s ease',
            textAlign: 'center',
            marginBottom: '48px',
          }}>
            <span className="eyebrow" style={{ marginBottom: '16px', display: 'block' }}>CÓMO TRABAJAMOS</span>
            <h2 style={{ fontSize: 'clamp(28px, 4vw, 40px)', marginBottom: '24px' }}>La herramienta correcta para cada trabajo</h2>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: '16px', maxWidth: '700px', margin: '0 auto 16px' }}>
              En Eclipse Labs no tenemos religión tecnológica. No usamos React porque está de moda, ni Django porque es lo que conocemos, ni AWS porque es lo más caro. Usamos lo que tiene sentido para cada proyecto, cada cliente, cada problema.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px', marginBottom: '32px' }}>
            {workPrinciples.map((item, i) => (
              <div
                key={item.title}
                className="glass-card work-principle-card"
                style={{
                  padding: '24px',
                  opacity: visible2 ? 1 : 0,
                  transform: visible2 ? 'translateY(0)' : 'translateY(24px)',
                  transition: `all 0.6s ease ${i * 0.1}s`,
                }}
              >
                <h3 style={{ fontSize: '17px', fontWeight: 700, marginBottom: '12px', color: 'var(--text-primary)' }}>{item.title}</h3>
                <p style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.7 }}>{item.text}</p>
              </div>
            ))}
          </div>

          <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, textAlign: 'center', maxWidth: '700px', margin: '0 auto' }}>
            Este principio aplica a todo: elegimos el hosting que tiene sentido para tu escala, el proveedor de email que no te va a cobrar de más, la base de datos que no vas a necesitar migrar en seis meses. Cada decisión técnica se toma pensando en tu negocio a largo plazo, no en lo que es más fácil para nosotros.
          </p>
        </div>
      </section>

      <section ref={section3Ref} className="section-padding" style={{ position: 'relative', zIndex: 1, background: 'var(--bg-surface)' }}>
        <SectionParticles quantity={50} color="#C0004E" size={0.25} />
        <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 20px' }}>
          <div style={{
            textAlign: 'center',
            marginBottom: '48px',
            opacity: visible3 ? 1 : 0,
            transform: visible3 ? 'translateY(0)' : 'translateY(24px)',
            transition: 'all 0.6s ease',
          }}>
            <span className="eyebrow" style={{ marginBottom: '16px', display: 'block' }}>NUESTRA MISIÓN</span>
            <h2 style={{ fontSize: 'clamp(28px, 4vw, 40px)', marginBottom: '16px' }}>Empoderar negocios a través de la tecnología</h2>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, maxWidth: '600px', margin: '0 auto' }}>
              Eclipse Labs nació con el principio de que toda empresa merece herramientas digitales de calidad. No vendemos plantillas ni soluciones genéricas, construimos desde cero, entendiendo cada negocio como único.
            </p>
          </div>

          <div className="values-grid" style={{ maxWidth: '800px', margin: '0 auto' }}>
            {values.map((item, i) => (
              <div
                key={item.title}
                className="value-card"
                style={{
                  opacity: visible3 ? 1 : 0,
                  transform: visible3 ? 'translateY(0)' : 'translateY(16px)',
                  transition: `all 0.5s ease ${i * 0.08}s`,
                }}
              >
                <div className="value-card-glow" />
                <h3 className="value-card-title">{item.title}</h3>
                <p className="value-card-text">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section ref={section4Ref} className="section-padding" style={{ position: 'relative', zIndex: 1 }}>
        <SectionParticles quantity={50} color="#C0004E" size={0.25} />
        <div style={{ maxWidth: '600px', margin: '0 auto', padding: '0 20px', textAlign: 'center' }}>
          <div style={{
            opacity: visible4 ? 1 : 0,
            transform: visible4 ? 'translateY(0)' : 'translateY(24px)',
            transition: 'all 0.6s ease',
          }}>
            <h2 style={{ fontSize: 'clamp(28px, 4vw, 40px)', marginBottom: '16px' }}>Querés trabajar con nosotros?</h2>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: '32px' }}>
              Cotización gratuita, sin compromiso.
            </p>
            <Link to="/contacto" className="btn-primary" style={{ textDecoration: 'none', display: 'inline-block' }}>
              Contactanos
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

function Proyectos() {
  const projects = [
    {
      id: 1,
      title: 'Site Twilight Community',
      eyebrow: 'COMUNIDAD DIGITAL',
      description: 'Plataforma digital integral para una comunidad de roleplay con miles de miembros activos. Construida con un sistema extenso de herramientas de moderación, perfiles de personaje, sistemas de narrativa y paneles de administración en tiempo real.',
      longDescription: 'El desafío era crear una experiencia que se sintiera como un mundo propio, no como un foro genérico. Cada feature fue diseñada pensando en los moderadores y en los jugadores por igual, con flujos de trabajo que reducen la fricción y maximizan la inmersión.',
      tags: ['Vue.js', 'Django', 'Servidores Custom'],
      image: 'https://images.unsplash.com/photo-1614854262318-831574f15f1f?w=800&q=80',
      imageAlt: 'Plataforma de comunidad digital',
      align: 'left',
    },
    {
      id: 2,
      title: 'Insight Grid Analytics',
      eyebrow: 'ANALÍTICA EMPRESARIAL',
      description: 'Plataforma de analítica empresarial con tratamiento de datos en tiempo real y módulos de predicción. Dashboards configurables, alertas automáticas y reportes exportables para equipos de operaciones y management.',
      longDescription: 'Diseñada para equipos que toman decisiones basadas en datos pero no quieren depender de un analista para cada consulta. La interfaz permite construir vistas personalizadas sin escribir una línea de código.',
      tags: ['TailwindCSS', 'Python', 'FastAPI'],
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80',
      imageAlt: 'Dashboard de analítica',
      align: 'right',
    },
    {
      id: 3,
      title: 'LibreCourse',
      eyebrow: 'EDUCACIÓN OPEN SOURCE',
      description: 'Plataforma open-source para empoderar a educadores y comunidades con un sistema moderno de compartir conocimiento. Cursos, módulos, evaluaciones y seguimiento de progreso, todo bajo licencia libre.',
      longDescription: 'Construida con la convicción de que el acceso al conocimiento no debería tener barreras económicas. Cualquier institución puede deployar su propia instancia, personalizar la interfaz y comenzar a publicar contenido en horas.',
      tags: ['TailwindCSS', 'Django', 'FastAPI'],
      image: 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=800&q=80',
      imageAlt: 'Plataforma educativa',
      align: 'left',
    },
  ];

  return (
    <div style={{ position: 'relative' }}>
      <div style={{ position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none' }}>
        <SectionParticles quantity={60} color="#C0004E" size={0.25} />
      </div>

      <section style={{ padding: '160px 24px 80px', textAlign: 'center', position: 'relative', zIndex: 1 }}>
        <span className="eyebrow">PROYECTOS</span>
        <h1 style={{
          fontFamily: "'Plus Jakarta Sans', sans-serif",
          fontWeight: 700,
          fontSize: 'clamp(40px, 6vw, 72px)',
          color: 'var(--text-primary)',
          letterSpacing: '-0.03em',
          margin: '12px 0 16px',
        }}>
          Lo que construimos
        </h1>
        <p style={{
          fontSize: '18px',
          color: 'var(--text-secondary)',
          maxWidth: '520px',
          margin: '0 auto',
          lineHeight: 1.6,
        }}>
          Cada proyecto es una solución única, construida desde cero para resolver problemas reales.
        </p>
      </section>

      {projects.map((project, i) => (
        <ProjectSection key={project.id} project={project} index={i} />
      ))}

      <section style={{ position: 'relative', zIndex: 1, padding: '96px 24px', textAlign: 'center' }}>
        <h2 style={{ fontSize: 'clamp(28px, 4vw, 40px)', marginBottom: '16px' }}>Querés ser parte de estos casos de éxito?</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '32px' }}>
          Cotización gratuita, sin compromiso.
        </p>
        <Link to="/contacto" className="btn-primary" style={{ textDecoration: 'none', display: 'inline-block' }}>
          Contactanos
        </Link>
      </section>
    </div>
  );
}

function ProjectSection({ project, index }) {
  const imageRef = useRef(null);
  const textRef = useRef(null);
  const [imageVisible, setImageVisible] = useState(false);
  const [textVisible, setTextVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setImageVisible(true); },
      { threshold: 0.15 }
    );
    if (imageRef.current) observer.observe(imageRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setTextVisible(true); },
      { threshold: 0.15 }
    );
    if (textRef.current) observer.observe(textRef.current);
    return () => observer.disconnect();
  }, []);

  const imageLeft = project.align === 'left';

  return (
    <section
      className={`project-section ${!imageLeft ? 'image-right' : ''}`}
      style={{
        position: 'relative',
        zIndex: 1,
        padding: '80px clamp(24px, 6vw, 80px)',
        borderTop: index === 0 ? 'none' : '1px solid rgba(255,255,255,0.05)',
      }}
    >
      <div
        className="project-section-inner"
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '64px',
          alignItems: 'center',
          direction: imageLeft ? 'ltr' : 'rtl',
        }}
      >
        <div
          ref={imageRef}
          style={{ direction: 'ltr' }}
          className={`project-image-wrapper ${imageVisible ? 'visible' : ''} ${!imageLeft ? 'project-image-right' : ''}`}
        >
          <div style={{
            position: 'relative',
            borderRadius: '16px',
            overflow: 'hidden',
            aspectRatio: '16/10',
            border: '1px solid rgba(255,255,255,0.07)',
            boxShadow: '0 24px 64px rgba(0,0,0,0.5)',
          }}>
            <img
              src={project.image}
              alt={project.imageAlt}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                display: 'block',
                filter: 'brightness(0.85) saturate(0.9)',
                transition: 'transform 0.6s ease, filter 0.4s ease',
              }}
              className="project-img"
            />
            <div style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(135deg, rgba(139,0,48,0.15) 0%, transparent 60%)',
              pointerEvents: 'none',
            }} />
          </div>
        </div>

        <div
          ref={textRef}
          style={{ direction: 'ltr', display: 'flex', flexDirection: 'column', gap: '20px' }}
          className={`project-text-wrapper ${textVisible ? 'visible' : ''} ${!imageLeft ? 'project-text-left' : ''}`}
        >
          <span className="eyebrow">{project.eyebrow}</span>
          <h2 style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontWeight: 700,
            fontSize: 'clamp(28px, 3.5vw, 42px)',
            color: 'var(--text-primary)',
            letterSpacing: '-0.02em',
            margin: 0,
            lineHeight: 1.1,
          }}>
            {project.title}
          </h2>
          <p style={{
            fontSize: '16px',
            color: 'var(--text-secondary)',
            lineHeight: 1.75,
            margin: 0,
          }}>
            {project.description}
          </p>
          <p style={{
            fontSize: '14px',
            color: 'rgba(122, 102, 112, 0.7)',
            lineHeight: 1.75,
            margin: 0,
            fontStyle: 'italic',
          }}>
            {project.longDescription}
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {project.tags.map(tag => (
              <span key={tag} className="tech-chip">{tag}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Precios() {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      className="pricing-page"
      style={{
        position: 'relative',
        background: 'transparent',
        minHeight: '100vh',
      }}
    >
      <div style={{ position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none' }}>
        <SectionParticles quantity={60} color="#C0004E" size={0.25} />
      </div>

      <div style={{ position: 'relative', zIndex: 1 }}>
        <section className="section-padding" style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ maxWidth: '900px', margin: '0 auto', padding: '80px 20px 0', textAlign: 'center' }}>
            <span className="eyebrow" style={{ marginBottom: '16px', display: 'block' }}>PLANES Y PRECIOS</span>
            <h1 style={{ fontSize: 'clamp(36px, 6vw, 56px)', marginBottom: '16px' }}>Inversión que crece con vos</h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '18px' }}>
              Cada plan está pensado para una etapa real de crecimiento.
            </p>
          </div>
        </section>
        <Pricing full />
      </div>
    </div>
  );
}

function ContactoPage() {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <section className="section-padding" style={{ position: 'relative', zIndex: 1 }}>
        <SectionParticles quantity={40} color="#C0004E" size={0.2} />
        <div style={{ maxWidth: '900px', margin: '0 auto', padding: '80px 20px 0', textAlign: 'center' }}>
          <span className="eyebrow" style={{ marginBottom: '16px', display: 'block' }}>CONTACTO</span>
          <h1 style={{ fontSize: 'clamp(36px, 6vw, 56px)', marginBottom: '16px' }}>Hablemos de tu proyecto</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '18px' }}>
            La primera respuesta llega en menos de 24 horas. Cotización gratuita, sin compromiso.
          </p>
        </div>
      </section>
      <Contact />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <HeroBackground />
      <CustomCursor />
      <Header />
      <main style={{ position: 'relative', zIndex: 1, paddingTop: '80px' }}>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/nosotros" element={<Nosotros />} />
          <Route path="/proyectos" element={<Proyectos />} />
          <Route path="/precios" element={<Precios />} />
          <Route path="/contacto" element={<ContactoPage />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  );
}

export default App;