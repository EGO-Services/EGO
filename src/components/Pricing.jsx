import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, X, Calendar, Palette, PenTool, BarChart2, MessageCircle, User, Grid, Hash, ChevronDown, AlertCircle } from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './ui/accordion';
import { GlowCard } from './ui/spotlight-card';
import { BillingToggle, PricingCard } from './ui/pricing-toggle';

export default function Pricing({ full = false, preview = false }) {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const [billing, setBilling] = useState('monthly');
  const prevBillingRef = useRef(null);

  const handleBillingChange = (v) => {
    prevBillingRef.current = billing;
    setBilling(v);
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const plans = [
    {
      id: 'social',
      name: 'Social',
      description: 'Para negocios que quieren activar su marca en Instagram de forma profesional.',
      priceMonthly: billing === 'monthly' ? '$100' : '$85',
      priceAnnual: billing === 'annual' ? '$85' : '$100',
      setupMonthly: null,
      setupAnnual: null,
      popular: false,
      social: true,
      features: [
        'Calendario de contenido mensual',
        'Diseño gráfico con identidad de marca',
        'Copywriting para cada publicación',
        'Hasta 12 publicaciones por mes',
        'Gestión de comentarios y mensajes directos',
        'Optimización de perfil y bio',
        'Estrategia de hashtags por industria',
        'Reporte mensual de métricas',
        'Soporte por email (48hs)',
      ],
      cta: 'Contratar Social',
    },
    {
      id: 'starter',
      name: 'Starter',
      description: 'Para pequeños negocios y emprendimientos que necesitan presencia online.',
      priceMonthly: billing === 'monthly' ? '$120' : '$102',
      priceAnnual: billing === 'annual' ? '$102' : '$120',
      setupMonthly: '$800',
      setupAnnual: '$680',
      popular: false,
      features: [
        'Landing o sitio de presentación hasta 8 páginas',
        'Panel admin básico con vista API',
        'Hosting + SSL incluido',
        'SLA incluido',
        'SEO básico (meta tags, Google Search Console)',
        'Soporte por email (24hs)',
        '1 cambio por mes incluido',
      ],
      cta: 'Empezar ahora',
    },
    {
      id: 'growth',
      name: 'Growth',
      description: 'Para negocios en crecimiento que necesitan una plataforma robusta.',
      priceMonthly: billing === 'monthly' ? '$300' : '$255',
      priceAnnual: billing === 'annual' ? '$255' : '$300',
      setupMonthly: '$1,500',
      setupAnnual: '$1,275',
      popular: true,
      features: [
        'Web app con backend y base de datos',
        'E-commerce o gestión de datos',
        'Hasta 15 páginas estáticas',
        'SEO avanzado + Google Analytics + optimización de velocidad',
        'Hosting premium + backup diario',
        'Suite de A/B testing',
        'Herramientas de optimización de conversión',
        'Soporte por email y chat (12hs)',
        '5 cambios por mes incluidos',
      ],
      cta: 'Elegir Growth',
    },
    {
      id: 'studio',
      name: 'Studio',
      description: 'Para negocios establecidos que necesitan una solución digital completa.',
      priceMonthly: billing === 'monthly' ? '$700' : '$595',
      priceAnnual: billing === 'annual' ? '$595' : '$700',
      setupMonthly: '$3,500',
      setupAnnual: '$2,975',
      popular: false,
      features: [
        'Web + apps de escritorio con Electron',
        'API e integraciones con terceros',
        'SEO completo + analítica avanzada',
        'Hosting premium + backup diario',
        'Reportes mensuales de performance',
        'Soporte por email, chat y llamada (4hs)',
        'Integraciones custom disponibles',
        'Redes sociales incluido',
        'Cambios ilimitados (10-15hs/mes)',
      ],
      cta: 'Ir con Studio',
    },
  ];

  const displayPlans = preview ? [plans[1], plans[2]] : plans;

  const socialFeatures = [
    { icon: Calendar,       title: 'Calendario de contenido mensual', text: 'Planificamos cada publicación con anticipación, alineada a tus objetivos de negocio y al ritmo de tu industria.' },
    { icon: Palette,        title: 'Diseño gráfico con tu identidad', text: 'Piezas visuales coherentes con tu paleta, tipografía y voz de marca. Nada genérico, todo a medida.' },
    { icon: PenTool,        title: 'Copywriting para cada post', text: 'Textos pensados para generar engagement real. No relleno, no frases vacías, no IA sin criterio.' },
    { icon: BarChart2,      title: 'Reporte mensual de métricas', text: 'Alcance, interacciones, crecimiento de seguidores y sugerencias concretas de mejora cada mes.' },
    { icon: MessageCircle,  title: 'Gestión de comentarios', text: 'Respondemos comentarios y mensajes directos para mantener tu comunidad activa y tu reputación intacta.' },
    { icon: User,           title: 'Optimización de perfil y bio', text: 'Bio, destacados, links y estética del feed alineados con tu marca. Primera impresión que convierte.' },
    { icon: Grid,           title: 'Hasta 12 publicaciones por mes', text: 'Feed y stories coordinados con coherencia visual y narrativa. Consistencia que construye audiencia.' },
    { icon: Hash,           title: 'Estrategia de hashtags', text: 'Investigación de hashtags relevantes para tu industria y tu audiencia objetivo. Alcance orgánico real.' },
  ];

  const orionBadges = [
    'Desarrollo Custom',
    'Integración de Sistemas',
    'Soporte dedicado, respuesta inmediata',
    'SLA Enterprise',
  ];

  const faqs = [
    { q: "¿Qué es un cambio?", a: "Un cambio es un ajuste menor sobre tu sitio o app. Actualizar texto o imágenes, ajustar colores, fonts o layout, pequeños tweaks de API, corrección de bugs de UI. Precio: $25 USD por cambio." },
    { q: "¿Qué es un upgrade?", a: "Un upgrade es un cambio funcional mayor o una nueva feature. Agregar módulos al backend, desarrollar nuevas funcionalidades en la web app, integraciones custom o automatizaciones, refactoring de código para nuevas capacidades. Desde $150 USD por upgrade, incluye 2 cambios. Upgrades complejos se cotizan individualmente." },
    { q: "¿Cuántos cambios están incluidos por plan?", a: "Social: sin cambios incluidos, servicio de contenido solamente. Starter: 1 cambio por mes. Growth: 5 cambios por mes. Studio: cambios ilimitados dentro de 10 a 15 horas mensuales. Orion: ilimitados, acuerdo custom." },
    { q: "¿Puedo comprar cambios o upgrades extra?", a: "Sí. Cambios: $25 USD cada uno. Upgrades: desde $150 USD cada uno. Upgrades complejos se cotizan individualmente." },
    { q: "¿Cómo solicito cambios o upgrades?", a: "Enviás la solicitud por email o panel admin. Confirmamos si es un cambio o upgrade. El trabajo se agenda dentro del timeframe de tu plan." },
    { q: "¿Puedo cambiar de plan más adelante?", a: "Sí, en cualquier momento. Podés subir de plan para acceder a más cambios, features avanzadas como apps Electron o integraciones custom." },
    { q: "¿Qué métodos de pago aceptan?", a: "Tarjetas de crédito y débito (Visa, MasterCard, American Express), PayPal y transferencia bancaria para planes anuales. Todos los pagos se procesan de forma segura." },
    { q: "¿Ofrecen descuentos por volumen?", a: "Sí. Para planes anuales aplicamos un 15% de descuento automáticamente. Para clientes enterprise o proyectos de largo plazo, contactanos para discutir pricing personalizado." },
    { q: "¿Cómo funciona el soporte?", a: "El soporte varía por plan en canales y tiempos de respuesta cotidianos: Social: email con respuesta en 48hs. Starter: email con respuesta en 24hs. Growth: email y chat con respuesta en 12hs. Studio: email, chat y llamadas con respuesta en 4hs. Orion: soporte dedicado con respuesta inmediata. Ante caídas o incidentes críticos, todos los planes tienen respuesta garantizada en menos de 4 horas, sin importar el horario ni el día." },
    { q: "¿Qué pasa si supero mis límites?", a: "Te avisamos cuando te estés acercando al límite. Para picos ocasionales no cobramos extra. Si los excesos son consistentes, recomendamos subir al plan que mejor se adapte." },
    { q: "¿Qué incluye la cuota inicial?", a: "Configuración inicial, onboarding, integración de sistemas y deployment. Tu solución queda lista y optimizada desde el primer día." },
    { q: "¿Qué incluye el servicio de redes sociales?", a: "Calendario de contenido mensual, diseño gráfico con tu identidad de marca, copywriting para cada publicación, hasta 12 posts por mes, gestión de comentarios y mensajes directos, optimización de perfil y estrategia de hashtags por industria." },
  ];

  const tableRows = {
    visible: [
      { feature: 'Páginas estáticas',         social: '—',   starter: 'Hasta 8',     growth: 'Hasta 15',    studio: 'Ilimitadas', orion: 'Custom' },
      { feature: 'Web App con backend',        social: false, starter: false,        growth: true,          studio: true,         orion: true },
      { feature: 'Hosting + SSL',              social: false, starter: true,          growth: true,          studio: true,         orion: true },
      { feature: 'SLA incluido',               social: false, starter: true,          growth: true,          studio: true,         orion: true },
      { feature: 'Cambios incluidos',          social: '—',   starter: '1/mes',       growth: '5/mes',       studio: 'Ilimitados', orion: 'Ilimitados' },
      { feature: 'Redes sociales',              social: true,  starter: '+$80',       growth: '+$60',        studio: 'Incluido',   orion: 'Incluido' },
    ],
    hidden: [
      { feature: 'App Electron (desktop)',     social: false, starter: false,        growth: false,         studio: true,         orion: true },
      { feature: 'E-commerce',                social: false, starter: false,        growth: true,          studio: true,         orion: true },
      { feature: 'SEO',                      social: false, starter: 'Básico',      growth: 'Avanzado',    studio: 'Completo',   orion: 'Completo' },
      { feature: 'API e integraciones',        social: false, starter: 'Básicas',    growth: 'Estándar',    studio: 'Completas',  orion: 'Full Custom' },
      { feature: 'Backup diario',             social: false, starter: false,        growth: true,          studio: true,         orion: true },
      { feature: 'A/B Testing',               social: false, starter: false,        growth: true,          studio: true,         orion: true },
      { feature: 'Reportes de performance',  social: false, starter: false,        growth: false,         studio: true,         orion: true },
      { feature: 'Soporte',                  social: 'Email (48hs)', starter: 'Email (24hs)', growth: 'Email + chat (12hs)', studio: 'Email + chat + llamada (4hs)', orion: 'Dedicado, inmediato' },
      { feature: 'Optimización de velocidad',  social: false, starter: false,        growth: true,          studio: true,         orion: true },
      { feature: 'Panel admin',              social: false, starter: 'Básico',     growth: 'Completo',    studio: 'Completo',   orion: 'Custom' },
      { feature: 'Cuota Inicial',              social: '—',   starter: '$800',       growth: '$1,500',      studio: '$3,500',     orion: 'Custom' },
      { feature: 'Precio mensual',           social: '$100', starter: '$120',       growth: '$300',        studio: '$700',       orion: 'Custom' },
    ],
  };

  function CellValue({ value }) {
    if (value === true) return <Check size={15} color="var(--accent-bright)" strokeWidth={2.5} />;
    if (value === false) return <X size={14} color="rgba(255,255,255,0.2)" strokeWidth={2} />;
    return (
      <span style={{
        fontSize: '13px',
        color: value === '—' ? 'rgba(255,255,255,0.2)' : 'var(--text-secondary)',
        fontFamily: "'Plus Jakarta Sans', sans-serif",
      }}>
        {value}
      </span>
    );
  }

  function ComparisonTable() {
    const [expanded, setExpanded] = useState(false);
    const cols = ['', 'Social', 'Starter', 'Growth', 'Studio', 'Orion'];

    const renderRow = (row, i) => (
      <tr
        key={i}
        style={{ borderBottom: '1px solid rgba(255,255,255,0.05)', transition: 'background 0.15s ease' }}
        onMouseEnter={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.02)')}
        onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
      >
        <td style={{ padding: '14px 16px', fontSize: '14px', color: 'var(--text-primary)', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 500, textAlign: 'left' }}>
          {row.feature}
        </td>
        {['social', 'starter', 'growth', 'studio', 'orion'].map(plan => (
          <td key={plan} style={{ padding: '14px 16px', textAlign: 'center', verticalAlign: 'middle' }}>
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
              <CellValue value={row[plan]} />
            </div>
          </td>
        ))}
      </tr>
    );

    return (
      <div style={{ width: '100%' }}>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', tableLayout: 'fixed' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid rgba(139,0,48,0.3)' }}>
                {cols.map((col, i) => (
                  <th key={i} style={{
                    padding: '14px 16px',
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontWeight: 700,
                    fontSize: i === 0 ? '13px' : '14px',
                    color: i === 0 ? 'var(--text-secondary)' : 'var(--text-primary)',
                    textAlign: i === 0 ? 'left' : 'center',
                    width: i === 0 ? '22%' : '15.6%',
                    background: i === 3 ? 'rgba(139,0,48,0.08)' : 'transparent',
                    borderRadius: i === 3 ? '8px 8px 0 0' : '0',
                  }}>
                    {col}
                    {i === 3 && (
                      <div style={{ fontSize: '10px', color: 'var(--accent-bright)', fontWeight: 500, marginTop: '2px' }}>
                        Popular
                      </div>
                    )}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {tableRows.visible.map((row, i) => renderRow(row, i))}
            </tbody>
            {expanded && (
              <tbody style={{ animation: 'fadeIn 0.3s ease' }}>
                {tableRows.hidden.map((row, i) => renderRow(row, i))}
              </tbody>
            )}
          </table>
        </div>
        <button
          onClick={() => setExpanded(prev => !prev)}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            margin: '16px auto 0',
            background: 'transparent',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: '9999px',
            padding: '8px 20px',
            color: 'var(--text-secondary)',
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontSize: '13px',
            fontWeight: 500,
            cursor: 'pointer',
            transition: 'border-color 0.2s ease, color 0.2s ease',
          }}
          onMouseEnter={e => {
            e.currentTarget.style.borderColor = 'rgba(139,0,48,0.5)';
            e.currentTarget.style.color = 'var(--text-primary)';
          }}
          onMouseLeave={e => {
            e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)';
            e.currentTarget.style.color = 'var(--text-secondary)';
          }}
        >
          {expanded ? 'Ver menos' : 'Ver comparativa completa'}
          <ChevronDown size={14} style={{ transition: 'transform 0.25s ease', transform: expanded ? 'rotate(180deg)' : 'rotate(0deg)' }} />
        </button>
      </div>
    );
  }

  return (
    <section id="precios" ref={sectionRef} className="section-padding" style={{ position: 'relative', zIndex: 1 }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
        <div style={{ textAlign: 'center', marginBottom: '48px', opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(24px)', transition: 'all 0.6s ease' }}>
          <span className="eyebrow" style={{ marginBottom: '16px', display: 'block' }}>{full ? 'Planes y Precios' : 'Planes'}</span>
          <h2 style={{ fontSize: 'clamp(32px, 5vw, 48px)', marginBottom: '16px' }}>Inversión que crece con vos</h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '500px', margin: '0 auto' }}>{full ? 'Cada plan está pensado para una etapa real de crecimiento.' : 'Precios transparentes, sin letras chilas.'}</p>
        </div>

        {full && (
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '48px' }}>
          <BillingToggle billing={billing} onChange={handleBillingChange} />
        </div>
        )}

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '24px', marginBottom: preview ? '32px' : '0' }}>
          {displayPlans.map((plan, i) => (
            <PricingCard key={plan.id} plan={plan} billing={billing} prevBilling={prevBillingRef.current} />
          ))}
        </div>

        {full && (
          <div style={{
            display: 'flex',
            alignItems: 'flex-start',
            gap: '12px',
            maxWidth: '640px',
            margin: '24px auto 0',
            padding: '16px 20px',
            borderRadius: '12px',
            background: 'rgba(139, 0, 48, 0.06)',
            border: '1px solid rgba(139, 0, 48, 0.15)',
          }}>
            <AlertCircle size={16} color="var(--accent-bright)" style={{ flexShrink: 0, marginTop: '2px' }} />
            <p style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: '13px',
              color: 'var(--text-secondary)',
              lineHeight: 1.65,
              margin: 0,
            }}>
              Ante caídas o incidentes críticos, todos los planes tienen respuesta
              garantizada en menos de 4 horas, sin importar el horario.
            </p>
          </div>
        )}

        {preview && (
        <div style={{ textAlign: 'center' }}>
          <Link to="/precios" className="btn-secondary" style={{ textDecoration: 'none', display: 'inline-block', border: '1px solid var(--accent-primary)', color: 'var(--accent-bright)' }}>Ver todos los planes</Link>
        </div>
        )}

        {full && (
        <>
          <div className="orion-banner">
            <div className="orion-shine-border" />
            <div className="orion-banner-inner">
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '10px' }}>
                <span className="eyebrow" style={{ textAlign: 'left' }}>ENTERPRISE</span>
                <h3 style={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontWeight: 700,
                  fontSize: 'clamp(20px, 2.5vw, 28px)',
                  color: 'white',
                  margin: 0,
                  letterSpacing: '-0.02em',
                  lineHeight: 1.1,
                  textAlign: 'left',
                }}>
                  Orion Enterprise
                </h3>
                <p style={{
                  fontSize: '14px',
                  color: 'rgba(255,255,255,0.7)',
                  lineHeight: 1.6,
                  maxWidth: '480px',
                  margin: 0,
                  textAlign: 'left',
                }}>
                  Desarrollo completamente custom para proyectos a gran escala.
                  Soporte dedicado, cambios ilimitados y SLA enterprise.
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'flex-start', gap: '8px', marginTop: '4px' }}>
                  {orionBadges.map((badge, i) => (
                    <span key={i} className="orion-badge">
                      {badge}
                    </span>
                  ))}
                </div>
              </div>
              <div style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-end',
                justifyContent: 'center',
                gap: '8px',
                flexShrink: 0,
              }}>
                <span style={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontWeight: 700,
                  fontSize: '24px',
                  color: 'white',
                  lineHeight: 1,
                }}>
                  A medida
                </span>
                <span style={{
                  fontSize: '12px',
                  color: 'rgba(255,255,255,0.4)',
                  marginBottom: '4px',
                }}>
                  Cotización personalizada
                </span>
                <a href="/contacto" style={{ textDecoration: 'none' }}>
                  <button className="orion-cta-btn">
                    <span className="orion-cta-text">Hablar con nosotros</span>
                    <span className="orion-cta-arrow">→</span>
                    <span className="orion-cta-shine-el" />
                  </button>
                </a>
              </div>
            </div>
          </div>

          <div style={{ marginTop: '64px' }}>
            <div style={{ textAlign: 'center', marginBottom: '48px' }}>
              <span className="eyebrow" style={{ marginBottom: '16px', display: 'block' }}>REDES SOCIALES</span>
              <h3 style={{ fontSize: 'clamp(28px, 4vw, 36px)', marginBottom: '16px' }}>Tu marca, activa y consistente</h3>
              <p style={{ color: 'var(--text-secondary)', textAlign: 'center', maxWidth: '600px', margin: '0 auto 40px' }}>Nos encargamos de que tu presencia en redes sea profesional, estratégica y constante.</p>
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '16px', marginBottom: '48px' }}>
              {socialFeatures.map((feature, i) => (
                <GlowCard
                  key={i}
                  glowColor="red"
                  customSize={true}
                  className="w-full"
                >
                  <div style={{
                    padding: '22px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '12px',
                    height: '100%',
                  }}>
                    <div style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: '10px',
                      background: 'rgba(139, 0, 48, 0.2)',
                      border: '1px solid rgba(139, 0, 48, 0.3)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}>
                      <feature.icon size={16} color="var(--accent-bright)" strokeWidth={1.5} />
                    </div>
                    <h4 style={{
                      fontFamily: "'Plus Jakarta Sans', sans-serif",
                      fontWeight: 700,
                      fontSize: '14px',
                      color: 'var(--text-primary)',
                      margin: 0,
                    }}>
                      {feature.title}
                    </h4>
                    <p style={{
                      fontSize: '13px',
                      color: 'var(--text-secondary)',
                      lineHeight: 1.65,
                      margin: 0,
                    }}>
                      {feature.text}
                    </p>
                  </div>
                </GlowCard>
              ))}
            </div>
          </div>

          <div style={{ margin: '64px 0', opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(24px)', transition: 'all 0.6s ease 0.5s' }}>
            <h3 style={{ fontSize: '24px', textAlign: 'center', marginBottom: '32px' }}>Comparativa</h3>
            <div className="glass-card" style={{ overflow: 'auto', background: 'var(--glass-bg)', border: '1px solid var(--border-muted)', padding: '24px' }}>
              <ComparisonTable />
            </div>
          </div>

          <div style={{ opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(24px)', transition: 'all 0.6s ease 0.7s' }}>
            <h3 style={{ fontSize: '24px', textAlign: 'center', marginBottom: '32px' }}>Preguntas frequentes</h3>
            <div style={{ maxWidth: '800px', margin: '0 auto' }}>
              <Accordion type="single" collapsible>
                {faqs.map((faq, i) => (
                  <AccordionItem key={i} value={`item-${i}`}>
                    <AccordionTrigger>
                      {faq.q}
                    </AccordionTrigger>
                    <AccordionContent>
                      {faq.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </>
        )}
      </div>
    </section>
  );
}