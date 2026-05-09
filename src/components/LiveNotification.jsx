import { useState, useEffect, useRef, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CLASS_SCHEDULE } from '../config'

// ─── Pools de datos reales ──────────────────────────────────
const NAMES = [
  'Pablo', 'Carmen', 'Ana', 'Marcos', 'Sofía', 'Miguel', 'Laura',
  'Javier', 'Elena', 'Rubén', 'Marta', 'Adrián', 'Lucía', 'Diego',
  'Patricia', 'Alejandro', 'Rosa', 'Iván', 'Nerea', 'Tomás',
]

const ORIGINS = [
  'de Las Palmas', 'de Telde', 'de Santa Cruz', 'del sur de la isla',
  'de Maspalomas', 'de Arucas', 'de Gáldar',
]

const PLANS = ['planificación de HIIT funcional', 'planificación de Powerlifting']

// Genera todas las combinaciones reales de día + hora desde config
const CLASS_SLOTS = CLASS_SCHEDULE.flatMap(d =>
  d.slots.map(s => ({ day: d.full, time: s.time, dayId: d.id }))
)

// ─── Tiempo relativo dinámico ───────────────────────────────
function randomTime() {
  const r = Math.random()
  if (r < 0.25) return 'ahora mismo'
  if (r < 0.5)  return `hace ${Math.floor(Math.random() * 4) + 1} min`
  if (r < 0.75) return `hace ${Math.floor(Math.random() * 20) + 5} min`
  return `hace ${Math.floor(Math.random() * 2) + 1} hora${Math.random() > 0.5 ? 's' : ''}`
}

// ─── Generadores de mensajes ────────────────────────────────
function pickRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)]
}

const GENERATORS = [
  // Reserva de alguien
  () => {
    const slot = pickRandom(CLASS_SLOTS)
    const name = pickRandom(NAMES)
    const origin = pickRandom(ORIGINS)
    return {
      icon: '🔥',
      text: `${name} ${origin} reservó el ${slot.day} ${slot.time}`,
      time: randomTime(),
    }
  },
  // Plazas casi llenas
  () => {
    const slot = pickRandom(CLASS_SLOTS)
    const left = Math.floor(Math.random() * 2) + 1
    return {
      icon: '⚡',
      text: `Solo queda${left > 1 ? 'n' : ''} ${left} plaza${left > 1 ? 's' : ''} para el ${slot.day} ${slot.time}`,
      time: randomTime(),
    }
  },
  // Recibió planificación
  () => {
    const name = pickRandom(NAMES)
    const plan = pickRandom(PLANS)
    return {
      icon: '🎁',
      text: `${name} recibió su ${plan} personalizada`,
      time: randomTime(),
    }
  },
  // Completó primera clase
  () => {
    const name = pickRandom(NAMES)
    return {
      icon: '✅',
      text: `${name} completó su primera clase gratis`,
      time: randomTime(),
    }
  },
  // Personas viendo ahora
  () => {
    const n = Math.floor(Math.random() * 6) + 2
    return {
      icon: '👥',
      text: `${n} personas están viendo esta página ahora mismo`,
      time: '',
    }
  },
  // Slot trending
  () => {
    const slot = pickRandom(CLASS_SLOTS)
    return {
      icon: '🎯',
      text: `El ${slot.day} ${slot.time} está siendo muy demandado esta semana`,
      time: randomTime(),
    }
  },
  // Lleva X meses
  () => {
    const name = pickRandom(NAMES)
    const months = Math.floor(Math.random() * 8) + 2
    return {
      icon: '🏆',
      text: `${name} lleva ${months} meses entrenando en Método Dual`,
      time: '',
    }
  },
  // Eligió powerlifting
  () => {
    const name = pickRandom(NAMES)
    return {
      icon: '🏋️',
      text: `${name} eligió la planificación de Powerlifting de regalo`,
      time: randomTime(),
    }
  },
  // Reservó clase + plan
  () => {
    const name = pickRandom(NAMES)
    const origin = pickRandom(ORIGINS)
    return {
      icon: '💪',
      text: `${name} ${origin} reservó su clase gratis y su planificación`,
      time: randomTime(),
    }
  },
]

// ─── Baraja sin repetir el último ─────────────────────────
function generateMessage(lastText) {
  let msg
  let attempts = 0
  do {
    const gen = GENERATORS[Math.floor(Math.random() * GENERATORS.length)]
    msg = gen()
    attempts++
  } while (msg.text === lastText && attempts < 10)
  return msg
}

// ─── Componente ────────────────────────────────────────────
export default function LiveNotification() {
  const [current, setCurrent]   = useState(null)
  const lastTextRef             = useRef('')
  const hideTimerRef            = useRef(null)
  const intervalRef             = useRef(null)

  const show = useCallback(() => {
    const msg = generateMessage(lastTextRef.current)
    lastTextRef.current = msg.text
    setCurrent(msg)

    clearTimeout(hideTimerRef.current)
    hideTimerRef.current = setTimeout(() => setCurrent(null), 4500)
  }, [])

  useEffect(() => {
    const first = setTimeout(show, 8000)
    intervalRef.current = setInterval(show, 22000)
    return () => {
      clearTimeout(first)
      clearTimeout(hideTimerRef.current)
      clearInterval(intervalRef.current)
    }
  }, [show])

  return (
    <div style={{
      position: 'fixed',
      bottom: '1.75rem',
      left: '1.75rem',
      zIndex: 7500,
      maxWidth: '300px',
    }}>
      <AnimatePresence>
        {current && (
          <motion.div
            key={current.text}
            initial={{ opacity: 0, x: -30, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -20, scale: 0.95 }}
            transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
            style={{
              background: 'rgba(26,26,26,0.96)',
              backdropFilter: 'blur(16px)',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: '14px',
              padding: '0.9rem 1.1rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
              boxShadow: '0 8px 32px rgba(0,0,0,0.5)',
              cursor: 'pointer',
            }}
            onClick={() => {
              clearTimeout(hideTimerRef.current)
              setCurrent(null)
            }}
          >
            <div style={{
              width: 36, height: 36,
              background: 'var(--accent-dim)',
              border: '1px solid var(--accent-border)',
              borderRadius: '10px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '1.1rem',
              flexShrink: 0,
            }}>
              {current.icon}
            </div>
            <div style={{ flex: 1 }}>
              <p style={{
                fontSize: '0.8rem',
                color: 'rgba(255,255,255,0.9)',
                lineHeight: 1.4,
                margin: 0,
                fontWeight: 500,
              }}>
                {current.text}
              </p>
              {current.time && (
                <span style={{
                  fontSize: '0.7rem',
                  color: 'var(--white-30)',
                  marginTop: '0.2rem',
                  display: 'block',
                }}>
                  {current.time}
                </span>
              )}
            </div>
            <div style={{
              width: 6, height: 6,
              background: 'var(--accent)',
              borderRadius: '50%',
              flexShrink: 0,
              boxShadow: '0 0 6px var(--accent)',
              animation: 'pulse-dot 1.5s ease-in-out infinite',
            }} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
