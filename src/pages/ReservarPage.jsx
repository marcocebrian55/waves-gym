import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { WHATSAPP_NUMBER, GYM_INSTAGRAM } from '../config'

/* ─── Datos de los dos programas ─── */
const PROGRAMS = [
  {
    id: 'dual',
    emoji: '⚡',
    label: 'Método Dual',
    tag: 'Fuerza + HIIT',
    headline: 'Entrena fuerte. Quema de verdad.',
    desc: 'Una sesión de 60 minutos que combina entrenamiento de fuerza y cardio de alta intensidad. Estructura, progresión y grupos de máximo 8 personas.',
    gift: {
      icon: '📋',
      title: 'Planificación semanal HIIT/Funcional',
      detail: '7 entrenos semanales personalizados — para seguir progresando los días que no tienes clase.',
    },
    perks: [
      'Sesión completa de 60 min guiada',
      'Máximo 8 personas por grupo',
      'Fuerza + cardio en una sola hora',
      'Planificación semanal de regalo',
    ],
    color: '#1A6BFF',
    waMsg: 'Hola%2C%20quiero%20reservar%20mi%20sesi%C3%B3n%20gratuita%20de%20M%C3%A9todo%20Dual%20y%20recibir%20mi%20planificaci%C3%B3n%20semanal%20de%20regalo',
  },
  {
    id: 'powerlifting',
    emoji: '🏋️',
    label: 'Powerlifting',
    tag: 'Los 3 básicos',
    headline: 'Sentadilla. Banca. Muerto.',
    desc: 'Aprende los tres movimientos fundamentales con técnica real y supervisión directa. Sin importar tu nivel — la base es la base.',
    gift: {
      icon: '📆',
      title: 'Planificación mensual Powerlifting',
      detail: 'Programa de 1 mes con los 3 básicos — progresión lineal, cargas, series y técnica para cada sesión.',
    },
    perks: [
      'Sesión técnica de iniciación gratis',
      'Sentadilla, Press Banca y Peso Muerto',
      'Corrección de técnica en tiempo real',
      'Planificación mensual de regalo',
    ],
    color: '#4D8FFF',
    waMsg: 'Hola%2C%20quiero%20reservar%20mi%20sesi%C3%B3n%20gratuita%20de%20Powerlifting%20y%20recibir%20mi%20planificaci%C3%B3n%20mensual%20de%20regalo',
  },
]

const SCHEDULE = {
  dual: [
    { day: 'Martes', slots: ['07:00', '09:30', '18:00', '19:30', '21:00'] },
    { day: 'Jueves', slots: ['07:00', '09:30', '18:00', '19:30', '21:00'] },
  ],
  powerlifting: [
    { day: 'Martes', slots: ['07:00', '09:30', '18:00', '19:30', '21:00'] },
    { day: 'Jueves', slots: ['07:00', '09:30', '18:00', '19:30', '21:00'] },
  ],
}

/* ─── Validación ─── */
const validate = (form) => {
  const errors = {}
  if (!form.name.trim() || form.name.trim().length < 2) errors.name = 'Nombre requerido'
  if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errors.email = 'Email no válido'
  if (form.phone && !/^[\d\s+\-()]{7,}$/.test(form.phone)) errors.phone = 'Teléfono no válido'
  return errors
}

/* ─── Componente selector de programa ─── */
function ProgramCard({ prog, active, onClick }) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileHover={{ y: -3 }}
      whileTap={{ scale: 0.98 }}
      style={{
        background: active ? `${prog.color}14` : 'rgba(255,255,255,0.03)',
        border: `2px solid ${active ? prog.color : 'rgba(255,255,255,0.08)'}`,
        borderRadius: 20,
        padding: '1.5rem',
        cursor: 'pointer',
        textAlign: 'left',
        transition: 'all 0.22s',
        position: 'relative',
        overflow: 'hidden',
        width: '100%',
      }}
    >
      {active && (
        <motion.div
          layoutId="prog-glow"
          style={{
            position: 'absolute', inset: 0,
            background: `radial-gradient(circle at 20% 20%, ${prog.color}20, transparent 65%)`,
            pointerEvents: 'none',
          }}
        />
      )}

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          <span style={{ fontSize: '1.8rem' }}>{prog.emoji}</span>
          <div>
            <p style={{
              fontFamily: "'Barlow Condensed', sans-serif",
              fontSize: '1.3rem',
              fontWeight: 900,
              textTransform: 'uppercase',
              letterSpacing: '0.03em',
              color: active ? prog.color : '#fff',
              lineHeight: 1,
              marginBottom: '0.2rem',
            }}>{prog.label}</p>
            <span style={{
              fontSize: '0.65rem',
              background: active ? `${prog.color}25` : 'rgba(255,255,255,0.06)',
              color: active ? prog.color : 'rgba(255,255,255,0.4)',
              border: `1px solid ${active ? `${prog.color}40` : 'rgba(255,255,255,0.08)'}`,
              borderRadius: 100,
              padding: '0.15rem 0.6rem',
              fontWeight: 700,
              letterSpacing: '0.06em',
            }}>{prog.tag}</span>
          </div>
        </div>
        {active && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            style={{
              width: 22, height: 22,
              background: prog.color,
              borderRadius: '50%',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '0.7rem',
              color: '#fff',
              fontWeight: 700,
              flexShrink: 0,
            }}
          >✓</motion.div>
        )}
      </div>

      <p style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.55)', lineHeight: 1.6, marginBottom: '1rem' }}>
        {prog.desc}
      </p>

      {/* Gift box */}
      <div style={{
        background: active ? `${prog.color}10` : 'rgba(255,255,255,0.03)',
        border: `1px solid ${active ? `${prog.color}30` : 'rgba(255,255,255,0.06)'}`,
        borderRadius: 12,
        padding: '0.75rem 1rem',
        display: 'flex',
        gap: '0.6rem',
        alignItems: 'flex-start',
      }}>
        <span style={{ fontSize: '1.1rem', flexShrink: 0 }}>{prog.gift.icon}</span>
        <div>
          <p style={{ fontSize: '0.75rem', fontWeight: 700, color: active ? prog.color : 'rgba(255,255,255,0.5)', marginBottom: '0.15rem' }}>
            Regalo incluido
          </p>
          <p style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.45)', lineHeight: 1.5 }}>
            {prog.gift.title}
          </p>
        </div>
      </div>
    </motion.button>
  )
}

/* ─── Página principal ─── */
export default function ReservarPage() {
  const [selected, setSelected] = useState('dual')
  const [form, setForm] = useState({ name: '', email: '', phone: '', slot: '', notes: '' })
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)

  const prog = PROGRAMS.find(p => p.id === selected)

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
    setErrors(prev => ({ ...prev, [name]: validate(form)[name] }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const errs = validate(form)
    if (Object.keys(errs).length) {
      setErrors(errs)
      setTouched({ name: true, email: true, phone: true })
      return
    }
    setLoading(true)
    await new Promise(r => setTimeout(r, 1000))
    setLoading(false)
    setSent(true)
  }

  const inputSx = (field) => ({
    width: '100%',
    background: errors[field] && touched[field] ? `${prog.color}08` : 'rgba(255,255,255,0.04)',
    border: `1.5px solid ${errors[field] && touched[field] ? prog.color : 'rgba(255,255,255,0.09)'}`,
    borderRadius: 10,
    padding: '0.85rem 1rem',
    fontSize: '0.9rem',
    color: '#fff',
    fontFamily: "'Inter', sans-serif",
    outline: 'none',
    transition: 'border-color 0.2s, box-shadow 0.2s',
  })

  const focusSx = (e) => {
    e.target.style.borderColor = prog.color
    e.target.style.boxShadow = `0 0 0 3px ${prog.color}20`
  }
  const blurSx = (e) => {
    if (!errors[e.target.name]) {
      e.target.style.borderColor = 'rgba(255,255,255,0.09)'
      e.target.style.boxShadow = 'none'
    }
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: '#0A0A0A',
      color: '#fff',
      fontFamily: "'Inter', sans-serif",
    }}>

      {/* ── Header ── */}
      <header style={{
        borderBottom: '1px solid rgba(255,255,255,0.06)',
        padding: '1rem 1.5rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        maxWidth: 900,
        margin: '0 auto',
      }}>
        <p style={{
          fontFamily: "'Barlow Condensed', sans-serif",
          fontWeight: 900,
          fontSize: '1.15rem',
          letterSpacing: '0.05em',
          textTransform: 'uppercase',
          color: '#fff',
          margin: 0,
        }}>
          WAVES GYM <span style={{ color: prog.color }}>·</span> MÉTODO DUAL
        </p>
        <a
          href="/"
          style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.35)', textDecoration: 'none' }}
        >
          ← Ver web completa
        </a>
      </header>

      <main style={{ maxWidth: 860, margin: '0 auto', padding: '0 1.25rem 4rem' }}>

        {/* ── Hero ── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', padding: '3.5rem 0 2.5rem' }}
        >
          {/* Urgency badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              background: `${prog.color}14`,
              border: `1px solid ${prog.color}40`,
              borderRadius: 100,
              padding: '0.4rem 1.1rem',
              marginBottom: '1.5rem',
              fontSize: '0.78rem',
              color: prog.color,
              fontWeight: 600,
              letterSpacing: '0.04em',
              transition: 'background 0.3s, border-color 0.3s, color 0.3s',
            }}
          >
            <span style={{
              width: 7, height: 7,
              background: prog.color,
              borderRadius: '50%',
              boxShadow: `0 0 6px ${prog.color}`,
              animation: 'pulse-dot 1.5s ease-in-out infinite',
            }} />
            PLAZAS LIMITADAS · PRIMERA SESIÓN GRATUITA
          </motion.div>

          <h1 style={{
            fontFamily: "'Barlow Condensed', sans-serif",
            fontSize: 'clamp(2.4rem, 7vw, 4.2rem)',
            fontWeight: 900,
            textTransform: 'uppercase',
            letterSpacing: '0.02em',
            lineHeight: 1.05,
            marginBottom: '1rem',
          }}>
            Prueba Waves Gym.<br />
            <AnimatePresence mode="wait">
              <motion.span
                key={selected}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                style={{ color: prog.color, display: 'inline-block' }}
              >
                {selected === 'dual' ? 'Método Dual.' : 'Powerlifting.'}
              </motion.span>
            </AnimatePresence>
            <br />Gratis.
          </h1>

          <p style={{
            fontSize: 'clamp(0.95rem, 2vw, 1.1rem)',
            color: 'rgba(255,255,255,0.55)',
            lineHeight: 1.7,
            maxWidth: 520,
            margin: '0 auto 0.75rem',
          }}>
            Ven a una sesión real, sin compromiso. <br />
            <strong style={{ color: 'rgba(255,255,255,0.8)' }}>Te llevamos tu planificación personalizada de regalo el mismo día.</strong>
          </p>
          <p style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.28)', letterSpacing: '0.04em' }}>
            Sin tarjeta. Sin permanencia. Vienes, lo pruebas y decides.
          </p>
        </motion.div>

        {/* ── Selector de programa ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.15 }}
          style={{ marginBottom: '2.5rem' }}
        >
          <p style={{
            textAlign: 'center',
            fontSize: '0.75rem',
            color: 'rgba(255,255,255,0.3)',
            letterSpacing: '0.08em',
            fontWeight: 700,
            textTransform: 'uppercase',
            marginBottom: '1rem',
          }}>
            Elige tu sesión gratuita
          </p>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '1rem',
          }}>
            {PROGRAMS.map(p => (
              <ProgramCard
                key={p.id}
                prog={p}
                active={selected === p.id}
                onClick={() => {
                  setSelected(p.id)
                  setSent(false)
                }}
              />
            ))}
          </div>
        </motion.div>

        {/* ── Lo que incluye ── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.25 }}
          style={{ marginBottom: '2.5rem' }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={selected}
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              transition={{ duration: 0.28 }}
              style={{
                background: `${prog.color}08`,
                border: `1px solid ${prog.color}20`,
                borderRadius: 18,
                padding: '1.5rem 1.75rem',
              }}
            >
              <p style={{
                fontSize: '0.72rem',
                letterSpacing: '0.08em',
                color: prog.color,
                fontWeight: 700,
                textTransform: 'uppercase',
                marginBottom: '1rem',
              }}>
                Tu sesión gratuita incluye
              </p>
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: '0.6rem',
              }}>
                {prog.perks.map((perk, i) => (
                  <motion.div
                    key={perk}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.07 }}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.6rem',
                      fontSize: '0.85rem',
                      color: 'rgba(255,255,255,0.75)',
                    }}
                  >
                    <span style={{
                      width: 20, height: 20,
                      background: `${prog.color}20`,
                      border: `1px solid ${prog.color}40`,
                      borderRadius: '50%',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: '0.6rem',
                      color: prog.color,
                      fontWeight: 700,
                      flexShrink: 0,
                    }}>✓</span>
                    {perk}
                  </motion.div>
                ))}
              </div>

              {/* Gift detail */}
              <div style={{
                marginTop: '1.25rem',
                paddingTop: '1.25rem',
                borderTop: `1px solid ${prog.color}15`,
                display: 'flex',
                gap: '0.75rem',
                alignItems: 'flex-start',
              }}>
                <span style={{ fontSize: '1.5rem' }}>{prog.gift.icon}</span>
                <div>
                  <p style={{ fontSize: '0.78rem', fontWeight: 700, color: prog.color, marginBottom: '0.2rem' }}>
                    🎁 {prog.gift.title}
                  </p>
                  <p style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.45)', lineHeight: 1.6 }}>
                    {prog.gift.detail}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>

        {/* ── Formulario / Éxito ── */}
        <AnimatePresence mode="wait">
          {!sent ? (
            <motion.div
              key="form"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45, delay: 0.3 }}
              style={{
                background: 'rgba(255,255,255,0.025)',
                border: '1px solid rgba(255,255,255,0.07)',
                borderRadius: 22,
                padding: '2rem',
              }}
            >
              <p style={{
                fontFamily: "'Barlow Condensed', sans-serif",
                fontSize: '1.4rem',
                fontWeight: 800,
                textTransform: 'uppercase',
                letterSpacing: '0.04em',
                marginBottom: '0.35rem',
              }}>Reserva tu plaza</p>
              <p style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.4)', marginBottom: '1.5rem' }}>
                Rellenamos en 30 segundos. Te confirmamos en menos de 24h.
              </p>

              {/* WhatsApp — siempre arriba */}
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${prog.waMsg}`}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.6rem',
                  background: '#25D366',
                  color: '#fff',
                  borderRadius: 12,
                  padding: '0.9rem 1.25rem',
                  textDecoration: 'none',
                  fontWeight: 700,
                  fontSize: '0.92rem',
                  marginBottom: '1.25rem',
                  transition: 'opacity 0.2s',
                }}
                onMouseEnter={e => e.currentTarget.style.opacity = '0.88'}
                onMouseLeave={e => e.currentTarget.style.opacity = '1'}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                Reservar por WhatsApp (más rápido)
              </a>

              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.25rem' }}>
                <div style={{ flex: 1, height: 1, background: 'rgba(255,255,255,0.06)' }} />
                <span style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.2)' }}>o con formulario</span>
                <div style={{ flex: 1, height: 1, background: 'rgba(255,255,255,0.06)' }} />
              </div>

              <form onSubmit={handleSubmit} noValidate>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', marginBottom: '0.75rem' }}>
                  {/* Nombre */}
                  <div>
                    <input
                      name="name" type="text" placeholder="Tu nombre"
                      value={form.name} onChange={handleChange} onBlur={handleBlur}
                      onFocus={focusSx}
                      style={inputSx('name')} required
                    />
                    {errors.name && touched.name && (
                      <p style={{ fontSize: '0.68rem', color: prog.color, marginTop: '0.25rem' }}>{errors.name}</p>
                    )}
                  </div>
                  {/* Email */}
                  <div>
                    <input
                      name="email" type="email" placeholder="tu@email.com"
                      value={form.email} onChange={handleChange} onBlur={handleBlur}
                      onFocus={focusSx}
                      style={inputSx('email')} required
                    />
                    {errors.email && touched.email && (
                      <p style={{ fontSize: '0.68rem', color: prog.color, marginTop: '0.25rem' }}>{errors.email}</p>
                    )}
                  </div>
                </div>

                {/* Teléfono */}
                <div style={{ marginBottom: '0.75rem' }}>
                  <input
                    name="phone" type="tel" placeholder="+34 600 000 000 (opcional)"
                    value={form.phone} onChange={handleChange} onBlur={handleBlur}
                    onFocus={focusSx}
                    style={inputSx('phone')}
                  />
                  {errors.phone && touched.phone && (
                    <p style={{ fontSize: '0.68rem', color: prog.color, marginTop: '0.25rem' }}>{errors.phone}</p>
                  )}
                </div>

                {/* Horario */}
                <select
                  name="slot" value={form.slot} onChange={handleChange}
                  style={{ ...inputSx('slot'), marginBottom: '0.75rem', cursor: 'pointer' }}
                >
                  <option value="">Horario preferido (opcional)</option>
                  {SCHEDULE[selected].map(({ day, slots }) => (
                    <optgroup key={day} label={day}>
                      {slots.map(t => (
                        <option key={day + t} value={`${day} ${t}`}>{day} {t}</option>
                      ))}
                    </optgroup>
                  ))}
                </select>

                {/* Notas */}
                <textarea
                  name="notes" placeholder="¿Tienes alguna lesión o duda? (opcional)"
                  value={form.notes} onChange={handleChange} rows={3}
                  onFocus={focusSx} onBlur={blurSx}
                  style={{ ...inputSx('notes'), resize: 'vertical', marginBottom: '1.25rem' }}
                />

                {/* Resumen del programa elegido */}
                <div style={{
                  display: 'flex', alignItems: 'center', gap: '0.6rem',
                  background: `${prog.color}0a`,
                  border: `1px solid ${prog.color}20`,
                  borderRadius: 10, padding: '0.6rem 0.9rem',
                  marginBottom: '1rem', fontSize: '0.78rem', color: 'rgba(255,255,255,0.5)',
                }}>
                  <span>{prog.emoji}</span>
                  <span>
                    Sesión: <strong style={{ color: prog.color }}>{prog.label}</strong>
                    {' · '}{prog.gift.title}
                  </span>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  style={{
                    width: '100%',
                    background: prog.color,
                    color: '#fff',
                    border: 'none',
                    borderRadius: 12,
                    padding: '1rem',
                    fontSize: '0.95rem',
                    fontWeight: 700,
                    cursor: loading ? 'not-allowed' : 'pointer',
                    opacity: loading ? 0.7 : 1,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.5rem',
                    transition: 'opacity 0.2s, transform 0.15s',
                    fontFamily: "'Inter', sans-serif",
                  }}
                  onMouseEnter={e => { if (!loading) e.currentTarget.style.opacity = '0.88' }}
                  onMouseLeave={e => { e.currentTarget.style.opacity = loading ? '0.7' : '1' }}
                >
                  {loading ? (
                    <>
                      <span style={{
                        width: 16, height: 16,
                        border: '2px solid rgba(255,255,255,0.3)',
                        borderTopColor: '#fff',
                        borderRadius: '50%',
                        animation: 'spin 0.7s linear infinite',
                        display: 'inline-block',
                      }} />
                      Enviando...
                    </>
                  ) : `Reservar sesión de ${prog.label} gratis →`}
                </button>

                <p style={{ fontSize: '0.68rem', color: 'rgba(255,255,255,0.2)', textAlign: 'center', marginTop: '0.75rem' }}>
                  Datos protegidos · Sin spam · Sin permanencia
                </p>
              </form>
            </motion.div>
          ) : (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, type: 'spring' }}
              style={{
                background: `${prog.color}0e`,
                border: `1px solid ${prog.color}35`,
                borderRadius: 22,
                padding: '3rem 2rem',
                textAlign: 'center',
              }}
            >
              <div style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>🎉</div>
              <h2 style={{
                fontFamily: "'Barlow Condensed', sans-serif",
                fontSize: '2rem',
                fontWeight: 900,
                textTransform: 'uppercase',
                letterSpacing: '0.03em',
                marginBottom: '0.5rem',
              }}>
                ¡Plaza reservada!
              </h2>
              <p style={{ fontSize: '0.85rem', color: prog.color, fontWeight: 600, marginBottom: '1rem' }}>
                {prog.emoji} Sesión de {prog.label} · {prog.gift.title}
              </p>
              <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.9rem', lineHeight: 1.7, marginBottom: '2rem', maxWidth: 400, margin: '0 auto 2rem' }}>
                Te confirmamos en menos de 24h. Si tienes prisa o quieres hablar directamente con el entrenador, escríbenos por WhatsApp.
              </p>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${prog.waMsg}`}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  background: '#25D366',
                  color: '#fff',
                  borderRadius: 12,
                  padding: '0.85rem 1.5rem',
                  textDecoration: 'none',
                  fontWeight: 700,
                  fontSize: '0.9rem',
                }}
              >
                💬 Confirmar por WhatsApp
              </a>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── Footer mínimo ── */}
        <div style={{
          marginTop: '3rem',
          paddingTop: '1.5rem',
          borderTop: '1px solid rgba(255,255,255,0.05)',
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '0.75rem',
          fontSize: '0.72rem',
          color: 'rgba(255,255,255,0.2)',
        }}>
          <span>© 2026 Waves Gym · Gran Canaria</span>
          <div style={{ display: 'flex', gap: '1.25rem' }}>
            <a href="/" style={{ color: 'rgba(255,255,255,0.25)', textDecoration: 'none' }}>Web completa</a>
            <a href={GYM_INSTAGRAM} target="_blank" rel="noopener noreferrer" style={{ color: 'rgba(255,255,255,0.25)', textDecoration: 'none' }}>Instagram</a>
          </div>
        </div>
      </main>
    </div>
  )
}
