import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { GOOGLE_REVIEWS_URL } from '../config'

const TESTIMONIALS = [
  {
    quote: 'Necesitaba algo que me hiciera volver a entrenar con ganas y dejar de sentir que iba al gimnasio por cumplir. Aquí lo encontré.',
    name: 'Juan José',
    age: '32 años',
    initials: 'JJ',
    color: '#1A6BFF',
    stars: 5,
    months: '4 meses en Método Dual',
  },
  {
    quote: 'Quería una hora que realmente valiera la pena. No una clase llena donde nadie sabe ni cómo estás trabajando. Esto es diferente.',
    name: 'Teresa',
    age: '51 años',
    initials: 'T',
    color: '#9B59B6',
    stars: 5,
    months: '6 meses en Método Dual',
  },
  {
    quote: 'Buscaba perder grasa, ganar confianza y entrenar con un sistema claro. Aquí por fin sentí que tenía sentido lo que hacía.',
    name: 'Ariadna',
    age: '31 años',
    initials: 'A',
    color: '#E74C3C',
    stars: 5,
    months: '3 meses en Método Dual',
  },
  {
    quote: 'Llevaba dos años yendo al gym sin ver resultados. En tres meses con Método Dual noté más cambio que en todo ese tiempo.',
    name: 'Miguel',
    age: '44 años',
    initials: 'M',
    color: '#2980B9',
    stars: 5,
    months: '5 meses en Método Dual',
  },
]

export default function Testimonials() {
  const [current, setCurrent] = useState(0)
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  const next = useCallback(() => setCurrent(c => (c + 1) % TESTIMONIALS.length), [])
  const prev = useCallback(() => setCurrent(c => (c - 1 + TESTIMONIALS.length) % TESTIMONIALS.length), [])

  useEffect(() => {
    const t = setInterval(next, 5500)
    return () => clearInterval(t)
  }, [next])

  const t = TESTIMONIALS[current]

  return (
    <section className="section-pad testimonials-section" ref={ref}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: '3rem' }}
        >
          <span className="label-tag">Testimonios reales</span>
          <h2 className="section-title">
            Lo que dicen las personas<br />
            <span className="accent">que entrenan aquí.</span>
          </h2>

          {/* Google badge */}
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.6rem',
            marginTop: '1rem',
            background: 'var(--bg-3)',
            border: '1px solid var(--border)',
            borderRadius: '100px',
            padding: '0.45rem 1.1rem',
            fontSize: '0.82rem',
            fontWeight: 600,
            color: 'var(--white-55)',
          }}>
            <span style={{ color: '#FFC107', fontSize: '0.9rem' }}>★★★★★</span>
            4.9 · Basado en reseñas de Google
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.3 }}
        >
          <div className="testimonials-slider">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.45, ease: [0.4, 0, 0.2, 1] }}
                className="testimonial-card"
              >
                <div className="testimonial-inner" style={{ borderTop: `3px solid ${t.color}` }}>
                  <div className="stars">
                    {Array.from({ length: t.stars }).map((_, i) => <span key={i}>★</span>)}
                  </div>

                  <p className="testimonial-quote">"{t.quote}"</p>

                  <div className="testimonial-author">
                    <div
                      className="author-avatar"
                      style={{ background: `${t.color}22`, borderColor: `${t.color}66`, color: t.color }}
                    >
                      {t.initials}
                    </div>
                    <div className="author-info">
                      <p>{t.name}, {t.age}</p>
                      <span>{t.months}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="slider-controls">
            <button className="slider-btn" onClick={prev} aria-label="Anterior">‹</button>
            <div className="slider-dots">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  className={`dot${i === current ? ' active' : ''}`}
                  onClick={() => setCurrent(i)}
                  aria-label={`Testimonio ${i + 1}`}
                />
              ))}
            </div>
            <button className="slider-btn" onClick={next} aria-label="Siguiente">›</button>
          </div>

          <div style={{ textAlign: 'center', marginTop: '2rem' }}>
            <a
              href={GOOGLE_REVIEWS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="google-reviews-link"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" style={{ flexShrink: 0 }}>
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
              Ver todas las reseñas en Google
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
