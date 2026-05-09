import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import {
  GYM_PHONE, GYM_EMAIL, GYM_ADDRESS, GYM_CITY,
  GYM_TRANSPORT, GYM_MAPS_EMBED, GYM_MAPS_LINK,
  CLASS_SCHEDULE,
} from '../config'

// Genera las líneas de horario desde config, sin duplicar hardcode
function buildScheduleLines() {
  const lines = CLASS_SCHEDULE.map(d => {
    const times = d.slots.map(s => s.time)
    const first = times[0]
    const last  = times[times.length - 1]
    return `${d.full}: ${first} – ${last}`
  })
  lines.push('Resto de días: Gym libre')
  return lines
}

const INFO = [
  {
    icon: '📍',
    title: 'Dirección',
    lines: [GYM_ADDRESS, GYM_CITY],
  },
  {
    icon: '🕐',
    title: 'Horario clases',
    lines: buildScheduleLines(),
  },
  {
    icon: '📞',
    title: 'Contacto',
    lines: [GYM_PHONE, GYM_EMAIL],
  },
  {
    icon: '🚗',
    title: 'Cómo llegar',
    lines: GYM_TRANSPORT,
  },
]

export default function Location() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section ref={ref} style={{ background: 'var(--bg-2)', padding: '7rem 0' }}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ marginBottom: '3rem' }}
        >
          <span className="label-tag">Dónde estamos</span>
          <h2 className="section-title">
            Waves Gym en<br />
            <span className="accent">Gran Canaria.</span>
          </h2>
          <p className="section-sub">
            Ven a conocernos. Primera clase gratis, sin compromiso ni formularios interminables.
          </p>
        </motion.div>

        <div className="location-grid" style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '2rem',
          alignItems: 'start',
        }}>
          {/* Info cards */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            {INFO.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.1 + i * 0.1 }}
                style={{
                  background: 'var(--bg-3)',
                  border: '1px solid var(--border)',
                  borderRadius: 'var(--radius)',
                  padding: '1.5rem',
                  transition: 'border-color 0.3s',
                }}
                onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--accent-border)'}
                onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}
              >
                <div style={{ fontSize: '1.5rem', marginBottom: '0.75rem' }}>{item.icon}</div>
                <h4 style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '0.95rem',
                  fontWeight: 800,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  color: 'var(--accent)',
                  marginBottom: '0.6rem',
                }}>
                  {item.title}
                </h4>
                {item.lines.map((l, j) => (
                  <p key={j} style={{ fontSize: '0.84rem', color: 'var(--white-55)', lineHeight: 1.6 }}>{l}</p>
                ))}
              </motion.div>
            ))}
          </div>

          {/* Mapa */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            style={{
              background: 'var(--bg-3)',
              border: '1px solid var(--border)',
              borderRadius: 'var(--radius-lg)',
              overflow: 'hidden',
              aspectRatio: '4/3',
              position: 'relative',
            }}
          >
            <iframe
              src={GYM_MAPS_EMBED}
              width="100%"
              height="100%"
              style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) saturate(0.8)' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title={`Ubicación Waves Gym — ${GYM_CITY}`}
            />
            <div style={{
              position: 'absolute',
              bottom: '1rem', left: '1rem',
              background: 'rgba(10,10,10,0.9)',
              backdropFilter: 'blur(12px)',
              border: '1px solid var(--border)',
              borderRadius: '10px',
              padding: '0.6rem 1rem',
              fontFamily: 'var(--font-display)',
              fontSize: '0.82rem',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.06em',
              color: 'var(--accent)',
            }}>
              📍 Waves Gym · {GYM_CITY}
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.7 }}
          style={{ marginTop: '2rem' }}
        >
          <a
            href={GYM_MAPS_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost"
            style={{ display: 'inline-flex' }}
          >
            📍 Cómo llegar — Google Maps
          </a>
        </motion.div>
      </div>
    </section>
  )
}
