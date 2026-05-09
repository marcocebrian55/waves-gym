import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { WHATSAPP_NUMBER } from '../config'

const FIELDS = {
  name: { label: 'Nombre', type: 'text', placeholder: 'Tu nombre completo' },
  email: { label: 'Email', type: 'email', placeholder: 'tu@email.com' },
  phone: { label: 'Teléfono (opcional)', type: 'tel', placeholder: '+34 600 000 000' },
}

const PLANS = [
  {
    id: 'hiit',
    icon: '⚡',
    title: 'HIIT / Funcional',
    desc: '7 entrenos semanales',
    detail: 'Cardio, fuerza y movilidad combinados. Máximo rendimiento en poco tiempo.',
    tags: ['Quema grasa', 'Resistencia', 'Explosividad'],
  },
  {
    id: 'powerlifting',
    icon: '🏋️',
    title: 'Básicos Powerlifting',
    desc: '3 sesiones / semana',
    detail: 'Sentadilla, press banca y peso muerto. El sistema más efectivo para ganar fuerza real.',
    tags: ['Fuerza máxima', 'Técnica', 'Hipertrofia'],
  },
]

const validate = (form) => {
  const errors = {}
  if (!form.name.trim()) errors.name = 'El nombre es obligatorio'
  else if (form.name.trim().length < 2) errors.name = 'Nombre demasiado corto'

  if (!form.email.trim()) errors.email = 'El email es obligatorio'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errors.email = 'Email no válido'

  if (form.phone && !/^[\d\s+\-()]{7,}$/.test(form.phone)) errors.phone = 'Teléfono no válido'

  return errors
}

export default function BookingCTA() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })
  const [selectedPlan, setSelectedPlan] = useState('hiit')
  const [form, setForm] = useState({ name: '', email: '', phone: '', time: '', message: '' })
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm(f => ({ ...f, [name]: value }))
    if (touched[name]) {
      const errs = validate({ ...form, [name]: value })
      setErrors(prev => ({ ...prev, [name]: errs[name] }))
    }
  }

  const handleBlur = (e) => {
    const { name } = e.target
    setTouched(t => ({ ...t, [name]: true }))
    const errs = validate(form)
    setErrors(prev => ({ ...prev, [name]: errs[name] }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const errs = validate(form)
    if (Object.keys(errs).length > 0) {
      setErrors(errs)
      setTouched({ name: true, email: true, phone: true })
      return
    }
    setLoading(true)
    await new Promise(r => setTimeout(r, 1000))
    setLoading(false)
    setSent(true)
  }

  const inputStyle = (field) => ({
    background: errors[field] && touched[field] ? 'rgba(26,107,255,0.05)' : 'var(--bg-3)',
    border: `1.5px solid ${errors[field] && touched[field] ? 'var(--accent)' : 'var(--border)'}`,
    borderRadius: '10px',
    padding: '0.85rem 1rem',
    fontSize: '0.9rem',
    color: 'var(--white)',
    fontFamily: 'var(--font-body)',
    width: '100%',
    outline: 'none',
    transition: 'border-color 0.2s, background 0.2s, box-shadow 0.2s',
  })

  const chosenPlan = PLANS.find(p => p.id === selectedPlan)
  const waText = `Hola%2C%20quiero%20reservar%20mi%20clase%20gratuita%20de%20M%C3%A9todo%20Dual%20y%20mi%20planificaci%C3%B3n%20de%20${selectedPlan === 'hiit' ? 'HIIT%20Funcional' : 'Powerlifting%20B%C3%A1sicos'}`

  return (
    <section className="section-pad booking-section" id="reservar" ref={ref}>
      <div className="container">
        <motion.div
          className="booking-inner"
          initial={{ opacity: 0, y: 25 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65 }}
        >
          <span className="label-tag">Primera clase gratis</span>
          <h2 className="section-title">
            Si vas a entrenar,<br />
            <span className="accent">que merezca la pena.</span>
          </h2>
          <p className="section-sub">
            Ven a tu clase gratuita y te llevamos una planificación personalizada de 1 mes —
            sin coste, sin compromiso.
          </p>

          {/* Plan selector */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.55, delay: 0.15 }}
            style={{ width: '100%', maxWidth: '560px', margin: '0 auto 2rem' }}
          >
            {/* Banner regalo */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.6rem',
              background: 'rgba(26,107,255,0.10)',
              border: '1px solid rgba(26,107,255,0.3)',
              borderRadius: '12px',
              padding: '0.7rem 1.1rem',
              marginBottom: '1rem',
            }}>
              <span style={{ fontSize: '1.25rem' }}>🎁</span>
              <div>
                <p style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--white)', marginBottom: '0.1rem' }}>
                  Regalo incluido con tu clase de prueba
                </p>
                <p style={{ fontSize: '0.75rem', color: 'var(--white-55)' }}>
                  Elige tu planificación de 1 mes — te la entregamos el mismo día
                </p>
              </div>
            </div>

            {/* Cards de plan */}
            <div className="booking-plan-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
              {PLANS.map(plan => {
                const active = selectedPlan === plan.id
                return (
                  <motion.button
                    key={plan.id}
                    type="button"
                    onClick={() => setSelectedPlan(plan.id)}
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    style={{
                      background: active ? 'rgba(26,107,255,0.12)' : 'var(--bg-3)',
                      border: `2px solid ${active ? 'var(--accent)' : 'var(--border)'}`,
                      borderRadius: '14px',
                      padding: '1.1rem 1rem',
                      cursor: 'pointer',
                      textAlign: 'left',
                      transition: 'all 0.2s',
                      position: 'relative',
                      overflow: 'hidden',
                    }}
                  >
                    {active && (
                      <motion.div
                        layoutId="plan-glow"
                        style={{
                          position: 'absolute', inset: 0,
                          background: 'radial-gradient(circle at 30% 30%, rgba(26,107,255,0.15), transparent 70%)',
                          pointerEvents: 'none',
                        }}
                      />
                    )}
                    <div style={{ fontSize: '1.6rem', marginBottom: '0.5rem' }}>{plan.icon}</div>
                    <p style={{
                      fontFamily: 'var(--font-display)',
                      fontWeight: 800,
                      fontSize: '1rem',
                      textTransform: 'uppercase',
                      color: active ? 'var(--accent-light)' : 'var(--white)',
                      letterSpacing: '0.03em',
                      marginBottom: '0.2rem',
                    }}>{plan.title}</p>
                    <p style={{ fontSize: '0.72rem', color: 'var(--white-55)', marginBottom: '0.6rem' }}>
                      {plan.desc}
                    </p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.3rem' }}>
                      {plan.tags.map(tag => (
                        <span key={tag} style={{
                          fontSize: '0.65rem',
                          background: active ? 'rgba(26,107,255,0.2)' : 'var(--white-06)',
                          color: active ? 'var(--accent-light)' : 'var(--white-55)',
                          border: `1px solid ${active ? 'rgba(26,107,255,0.3)' : 'var(--border)'}`,
                          borderRadius: '100px',
                          padding: '0.2rem 0.55rem',
                        }}>{tag}</span>
                      ))}
                    </div>
                    {active && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        style={{
                          position: 'absolute', top: 10, right: 10,
                          width: 20, height: 20,
                          background: 'var(--accent)',
                          borderRadius: '50%',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          fontSize: '0.65rem',
                        }}
                      >✓</motion.div>
                    )}
                  </motion.button>
                )
              })}
            </div>

            {/* Detail del plan elegido */}
            <AnimatePresence mode="wait">
              <motion.p
                key={selectedPlan}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25 }}
                style={{
                  fontSize: '0.78rem',
                  color: 'var(--white-55)',
                  textAlign: 'center',
                  marginTop: '0.75rem',
                  lineHeight: 1.6,
                }}
              >
                {chosenPlan.detail}
              </motion.p>
            </AnimatePresence>
          </motion.div>

          {/* Trust signals */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', justifyContent: 'center', marginBottom: '2rem' }}>
            {['✅ Sin permanencia', '🆓 Primera clase gratis', '⚡ Respuesta en 24h', '🔒 Datos protegidos'].map(t => (
              <span key={t} style={{
                fontSize: '0.78rem',
                color: 'var(--white-55)',
                background: 'var(--white-06)',
                border: '1px solid var(--border)',
                borderRadius: '100px',
                padding: '0.3rem 0.85rem',
              }}>{t}</span>
            ))}
          </div>

          <AnimatePresence mode="wait">
            {!sent ? (
              <motion.div key="form" style={{ width: '100%', maxWidth: '500px', margin: '0 auto' }}>
                {/* WhatsApp CTA */}
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=${waText}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp"
                  style={{ display: 'flex', justifyContent: 'center', marginBottom: '1.25rem', width: '100%' }}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                  Reservar por WhatsApp (más rápido)
                </a>

                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.25rem' }}>
                  <div style={{ flex: 1, height: 1, background: 'var(--border)' }} />
                  <span style={{ fontSize: '0.78rem', color: 'var(--white-30)' }}>o con formulario</span>
                  <div style={{ flex: 1, height: 1, background: 'var(--border)' }} />
                </div>

                <form onSubmit={handleSubmit} noValidate>
                  <div className="booking-form-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', marginBottom: '0.75rem' }}>
                    {['name', 'email'].map(field => (
                      <div key={field}>
                        <input
                          type={FIELDS[field].type}
                          name={field}
                          placeholder={FIELDS[field].placeholder}
                          value={form[field]}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          onFocus={e => { e.target.style.borderColor = 'var(--accent)'; e.target.style.boxShadow = '0 0 0 3px rgba(26,107,255,0.12)' }}
                          style={inputStyle(field)}
                          required
                        />
                        {errors[field] && touched[field] && (
                          <motion.p
                            initial={{ opacity: 0, y: -5 }}
                            animate={{ opacity: 1, y: 0 }}
                            style={{ fontSize: '0.72rem', color: 'var(--accent)', marginTop: '0.3rem', textAlign: 'left' }}
                          >
                            {errors[field]}
                          </motion.p>
                        )}
                      </div>
                    ))}
                  </div>

                  <div style={{ marginBottom: '0.75rem' }}>
                    <input
                      type="tel"
                      name="phone"
                      placeholder="+34 600 000 000 (opcional)"
                      value={form.phone}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      onFocus={e => { e.target.style.borderColor = 'var(--accent)'; e.target.style.boxShadow = '0 0 0 3px rgba(26,107,255,0.12)' }}
                      style={inputStyle('phone')}
                    />
                    {errors.phone && touched.phone && (
                      <p style={{ fontSize: '0.72rem', color: 'var(--accent)', marginTop: '0.3rem' }}>{errors.phone}</p>
                    )}
                  </div>

                  <select
                    name="time"
                    value={form.time}
                    onChange={handleChange}
                    style={{ ...inputStyle('time'), marginBottom: '0.75rem', cursor: 'pointer' }}
                  >
                    <option value="">Horario preferido (opcional)</option>
                    <optgroup label="Martes">
                      {['07:00','09:30','18:00','19:30','21:00'].map(t => (
                        <option key={'mar-'+t} value={'mar-'+t}>Martes {t}</option>
                      ))}
                    </optgroup>
                    <optgroup label="Jueves">
                      {['07:00','09:30','18:00','19:30','21:00'].map(t => (
                        <option key={'jue-'+t} value={'jue-'+t}>Jueves {t}</option>
                      ))}
                    </optgroup>
                  </select>

                  <textarea
                    name="message"
                    placeholder="¿Alguna duda o comentario? (opcional)"
                    value={form.message}
                    onChange={handleChange}
                    rows={3}
                    onFocus={e => { e.target.style.borderColor = 'var(--accent)'; e.target.style.boxShadow = '0 0 0 3px rgba(26,107,255,0.12)' }}
                    onBlur={e => { e.target.style.borderColor = 'var(--border)'; e.target.style.boxShadow = 'none' }}
                    style={{ ...inputStyle('message'), resize: 'vertical', marginBottom: '1rem' }}
                  />

                  {/* Plan summary before submit */}
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.6rem',
                    background: 'rgba(26,107,255,0.08)',
                    border: '1px solid rgba(26,107,255,0.2)',
                    borderRadius: '10px',
                    padding: '0.6rem 0.9rem',
                    marginBottom: '1rem',
                    fontSize: '0.78rem',
                    color: 'var(--white-55)',
                  }}>
                    <span style={{ fontSize: '1rem' }}>{chosenPlan.icon}</span>
                    <span>
                      Tu planificación: <strong style={{ color: 'var(--accent-light)' }}>{chosenPlan.title}</strong> — {chosenPlan.desc}
                    </span>
                  </div>

                  <button
                    type="submit"
                    className="btn-primary"
                    style={{ width: '100%', justifyContent: 'center', padding: '1rem' }}
                    disabled={loading}
                  >
                    {loading ? (
                      <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <span style={{
                          width: 16, height: 16,
                          border: '2px solid rgba(255,255,255,0.3)',
                          borderTopColor: '#fff',
                          borderRadius: '50%',
                          animation: 'spin 0.7s linear infinite',
                          display: 'inline-block',
                        }} />
                        Enviando...
                      </span>
                    ) : 'Reservar mi clase gratis + planificación →'}
                  </button>

                  <p style={{ fontSize: '0.72rem', color: 'var(--white-30)', marginTop: '0.75rem', textAlign: 'center' }}>
                    Al enviar aceptas nuestra{' '}
                    <button
                      type="button"
                      style={{ background: 'none', border: 'none', color: 'var(--accent)', cursor: 'pointer', textDecoration: 'underline', fontSize: 'inherit', padding: 0 }}
                    >política de privacidad</button>.
                    Nunca spam, nunca cesión de datos.
                  </p>
                </form>
              </motion.div>
            ) : (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, type: 'spring' }}
                style={{
                  background: 'var(--accent-dim)',
                  border: '1px solid var(--accent-border)',
                  borderRadius: 'var(--radius-lg)',
                  padding: '3rem 2rem',
                  width: '100%',
                  maxWidth: '480px',
                  margin: '0 auto',
                  textAlign: 'center',
                }}
              >
                <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🎉</div>
                <h3 style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.8rem',
                  fontWeight: 900,
                  textTransform: 'uppercase',
                  marginBottom: '0.5rem',
                }}>
                  ¡Solicitud recibida!
                </h3>
                <p style={{ fontSize: '0.85rem', color: 'var(--accent-light)', fontWeight: 600, marginBottom: '1rem' }}>
                  {chosenPlan.icon} Planificación {chosenPlan.title} reservada
                </p>
                <p style={{ color: 'var(--white-55)', fontSize: '0.92rem', lineHeight: 1.7, marginBottom: '1.75rem' }}>
                  Te contactamos en menos de 24h para confirmar tu plaza y mandarte tu planificación personalizada. Si tienes prisa, escríbenos por WhatsApp directamente.
                </p>
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=${waText}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp"
                  style={{ display: 'inline-flex' }}
                >
                  💬 Confirmar por WhatsApp
                </a>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
