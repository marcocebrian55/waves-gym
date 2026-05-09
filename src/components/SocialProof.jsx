import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const STATS = [
  { value: 150, suffix: '+', label: 'Personas\nentrenadas', icon: '👥' },
  { value: 4.9, suffix: '/5', label: 'Valoración\nmedia Google', icon: '⭐' },
  { value: 94, suffix: '%', label: 'Renovación\nde clientes', icon: '🔄' },
  { value: 2, suffix: ' años', label: 'Método Dual\nen Canarias', icon: '🏝️' },
]

function Counter({ value, suffix, started }) {
  const [display, setDisplay] = useState(0)
  const isFloat = !Number.isInteger(value)

  useEffect(() => {
    if (!started) return
    const duration = 1600
    const steps = 50
    const interval = duration / steps
    let step = 0
    const timer = setInterval(() => {
      step++
      const progress = step / steps
      const eased = 1 - Math.pow(1 - progress, 3)
      setDisplay(parseFloat((value * eased).toFixed(isFloat ? 1 : 0)))
      if (step >= steps) clearInterval(timer)
    }, interval)
    return () => clearInterval(timer)
  }, [started, value, isFloat])

  return <>{display}{suffix}</>
}

export default function SocialProof() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 })
  const [started, setStarted] = useState(false)

  useEffect(() => {
    if (inView) setStarted(true)
  }, [inView])

  return (
    <section ref={ref} style={{
      background: 'var(--bg-3)',
      borderTop: '1px solid var(--border)',
      borderBottom: '1px solid var(--border)',
      padding: '3.5rem 0',
      overflow: 'hidden',
    }}>
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
          gap: '1.5rem',
        }}>
          {STATS.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              style={{ textAlign: 'center', padding: '1rem' }}
            >
              <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>{s.icon}</div>
              <div style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(2.2rem, 4vw, 3rem)',
                fontWeight: 900,
                color: 'var(--accent)',
                lineHeight: 1,
                marginBottom: '0.5rem',
              }}>
                <Counter value={s.value} suffix={s.suffix} started={started} />
              </div>
              <div style={{
                fontSize: '0.78rem',
                color: 'var(--white-55)',
                lineHeight: 1.4,
                fontWeight: 600,
                letterSpacing: '0.04em',
                whiteSpace: 'pre-line',
              }}>
                {s.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
