import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const PLANS = [
  {
    id: 'libre',
    name: 'Acceso Libre',
    amount: '45',
    period: '/ mes',
    desc: 'Entrena a tu ritmo. Acceso completo a todas las instalaciones con una planificación de hipertrofia de entrada.',
    features: [
      'Acceso libre a todas las instalaciones',
      'Sala de musculación sin límite horario',
      'Planificación de hipertrofia incluida',
      'Entrena los días que quieras',
      'Sin permanencia mínima',
    ],
    cta: 'Empezar ahora',
    featured: false,
  },
  {
    id: 'dual',
    name: 'Método Dual',
    badge: 'Más popular',
    amount: '55',
    period: '/ mes',
    desc: '2 sesiones semanales guiadas de Método Dual. Fuerza + HIIT con estructura y progresión real.',
    features: [
      '2 sesiones semanales (Mar + Jue)',
      'Fuerza + HIIT en grupos reducidos',
      'Sesiones 100% guiadas',
      'Máximo 8 personas por clase',
      'Sin permanencia mínima',
    ],
    cta: 'Probar clase gratis',
    featured: true,
  },
  {
    id: 'full',
    name: 'Gym + Método Dual',
    amount: '85',
    period: '/ mes',
    desc: 'Lo mejor de los dos mundos. Acceso libre al gimnasio y las 2 sesiones semanales de Método Dual.',
    features: [
      'Acceso libre al gimnasio',
      '2 sesiones semanales de Método Dual',
      'Sala de musculación sin límite',
      'Entrena los días que quieras',
      'La opción con más resultados',
      'Sin permanencia mínima',
    ],
    cta: 'Quiero esta opción',
    featured: false,
  },
]

// 3D tilt card
function TiltCard({ children, featured }) {
  const cardRef = useRef(null)

  const onMouseMove = (e) => {
    const card = cardRef.current
    if (!card) return
    const rect = card.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const cx = rect.width / 2
    const cy = rect.height / 2
    const rotX = ((y - cy) / cy) * -6
    const rotY = ((x - cx) / cx) * 8
    card.style.transform = `perspective(800px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale(1.02)`
  }

  const onMouseLeave = () => {
    if (cardRef.current) {
      cardRef.current.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg) scale(1)'
    }
  }

  return (
    <div
      ref={cardRef}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      style={{ transition: 'transform 0.25s ease', transformStyle: 'preserve-3d' }}
    >
      {children}
    </div>
  )
}

const CHECK = () => (
  <span className="feat-check">✓</span>
)

export default function Pricing() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })
  const scrollToReserva = () => document.getElementById('reservar')?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section className="section-pad pricing-section" id="precios" ref={ref}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center' }}
        >
          <span className="label-tag">Precios</span>
          <h2 className="section-title">
            Elige la opción que<br />
            <span className="accent">mejor encaja contigo.</span>
          </h2>
          <p className="section-sub" style={{ margin: '1rem auto 0' }}>
            Sin letra pequeña, sin permanencia, sin sorpresas.
          </p>
        </motion.div>

        <div className="pricing-grid pricing-grid-3">
          {PLANS.map((plan, i) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: i * 0.15 }}
            >
              <TiltCard featured={plan.featured}>
                <div className={`pricing-card${plan.featured ? ' featured' : ''}`}>
                  {plan.badge && <div className="pricing-badge">{plan.badge}</div>}
                  <div className="pricing-name">{plan.name}</div>
                  <div className="pricing-price">
                    <span className="pricing-currency">€</span>
                    <span className="pricing-amount">{plan.amount}</span>
                    <span className="pricing-period">{plan.period}</span>
                  </div>
                  <p className="pricing-desc">{plan.desc}</p>
                  <ul className="pricing-features">
                    {plan.features.map(f => (
                      <li key={f}><CHECK />{f}</li>
                    ))}
                  </ul>

                  {/* Guarantee badge */}
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    background: 'rgba(76,175,80,0.08)',
                    border: '1px solid rgba(76,175,80,0.2)',
                    borderRadius: '8px',
                    padding: '0.6rem 0.9rem',
                    marginBottom: '1.5rem',
                    fontSize: '0.78rem',
                    color: '#8BC34A',
                    fontWeight: 600,
                  }}>
                    <span>🛡️</span> Sin permanencia · Cancela cuando quieras
                  </div>

                  <button
                    className={plan.featured ? 'btn-primary' : 'btn-ghost'}
                    style={{ width: '100%', justifyContent: 'center' }}
                    onClick={scrollToReserva}
                  >
                    {plan.cta}
                  </button>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.7 }}
          style={{ textAlign: 'center', marginTop: '2rem', fontSize: '0.82rem', color: 'var(--white-30)' }}
        >
          Primera clase siempre gratis. Sin tarjeta de crédito, sin trampas.
        </motion.p>
      </div>
    </section>
  )
}
