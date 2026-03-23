import { useEffect, useRef, useState } from 'react';
import { Mail, MessageCircle, Copy, Check, Calendar } from 'lucide-react';
import { SectionParticles } from './ui/section-particles';

export default function Contact() {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const [copied, setCopied] = useState({ email: false, discord: false });
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    company: '',
    plan: '',
    message: '',
  });
  const [formStatus, setFormStatus] = useState('idle');

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
        }
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }
    return () => observer.disconnect();
  }, []);

  const handleCopy = (type, value) => {
    navigator.clipboard.writeText(value);
    setCopied({ ...copied, [type]: true });
    setTimeout(() => setCopied({ ...copied, [type]: false }), 2000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormStatus('loading');
    setTimeout(() => {
      setFormStatus('success');
      setFormState({ name: '', email: '', company: '', plan: '', message: '' });
    }, 1500);
  };

  return (
    <section
      id="contacto"
      ref={sectionRef}
      className="section-padding"
      style={{
        position: 'relative',
        zIndex: 1,
        background: 'var(--bg-surface)',
      }}
    >
      <SectionParticles quantity={40} color="#C0004E" size={0.2} />
      <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '0 20px', position: 'relative', zIndex: 1 }}>
        <div
          style={{
            textAlign: 'center',
            marginBottom: '64px',
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateY(0)' : 'translateY(24px)',
            transition: 'opacity 0.6s ease, transform 0.6s ease',
          }}
        >
          <span className="eyebrow" style={{ marginBottom: '16px', display: 'block' }}>
            Contacto
          </span>
          <h2 style={{ fontSize: 'clamp(32px, 5vw, 48px)', marginBottom: '16px' }}>
            Hablemos de tu proyecto
          </h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '500px', margin: '0 auto' }}>
            Respondemos en menos de 24 horas. La primera consulta es gratis y sin compromiso.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
            gap: '48px',
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateY(0)' : 'translateY(24px)',
            transition: 'opacity 0.6s ease 0.2s, transform 0.6s ease 0.2s',
          }}
        >
          <div>
            <div className="glass-card" style={{ padding: '32px', marginBottom: '32px' }}>
              <h3 style={{ fontSize: '20px', marginBottom: '24px' }}>Datos de contacto</h3>
              
              <div style={{ marginBottom: '20px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
                  <Mail size={20} style={{ color: 'var(--accent-bright)' }} />
                  <span style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>Email</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <span style={{ fontSize: '16px' }}>hola@eclipselabs.dev</span>
                  <button
                    onClick={() => handleCopy('email', 'hola@eclipselabs.dev')}
                    style={{
                      background: 'rgba(255,255,255,0.06)',
                      border: '1px solid var(--border-muted)',
                      borderRadius: '6px',
                      padding: '6px 12px',
                      fontSize: '12px',
                      color: copied.email ? 'var(--accent-bright)' : 'var(--text-secondary)',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4px',
                      transition: 'all 0.2s ease',
                    }}
                  >
                    {copied.email ? <Check size={12} /> : <Copy size={12} />}
                    {copied.email ? '¡Copiado!' : 'Copiar'}
                  </button>
                </div>
              </div>

              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
                  <MessageCircle size={20} style={{ color: 'var(--accent-bright)' }} />
                  <span style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>Discord</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <span style={{ fontSize: '16px' }}>emiliano_eg</span>
                  <button
                    onClick={() => handleCopy('discord', 'emiliano_eg')}
                    style={{
                      background: 'rgba(255,255,255,0.06)',
                      border: '1px solid var(--border-muted)',
                      borderRadius: '6px',
                      padding: '6px 12px',
                      fontSize: '12px',
                      color: copied.discord ? 'var(--accent-bright)' : 'var(--text-secondary)',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4px',
                      transition: 'all 0.2s ease',
                    }}
                  >
                    {copied.discord ? <Check size={12} /> : <Copy size={12} />}
                    {copied.discord ? '¡Copiado!' : 'Copiar'}
                  </button>
                </div>
              </div>
            </div>

            <div style={{ marginBottom: '24px' }}>
              {[
                { icon: <Check size={16} style={{ color: 'var(--accent-bright)' }} />, text: 'Respuesta en menos de 24 horas' },
                { icon: <Check size={16} style={{ color: 'var(--accent-bright)' }} />, text: 'Cotizacion gratuita' },
                { icon: <Check size={16} style={{ color: 'var(--accent-bright)' }} />, text: 'Seguro y confidencial' },
              ].map((badge) => (
                <div
                  key={badge.text}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    padding: '10px 0',
                    fontSize: '14px',
                    color: 'var(--text-secondary)',
                  }}
                >
                  {badge.icon}
                  {badge.text}
                </div>
              ))}
            </div>

            <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '20px' }}>
              Preferís hablar directo? Agendá una llamada de estrategia gratuita de 30 minutos y exploramos juntos cómo podemos hacer crecer tu negocio.
            </p>

            <button className="btn-secondary" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Calendar size={18} />
              Agendar llamada gratuita
            </button>
          </div>

          <div className="glass-card" style={{ padding: '32px' }}>
            {formStatus === 'success' ? (
              <div style={{ textAlign: 'center', padding: '40px 0' }}>
                <div style={{ fontSize: '48px', marginBottom: '16px' }}>🎯</div>
                <h3 style={{ fontSize: '24px', marginBottom: '12px', color: 'var(--accent-bright)' }}>
                  ¡Mensaje enviado!
                </h3>
                <p style={{ color: 'var(--text-secondary)' }}>
                  Te contactamos pronto.
                </p>
              </div>
            ) : (
              <div>
                <h3 style={{ fontSize: '20px', marginBottom: '24px' }}>Enviar mensaje</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '14px', marginBottom: '8px', color: 'var(--text-secondary)' }}>
                      Nombre completo
                    </label>
                    <input
                      type="text"
                      className="input-field"
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      placeholder="Tu nombre"
                    />
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '14px', marginBottom: '8px', color: 'var(--text-secondary)' }}>
                      Email
                    </label>
                    <input
                      type="email"
                      className="input-field"
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      placeholder="tu@email.com"
                    />
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '14px', marginBottom: '8px', color: 'var(--text-secondary)' }}>
                      Empresa u organización <span style={{ opacity: 0.6 }}>(opcional)</span>
                    </label>
                    <input
                      type="text"
                      className="input-field"
                      value={formState.company}
                      onChange={(e) => setFormState({ ...formState, company: e.target.value })}
                      placeholder="Nombre de tu empresa"
                    />
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '14px', marginBottom: '8px', color: 'var(--text-secondary)' }}>
                      Plan de interés
                    </label>
                    <select
                      className="input-field"
                      value={formState.plan}
                      onChange={(e) => setFormState({ ...formState, plan: e.target.value })}
                      style={{ cursor: 'pointer' }}
                    >
                      <option value="">Seleccionar plan</option>
                      <option value="starter">Starter</option>
                      <option value="growth">Growth</option>
                      <option value="studio">Studio</option>
                      <option value="orion">Orion Enterprise</option>
                      <option value="social">Social</option>
                      <option value="unsure">Todavía no sé</option>
                    </select>
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '14px', marginBottom: '8px', color: 'var(--text-secondary)' }}>
                      Mensaje
                    </label>
                    <textarea
                      className="input-field"
                      rows={4}
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      placeholder="Contanos sobre tu proyecto, tus objetivos, o cualquier consulta que tengas."
                      style={{ resize: 'vertical', minHeight: '100px' }}
                    />
                  </div>

                  <button
                    onClick={handleSubmit}
                    disabled={formStatus === 'loading'}
                    className="btn-primary"
                    style={{
                      width: '100%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '8px',
                      opacity: formStatus === 'loading' ? 0.7 : 1,
                    }}
                  >
                    {formStatus === 'loading' ? (
                      <>
                        <span style={{ animation: 'spin 1s linear infinite' }}>⏳</span>
                        Enviando...
                      </>
                    ) : (
                      'Enviar mensaje'
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </section>
  );
}