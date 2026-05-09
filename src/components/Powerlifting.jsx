import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence, useSpring } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const LIFTS = [
  {
    id: 'squat',
    es: 'Sentadilla',
    en: 'Squat',
    icon: '🦵',
    color: '#1A6BFF',
    tagline: 'El patrón de fuerza más completo del cuerpo humano.',
    desc: 'Cuádriceps, glúteos, isquios, core y espalda trabajando como un bloque. Cuando dominas la sentadilla, todo lo demás mejora.',
    muscles: ['Cuádriceps', 'Glúteos', 'Isquiotibiales', 'Core'],
    tip: 'La barra sobre los trapecios, el pecho arriba, las rodillas siguiendo los pies. Simple. Difícil de hacer bien.',
    progress: { from: 60, to: 110, unit: 'kg', months: 6 },
  },
  {
    id: 'bench',
    es: 'Press Banca',
    en: 'Bench Press',
    icon: '💪',
    color: '#4D8FFF',
    tagline: 'Fuerza de empuje horizontal con técnica real.',
    desc: 'No es solo pecho. Es hombros, tríceps, y aprender a crear tensión desde los pies hasta la barra. Así se levanta de verdad.',
    muscles: ['Pectoral mayor', 'Deltoides ant.', 'Tríceps', 'Estabilizadores'],
    tip: 'Retracción escapular, arco controlado, codos a 75°. Más fuerza, menos lesiones.',
    progress: { from: 50, to: 85, unit: 'kg', months: 6 },
  },
  {
    id: 'deadlift',
    es: 'Peso Muerto',
    en: 'Deadlift',
    icon: '⚡',
    color: '#2979FF',
    tagline: 'El movimiento más efectivo para ganar fuerza total.',
    desc: 'Cadena posterior completa. Isquios, glúteos, erecciones espinales, trapecios. Si solo pudieras hacer un ejercicio, sería este.',
    muscles: ['Isquiotibiales', 'Glúteos', 'Lumbares', 'Trapecios'],
    tip: 'La barra pegada a las espinillas, la cadera hacia atrás, el core apretado antes de tirar. La posición lo es todo.',
    progress: { from: 80, to: 150, unit: 'kg', months: 6 },
  },
]

const WHY = [
  {
    icon: '📈',
    title: 'Progresión medible',
    desc: 'Cada semana sabes exactamente cuánto mejoras. No hay ambigüedad — los kg en la barra no mienten.',
  },
  {
    icon: '🧠',
    title: 'Técnica supervisada',
    desc: 'Aprender mal los básicos es la raíz del 80% de lesiones en gimnasio. Aquí la técnica es lo primero, siempre.',
  },
  {
    icon: '🔗',
    title: 'Fuerza funcional real',
    desc: 'La fuerza construida con los tres básicos se transfiere a todo: deporte, vida diaria, y el resto de tu entrenamiento.',
  },
  {
    icon: '🏆',
    title: 'Resultados visibles',
    desc: 'Músculo, densidad ósea, metabolismo basal. El powerlifting transforma el cuerpo de dentro hacia fuera.',
  },
]

function ProgressBar({ from, to, unit, months, color, inView }) {
  const [val, setVal] = useState(from)
  const started = useRef(false)

  useEffect(() => {
    if (!inView || started.current) return
    started.current = true
    const duration = 1800
    const start = performance.now()
    const tick = (now) => {
      const t = Math.min((now - start) / duration, 1)
      const ease = 1 - Math.pow(1 - t, 3)
      setVal(Math.round(from + (to - from) * ease))
      if (t < 1) requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  }, [inView, from, to])

  const pct = ((val - from) / (to - from)) * 100

  return (
    <div style={{ marginTop: '1rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
        <span style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.4)', letterSpacing: '0.05em' }}>
          PROGRESIÓN TÍPICA · {months} MESES
        </span>
        <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', fontWeight: 800, color }}>
          {val}{unit}
        </span>
      </div>
      <div style={{ height: 4, background: 'rgba(255,255,255,0.07)', borderRadius: 100, overflow: 'hidden' }}>
        <motion.div
          style={{ height: '100%', background: color, borderRadius: 100 }}
          initial={{ width: 0 }}
          animate={inView ? { width: `${pct}%` } : { width: 0 }}
          transition={{ duration: 1.8, ease: [0.4, 0, 0.2, 1] }}
        />
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.25rem' }}>
        <span style={{ fontSize: '0.65rem', color: 'rgba(255,255,255,0.25)' }}>Inicio: {from}{unit}</span>
        <span style={{ fontSize: '0.65rem', color: 'rgba(255,255,255,0.25)' }}>Objetivo: {to}{unit}</span>
      </div>
    </div>
  )
}

function LiftCard({ lift, index, inView }) {
  const cardRef = useRef(null)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const [hovered, setHovered] = useState(false)
  const [expanded, setExpanded] = useState(false)

  const handleMouseMove = (e) => {
    const rect = cardRef.current.getBoundingClientRect()
    const cx = rect.left + rect.width / 2
    const cy = rect.top + rect.height / 2
    const rx = ((e.clientY - cy) / (rect.height / 2)) * -7
    const ry = ((e.clientX - cx) / (rect.width / 2)) * 7
    setTilt({ x: rx, y: ry })
  }

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: 0.1 + index * 0.13 }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => { setTilt({ x: 0, y: 0 }); setHovered(false) }}
      style={{
        background: 'var(--bg-2)',
        border: `1.5px solid ${hovered ? lift.color : 'var(--border)'}`,
        borderRadius: 'var(--radius-lg)',
        padding: '1.75rem',
        cursor: 'pointer',
        transform: `perspective(900px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        transition: 'transform 0.15s ease, border-color 0.3s, box-shadow 0.3s',
        boxShadow: hovered ? `0 12px 48px ${lift.color}22` : 'var(--shadow-card)',
        position: 'relative',
        overflow: 'hidden',
      }}
      onClick={() => setExpanded(v => !v)}
    >
      {/* Glow background */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
        background: `radial-gradient(circle at 30% 0%, ${lift.color}10 0%, transparent 60%)`,
        opacity: hovered ? 1 : 0,
        transition: 'opacity 0.3s',
        pointerEvents: 'none',
      }} />

      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '1rem' }}>
        <div>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.4rem',
            background: `${lift.color}18`,
            border: `1px solid ${lift.color}40`,
            borderRadius: '8px',
            padding: '0.3rem 0.7rem',
            marginBottom: '0.6rem',
          }}>
            <span style={{ fontSize: '0.85rem' }}>{lift.icon}</span>
            <span style={{ fontSize: '0.65rem', fontWeight: 700, color: lift.color, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
              {lift.en}
            </span>
          </div>
          <h3 style={{
            fontFamily: 'var(--font-display)',
            fontSize: '1.9rem',
            fontWeight: 900,
            textTransform: 'uppercase',
            letterSpacing: '0.02em',
            color: 'var(--white)',
            lineHeight: 1,
          }}>
            {lift.es}
          </h3>
        </div>
        <motion.div
          animate={{ rotate: expanded ? 45 : 0 }}
          style={{
            width: 28, height: 28,
            border: `1.5px solid ${lift.color}50`,
            borderRadius: '50%',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: lift.color,
            fontSize: '1.1rem',
            flexShrink: 0,
            marginTop: 4,
          }}
        >+</motion.div>
      </div>

      <p style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.6)', lineHeight: 1.6, marginBottom: '1rem' }}>
        {lift.tagline}
      </p>

      {/* Muscles */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', marginBottom: '0.75rem' }}>
        {lift.muscles.map(m => (
          <span key={m} style={{
            fontSize: '0.65rem',
            background: `${lift.color}14`,
            color: lift.color,
            border: `1px solid ${lift.color}30`,
            borderRadius: '100px',
            padding: '0.2rem 0.6rem',
            fontWeight: 600,
          }}>{m}</span>
        ))}
      </div>

      {/* Progress bar */}
      <ProgressBar {...lift.progress} color={lift.color} inView={inView} />

      {/* Expandable detail */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            style={{ overflow: 'hidden' }}
          >
            <div style={{
              marginTop: '1.25rem',
              paddingTop: '1.25rem',
              borderTop: `1px solid rgba(255,255,255,0.06)`,
            }}>
              <p style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.7)', lineHeight: 1.7, marginBottom: '0.75rem' }}>
                {lift.desc}
              </p>
              <div style={{
                background: `${lift.color}0c`,
                border: `1px solid ${lift.color}25`,
                borderRadius: '10px',
                padding: '0.75rem 1rem',
              }}>
                <p style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.45)', marginBottom: '0.2rem', letterSpacing: '0.06em', fontWeight: 700 }}>
                  CLAVE TÉCNICA
                </p>
                <p style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.75)', lineHeight: 1.6 }}>
                  {lift.tip}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function Powerlifting() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.08 })
  const { ref: whyRef, inView: whyInView } = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section className="section-pad" id="powerlifting" ref={ref} style={{ position: 'relative', overflow: 'hidden' }}>
      {/* Background accent */}
      <div style={{
        position: 'absolute',
        top: '10%', left: '-5%',
        width: '50vw', height: '50vw',
        maxWidth: 600,
        background: 'radial-gradient(circle, rgba(26,107,255,0.07) 0%, transparent 65%)',
        pointerEvents: 'none',
        zIndex: 0,
      }} />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ marginBottom: '3rem' }}
        >
          <span className="label-tag">El pilar del gimnasio</span>
          <h2 className="section-title">
            Powerlifting.<br />
            <span className="accent">La fuerza real.</span>
          </h2>
          <p className="section-sub">
            No todos los gimnasios enseñan los básicos bien. Nosotros llevamos años perfeccionando
            los tres grandes movimientos con técnica supervisada y progresión real semana a semana.
          </p>

          {/* Intro badge row */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginTop: '1.5rem' }}
          >
            {[
              { icon: '🏋️', label: 'Los 3 básicos' },
              { icon: '📐', label: 'Técnica desde día 1' },
              { icon: '📈', label: 'Progresión lineal' },
              { icon: '🎯', label: 'Para todos los niveles' },
            ].map(b => (
              <div key={b.label} style={{
                display: 'flex', alignItems: 'center', gap: '0.45rem',
                background: 'var(--bg-3)',
                border: '1px solid var(--border)',
                borderRadius: '100px',
                padding: '0.4rem 1rem',
                fontSize: '0.78rem',
                color: 'var(--white-55)',
              }}>
                <span>{b.icon}</span>
                <span>{b.label}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Lift cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '1.25rem',
          marginBottom: '4rem',
        }} className="lifts-grid">
          {LIFTS.map((lift, i) => (
            <LiftCard key={lift.id} lift={lift} index={i} inView={inView} />
          ))}
        </div>

        {/* Divider + click hint */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6 }}
          style={{ textAlign: 'center', fontSize: '0.72rem', color: 'rgba(255,255,255,0.25)', marginBottom: '4rem', letterSpacing: '0.04em' }}
        >
          ↑ Pulsa cualquier tarjeta para ver técnica y descripción detallada
        </motion.p>

        {/* Why powerlifting */}
        <div ref={whyRef}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={whyInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            style={{ textAlign: 'center', marginBottom: '2.5rem' }}
          >
            <span className="label-tag">¿Por qué powerlifting?</span>
            <h3 style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(1.6rem, 3vw, 2.4rem)',
              fontWeight: 900,
              textTransform: 'uppercase',
              letterSpacing: '0.02em',
              marginTop: '0.5rem',
            }}>
              No es solo levantar peso.<br />
              <span className="accent">Es construir una base.</span>
            </h3>
          </motion.div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '1rem',
            marginBottom: '3rem',
          }} className="why-grid">
            {WHY.map((w, i) => (
              <motion.div
                key={w.title}
                initial={{ opacity: 0, y: 20 }}
                animate={whyInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                style={{
                  background: 'var(--bg-2)',
                  border: '1px solid var(--border)',
                  borderRadius: 'var(--radius)',
                  padding: '1.5rem',
                  display: 'flex',
                  gap: '1rem',
                  alignItems: 'flex-start',
                  transition: 'border-color 0.3s',
                }}
                whileHover={{ borderColor: 'rgba(26,107,255,0.4)' }}
              >
                <div style={{
                  width: 44, height: 44,
                  background: 'var(--accent-dim)',
                  border: '1px solid var(--accent-border)',
                  borderRadius: '10px',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '1.3rem',
                  flexShrink: 0,
                }}>
                  {w.icon}
                </div>
                <div>
                  <h4 style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1rem',
                    fontWeight: 800,
                    textTransform: 'uppercase',
                    letterSpacing: '0.04em',
                    marginBottom: '0.4rem',
                  }}>{w.title}</h4>
                  <p style={{ fontSize: '0.82rem', color: 'var(--white-55)', lineHeight: 1.65 }}>{w.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Statement band */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={whyInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.55, delay: 0.35 }}
            style={{
              background: 'linear-gradient(135deg, rgba(26,107,255,0.12) 0%, rgba(26,107,255,0.04) 100%)',
              border: '1px solid rgba(26,107,255,0.25)',
              borderRadius: 'var(--radius-xl)',
              padding: '2rem 2.5rem',
              textAlign: 'center',
            }}
          >
            <p style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(1.2rem, 2.5vw, 1.7rem)',
              fontWeight: 800,
              textTransform: 'uppercase',
              letterSpacing: '0.03em',
              lineHeight: 1.4,
              color: 'var(--white)',
            }}>
              En tu primera clase de prueba aprendes la técnica base<br />
              <span style={{ color: 'var(--accent-light)' }}>de los tres movimientos.</span>
            </p>
            <p style={{ fontSize: '0.82rem', color: 'var(--white-55)', marginTop: '0.75rem' }}>
              Sin experiencia previa necesaria. Con o sin el plan de powerlifting — la técnica es la base de todo aquí.
            </p>
            <button
              className="btn-primary"
              style={{ marginTop: '1.5rem' }}
              onClick={() => document.getElementById('reservar')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Reservar clase de prueba →
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
