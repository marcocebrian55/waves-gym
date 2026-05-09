import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const PAINS = [
  {
    icon: '🎯',
    title: 'Entrenas sin dirección',
    desc: 'Vas al gym, haces máquinas o clases y sales con la sensación de haber hecho algo, pero sin una progresión real.',
  },
  {
    icon: '🔁',
    title: 'Siempre lo mismo',
    desc: 'Si cada semana haces lo mismo, con el mismo ambiente y sin energía, acabas soltándolo o yendo por inercia.',
  },
  {
    icon: '⏱️',
    title: 'No quieres perder más tiempo',
    desc: 'Necesitas una sesión clara, útil y efectiva. No pasar una hora dando vueltas o esperando tu turno en una clase llena.',
  },
  {
    icon: '📉',
    title: 'Notas que no progresas',
    desc: 'Llevas meses entrenando pero no ves cambios reales. El cuerpo se adapta y sin estructura, el progreso se estanca.',
  },
]

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.55, ease: [0.4, 0, 0.2, 1], delay: i * 0.1 },
  }),
}

export default function PainPoints() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section className="section-pad" style={{ background: 'var(--bg-2)' }} ref={ref}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="label-tag">¿Te identificas?</span>
          <h2 className="section-title">
            Si llevas tiempo entrenando<br />
            sin notar cambios,{' '}
            <span className="accent">el problema<br />no eres tú.</span>
          </h2>
          <p className="section-sub">
            El problema es ir a sitios donde entras, haces cuatro cosas sin estructura y te vas igual. Método Dual nace para darte lo contrario.
          </p>
        </motion.div>

        <div className="pain-grid">
          {PAINS.map((p, i) => (
            <motion.div
              key={p.title}
              className="pain-card"
              custom={i}
              variants={cardVariants}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
            >
              <div className="pain-icon">{p.icon}</div>
              <h3>{p.title}</h3>
              <p>{p.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
