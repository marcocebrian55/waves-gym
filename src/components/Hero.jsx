import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const WORD_GROUPS = [
  ['Entrena', 'con'],
  ['estructura.'],
  ['Mejora', 'de'],
  ['verdad.'],
]

function AnimatedTitle() {
  return (
    <h1 className="hero-title" aria-label="Entrena con estructura. Mejora de verdad.">
      {WORD_GROUPS.map((group, gi) => (
        <span key={gi} style={{ display: 'block' }}>
          {group.map((word, wi) => (
            <motion.span
              key={word + wi}
              style={{ display: 'inline-block', marginRight: '0.22em' }}
              initial={{ opacity: 0, y: 40, rotateX: -20 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{
                duration: 0.65,
                ease: [0.16, 1, 0.3, 1],
                delay: 0.3 + gi * 0.18 + wi * 0.08,
              }}
            >
              {gi === 1 ? <span className="accent">{word}</span>
                : gi === 2 && wi === 0 ? <span className="stroke">{word}</span>
                : word}
            </motion.span>
          ))}
        </span>
      ))}
    </h1>
  )
}

const ROTATING_SUBTITLES = [
  '1ª clase gratis + planificación personalizada de regalo. Sin compromiso.',
  'Método Dual o Powerlifting · Máximo 8 personas · 60 minutos reales.',
  'Sin masificación. Sin improvisar. Con estructura y progresión de verdad.',
]

const STATS = [
  { num: 8, suffix: '', label: 'Personas\nmáx. por grupo' },
  { num: 60, suffix: '\'', label: 'Sesión guiada\ncompleta' },
  { num: 55, suffix: '€', label: 'Al mes —\nMétodo Dual' },
  { num: 94, suffix: '%', label: 'Tasa de\nrenovación' },
]

function StatCounter({ num, suffix, label }) {
  const [val, setVal] = useState(0)
  const [started, setStarted] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setStarted(true), 900)
    return () => clearTimeout(t)
  }, [])

  useEffect(() => {
    if (!started) return
    const steps = 40
    const dur = 1400
    let step = 0
    const timer = setInterval(() => {
      step++
      const ease = 1 - Math.pow(1 - step / steps, 3)
      setVal(Math.round(num * ease))
      if (step >= steps) clearInterval(timer)
    }, dur / steps)
    return () => clearInterval(timer)
  }, [started, num])

  return (
    <div className="hero-stat">
      <div className="hero-stat-num">
        {started ? val : 0}{suffix}
      </div>
      <div className="hero-stat-label" style={{ whiteSpace: 'pre-line' }}>{label}</div>
    </div>
  )
}

export default function Hero() {
  const bgRef = useRef(null)
  const [subIdx, setSubIdx] = useState(0)

  // Parallax
  useEffect(() => {
    const onScroll = () => {
      if (bgRef.current) {
        bgRef.current.style.transform = `translateY(${window.scrollY * 0.3}px)`
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Rotating subtitle
  useEffect(() => {
    const t = setInterval(() => setSubIdx(i => (i + 1) % ROTATING_SUBTITLES.length), 3500)
    return () => clearInterval(t)
  }, [])

  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section className="hero" id="inicio">
      <motion.div
        ref={bgRef}
        className="hero-bg"
        initial={{ scale: 1.08 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2.2, ease: [0.4, 0, 0.2, 1] }}
      />
      <div className="hero-overlay" />
      <div className="hero-noise" />

      {/* Animated orbs */}
      <div className="hero-orb orb-1" />
      <div className="hero-orb orb-2" />

      <div className="container hero-content">
        <div style={{ maxWidth: '760px' }}>
          <motion.div
            className="hero-badge"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.15 }}
          >
            <span className="hero-badge-dot" />
            Waves Gym · 1ª Clase Gratis · Planificación de Regalo
          </motion.div>

          <AnimatedTitle />

          {/* Rotating subtitle */}
          <div style={{ minHeight: '3.5rem', marginBottom: '2.5rem', overflow: 'hidden' }}>
            <AnimatePresence mode="wait">
              <motion.p
                key={subIdx}
                className="hero-sub"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.45 }}
                style={{ marginBottom: 0 }}
              >
                {ROTATING_SUBTITLES[subIdx]}
              </motion.p>
            </AnimatePresence>
          </div>

          <motion.div
            className="hero-ctas"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.1 }}
          >
            <button className="btn-primary btn-magnetic" onClick={() => scrollTo('reservar')}>
              Quiero mi clase gratis
            </button>
            <button className="btn-ghost" onClick={() => scrollTo('metodo')}>
              Ver cómo funciona →
            </button>
          </motion.div>

          <motion.div
            className="hero-stats"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.3 }}
          >
            {STATS.map(s => (
              <StatCounter key={s.label} num={s.num} suffix={s.suffix} label={s.label} />
            ))}
          </motion.div>
        </div>
      </div>

      <div className="hero-scroll">
        <div className="scroll-mouse" />
        <span>Scroll</span>
      </div>
    </section>
  )
}
