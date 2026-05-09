import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const TABS = [
  {
    id: 'fuerza',
    label: 'Fuerza',
    title: 'Entrena músculo con cabeza',
    desc: 'Trabajas los patrones fundamentales: empuje, tirón, sentadilla, bisagra. Con carga progresiva y técnica correcta desde el primer día.',
    benefits: ['Más masa muscular', 'Mejor postura y articulaciones', 'Progresión controlada semana a semana', 'Técnica supervisada en todo momento'],
    img: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=700&q=80',
    badge: 'Bloque 1 — Fuerza',
  },
  {
    id: 'hiit',
    label: 'HIIT',
    title: 'Cardio que realmente quema',
    desc: 'Intervalos de alta intensidad diseñados para maximizar el gasto calórico y mejorar tu capacidad cardiovascular sin horas de cardio aburrido.',
    benefits: ['Más gasto energético en menos tiempo', 'Mejora cardiovascular real', 'Variedad en cada sesión', 'Efecto afterburn post-entrenamiento'],
    img: 'https://images.unsplash.com/photo-1601422407692-ec4eeec1d9b3?w=700&q=80',
    badge: 'Bloque 2 — HIIT',
  },
  {
    id: 'grupos',
    label: 'Grupos reducidos',
    title: 'Máximo 8 personas por sesión',
    desc: 'El tamaño del grupo no es casualidad. Con 8 personas el entrenador te ve, te corrige y te motiva. No eres un número más en una sala llena.',
    benefits: ['Atención personalizada real', 'Mejor ambiente y compromiso', 'Adaptaciones individuales', 'Sensación de comunidad sin masificación'],
    img: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=700&q=80',
    badge: 'Máx. 8 plazas',
  },
]

export default function WhatIs() {
  const [active, setActive] = useState('fuerza')
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })
  const tab = TABS.find(t => t.id === active)

  return (
    <section className="section-pad whatis-section" id="metodo" ref={ref}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ marginBottom: '2.5rem' }}
        >
          <span className="label-tag">Qué es Método Dual</span>
          <h2 className="section-title">
            Un sistema de entrenamiento.<br />
            <span className="accent">No una clase más.</span>
          </h2>
          <p className="section-sub">
            Combina fuerza y cardio de alta intensidad en una sola sesión de 60 minutos, con estructura y progresión reales.
          </p>
        </motion.div>

        <div className="tabs-nav">
          {TABS.map(t => (
            <button
              key={t.id}
              className={`tab-btn${active === t.id ? ' active' : ''}`}
              onClick={() => setActive(t.id)}
            >
              {t.label}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            className="tab-panel"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
          >
            <div className="tab-panel-text">
              <h3>{tab.title}</h3>
              <p>{tab.desc}</p>
              <ul className="benefit-list">
                {tab.benefits.map(b => <li key={b}>{b}</li>)}
              </ul>
              <button
                className="btn-primary"
                style={{ marginTop: '2rem' }}
                onClick={() => document.getElementById('reservar')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Pruébalo gratis →
              </button>
            </div>

            <div className="tab-panel-visual">
              <img src={tab.img} alt={tab.title} loading="lazy" />
              <div className="tab-panel-badge">{tab.badge}</div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
