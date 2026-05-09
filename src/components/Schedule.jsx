import { useState, useEffect, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { CLASS_SCHEDULE, CLASS_NAME, CLASS_DURATION, WHATSAPP_NUMBER } from '../config'

// ─── Días decorativos completos de la semana ───────────────
const ALL_DAYS = [
  { id: 'lun', label: 'LUN', full: 'Lunes',     jsDay: 1 },
  { id: 'mar', label: 'MAR', full: 'Martes',    jsDay: 2 },
  { id: 'mie', label: 'MIÉ', full: 'Miércoles', jsDay: 3 },
  { id: 'jue', label: 'JUE', full: 'Jueves',    jsDay: 4 },
  { id: 'vie', label: 'VIE', full: 'Viernes',   jsDay: 5 },
  { id: 'sab', label: 'SÁB', full: 'Sábado',    jsDay: 6 },
  { id: 'dom', label: 'DOM', full: 'Domingo',   jsDay: 0 },
]

const CLASS_DAY_IDS = new Set(CLASS_SCHEDULE.map(d => d.id))

// ─── Determina qué día mostrar por defecto ──────────────────
function getDefaultDay() {
  const now  = new Date()
  const jsDay = now.getDay()  // 0=Dom … 6=Sáb
  const hm    = now.getHours() * 60 + now.getMinutes()
  const lastSlotStart = 21 * 60  // 21:00

  // Días de clase ordenados
  const classDays = CLASS_SCHEDULE.map(d => d.jsDay).sort((a, b) => a - b)

  // ¿Estamos hoy en un día de clase y todavía hay slots?
  const todayClass = CLASS_SCHEDULE.find(d => d.jsDay === jsDay)
  if (todayClass && hm < lastSlotStart + 30) return todayClass.id

  // Si no, busca el próximo día de clase
  for (let offset = 1; offset <= 7; offset++) {
    const nextJsDay = (jsDay + offset) % 7
    const next = CLASS_SCHEDULE.find(d => d.jsDay === nextJsDay)
    if (next) return next.id
  }

  return CLASS_SCHEDULE[0].id
}

// ─── Variación realista del aforo ──────────────────────────
// Usa la fecha del día como semilla para que varíe día a día
// pero sea consistente dentro del mismo día de visita
function seedRandom(seed) {
  let s = seed
  return () => {
    s = (s * 16807 + 0) % 2147483647
    return (s - 1) / 2147483646
  }
}

function getLiveSlots(dayConfig) {
  const today = new Date()
  const seed  = today.getFullYear() * 10000 + (today.getMonth() + 1) * 100 + today.getDate() + dayConfig.jsDay
  const rand  = seedRandom(seed)

  return dayConfig.slots.map(slot => {
    // ±1 variación aleatoria sobre la base, sin superar capacidad
    const delta = Math.round((rand() - 0.5) * 2)  // -1, 0 o +1
    const taken = Math.min(slot.capacity, Math.max(0, slot.takenBase + delta))
    return { ...slot, taken, total: slot.capacity }
  })
}

// ─── Countdown a la próxima clase ──────────────────────────
function NextClassCountdown() {
  const [timeStr, setTimeStr] = useState('')

  useEffect(() => {
    const calc = () => {
      const now        = new Date()
      const jsDay      = now.getDay()
      const currentMin = now.getHours() * 60 + now.getMinutes()

      const allSlots = CLASS_SCHEDULE.flatMap(d =>
        d.slots.map(s => {
          const [h, m] = s.time.split(':').map(Number)
          return { jsDay: d.jsDay, full: d.full, min: h * 60 + m }
        })
      )

      let best = null
      for (let offset = 0; offset <= 7; offset++) {
        const checkDay = (jsDay + offset) % 7
        const candidates = allSlots
          .filter(s => s.jsDay === checkDay)
          .filter(s => offset > 0 || s.min > currentMin + 20)

        if (candidates.length) {
          best = { ...candidates[0], daysAhead: offset }
          break
        }
      }

      if (!best) { setTimeStr(''); return }

      const th = String(Math.floor(best.min / 60)).padStart(2, '0')
      const tm = String(best.min % 60).padStart(2, '0')

      if (best.daysAhead === 0) {
        const diff  = best.min - currentMin
        const hLeft = Math.floor(diff / 60)
        const mLeft = diff % 60
        setTimeStr(`Próxima clase hoy ${th}:${tm} — en ${hLeft > 0 ? `${hLeft}h ` : ''}${mLeft}min`)
      } else if (best.daysAhead === 1) {
        setTimeStr(`Próxima clase mañana (${best.full}) a las ${th}:${tm}`)
      } else {
        setTimeStr(`Próxima clase: ${best.full} a las ${th}:${tm} (en ${best.daysAhead} días)`)
      }
    }

    calc()
    const t = setInterval(calc, 30000)
    return () => clearInterval(t)
  }, [])

  if (!timeStr) return null

  return (
    <div style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: '0.6rem',
      background: 'var(--accent-dim)',
      border: '1px solid var(--accent-border)',
      borderRadius: '10px',
      padding: '0.5rem 1rem',
      fontSize: '0.82rem',
      fontWeight: 600,
      color: 'var(--accent-light)',
      marginBottom: '1.75rem',
    }}>
      <span style={{
        width: 7, height: 7,
        background: 'var(--accent)',
        borderRadius: '50%',
        boxShadow: '0 0 6px var(--accent)',
        animation: 'pulse-dot 1.5s ease-in-out infinite',
        flexShrink: 0,
      }} />
      {timeStr}
    </div>
  )
}

// ─── Tarjeta de slot ────────────────────────────────────────
function SlotCard({ slot }) {
  const pct         = (slot.taken / slot.total) * 100
  const isFull      = slot.taken >= slot.total
  const isAlmostFull = !isFull && slot.taken >= slot.total - 2
  const available   = slot.total - slot.taken

  const barColor = isFull
    ? '#1A6BFF'
    : isAlmostFull
      ? 'linear-gradient(90deg, #1A6BFF, #4D8FFF)'
      : 'linear-gradient(90deg, #4CAF50, #8BC34A)'

  const handleBook = () => {
    if (isFull) {
      window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=Hola%2C%20quiero%20apuntarme%20a%20la%20lista%20de%20espera%20para%20las%20${encodeURIComponent(slot.time)}`, '_blank')
    } else {
      document.getElementById('reservar')?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <motion.div
      className={`slot-card${isFull ? ' full' : ''}`}
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      layout
    >
      {slot.trending && !isFull && (
        <div style={{
          position: 'absolute', top: '0.75rem', right: '0.75rem',
          background: 'var(--accent-dim)',
          border: '1px solid var(--accent-border)',
          borderRadius: '6px',
          fontSize: '0.6rem',
          fontWeight: 800,
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
          color: 'var(--accent)',
          padding: '0.2rem 0.5rem',
        }}>🔥 Trending</div>
      )}

      <div className="slot-time">{slot.time}</div>
      <div className="slot-name">{CLASS_NAME} · {CLASS_DURATION} min</div>

      <div className="slot-capacity">
        <span className="slot-capacity-text">
          {isFull
            ? 'Completo'
            : `${available} plaza${available !== 1 ? 's' : ''} libre${available !== 1 ? 's' : ''}`}
          {isAlmostFull && !isFull && (
            <span style={{ color: 'var(--accent)', marginLeft: '0.4rem', fontSize: '0.7rem', fontWeight: 700 }}>
              ¡Últimas!
            </span>
          )}
        </span>
        {isFull && <span className="slot-badge-full">COMPLETO</span>}
      </div>

      <div className="capacity-bar">
        <motion.div
          className="capacity-fill"
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.9, ease: [0.4, 0, 0.2, 1], delay: 0.25 }}
          style={{ background: barColor }}
        />
      </div>

      <button className="slot-cta" onClick={handleBook}>
        {isFull ? 'Lista de espera →' : 'Reservar esta hora →'}
      </button>
    </motion.div>
  )
}

// ─── Sección principal ──────────────────────────────────────
export default function Schedule() {
  const [activeDay, setActiveDay] = useState(getDefaultDay)
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  const dayConfig  = CLASS_SCHEDULE.find(d => d.id === activeDay)
  const liveSlots  = useMemo(() => dayConfig ? getLiveSlots(dayConfig) : [], [activeDay])
  const availableCount = liveSlots.filter(s => s.taken < s.total).length

  return (
    <section className="section-pad schedule-section" id="horario" ref={ref}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ marginBottom: '1.5rem' }}
        >
          <span className="label-tag">Horario de clases</span>
          <h2 className="section-title">
            Martes y jueves.<br />
            <span className="accent">Elige tu hora.</span>
          </h2>
          <p className="section-sub">
            Máximo {CLASS_SCHEDULE[0]?.slots[0]?.capacity ?? 8} personas por sesión.
            Elige el horario que mejor encaja en tu semana y reserva tu plaza.
          </p>
        </motion.div>

        <NextClassCountdown />

        {/* Navegación días */}
        <div className="days-nav">
          {ALL_DAYS.map(d => {
            const hasClass = CLASS_DAY_IDS.has(d.id)
            return (
              <button
                key={d.id}
                className={`day-btn${activeDay === d.id ? ' active' : ''}`}
                onClick={() => hasClass && setActiveDay(d.id)}
                title={d.full}
                style={{ opacity: hasClass ? 1 : 0.35, cursor: hasClass ? 'pointer' : 'default' }}
              >
                <span className="day-name">{d.label}</span>
                {hasClass && <span className="day-dot" />}
              </button>
            )
          })}
        </div>

        <AnimatePresence mode="wait">
          {dayConfig ? (
            <motion.div
              key={activeDay}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
            >
              <p style={{ fontSize: '0.8rem', color: 'var(--white-30)', marginBottom: '1.25rem', letterSpacing: '0.04em' }}>
                {dayConfig.full} — {availableCount} horario{availableCount !== 1 ? 's' : ''} con plazas disponibles
              </p>
              <div className="schedule-grid">
                {liveSlots.map(s => (
                  <SlotCard key={s.time} slot={s} />
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key={activeDay + '-empty'}
              className="schedule-empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <span>🏖️</span>
              <p>Sin clases este día. Las sesiones son los <strong>martes y jueves</strong>.</p>
            </motion.div>
          )}
        </AnimatePresence>

        <p style={{ marginTop: '1.5rem', fontSize: '0.78rem', color: 'var(--white-30)' }}>
          * Plazas orientativas actualizadas diariamente. Para confirmar disponibilidad exacta contáctanos por WhatsApp.
        </p>
      </div>
    </section>
  )
}
