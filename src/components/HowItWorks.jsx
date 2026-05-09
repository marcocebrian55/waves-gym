import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const STEPS = [
  {
    num: '01',
    icon: '📅',
    title: 'Reserva tu plaza',
    desc: 'Selecciona el día y la hora que mejor encaja en tu semana. Solo martes y jueves, varios horarios disponibles.',
  },
  {
    num: '02',
    icon: '👟',
    title: 'Ven al gimnasio',
    desc: 'Solo necesitas ropa cómoda, agua y ganas de entrenar en serio. Nosotros ponemos el resto.',
  },
  {
    num: '03',
    icon: '🔥',
    title: 'Prueba Método Dual',
    desc: 'Vas a vivir una sesión real: fuerza, intensidad, estructura y buen ambiente. 60 minutos que merecen la pena.',
  },
  {
    num: '04',
    icon: '💪',
    title: 'Decide sin presión',
    desc: 'Sin presión. Vienes, lo pruebas y decides si quieres seguir. Sin letra pequeña, sin permanencia obligatoria.',
  },
]

export default function HowItWorks() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section className="section-pad how-section" ref={ref}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: '1rem' }}
        >
          <span className="label-tag">Primera clase</span>
          <h2 className="section-title">
            Tu primera sesión<br />
            <span className="accent">en 4 pasos.</span>
          </h2>
          <p className="section-sub" style={{ margin: '1rem auto 0' }}>
            No necesitas experiencia previa. Solo venir con ganas de probar algo distinto.
          </p>
        </motion.div>

        <div className="steps-grid">
          {STEPS.map((s, i) => (
            <motion.div
              key={s.num}
              className="step-card"
              initial={{ opacity: 0, y: 25 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: 0.1 + i * 0.12 }}
            >
              <div className="step-num">{s.num}</div>
              <div style={{ fontSize: '1.8rem', marginBottom: '0.75rem' }}>{s.icon}</div>
              <h4>{s.title}</h4>
              <p>{s.desc}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.7 }}
          style={{ textAlign: 'center', marginTop: '3rem' }}
        >
          <button
            className="btn-primary"
            onClick={() => document.getElementById('reservar')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Reservar mi clase gratis →
          </button>
        </motion.div>
      </div>
    </section>
  )
}
