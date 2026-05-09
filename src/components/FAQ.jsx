import { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const FAQS = [
  {
    q: '¿Necesito experiencia previa para apuntarme?',
    a: 'No. Método Dual está diseñado para cualquier nivel. La sesión está guiada de principio a fin y el entrenador adapta las cargas y los ejercicios a cada persona. Si es tu primera vez entrenando, es perfecto.',
  },
  {
    q: '¿En qué consiste exactamente una sesión?',
    a: 'La sesión dura 60 minutos y está dividida en dos bloques: un bloque de fuerza (patrones de movimiento básicos con carga progresiva) y un bloque de HIIT (circuito de alta intensidad). Todo guiado por un entrenador desde el calentamiento hasta el estiramiento final.',
  },
  {
    q: '¿Cuándo son las clases de Método Dual?',
    a: 'Las clases se imparten los martes y jueves en varios horarios: mañana (07:00 y 09:30), tarde (18:00 y 19:30) y noche (21:00). Elige el que mejor encaje en tu semana.',
  },
  {
    q: '¿Hay permanencia mínima o contrato?',
    a: 'No hay permanencia mínima ni contrato. Puedes cancelar tu suscripción cuando quieras con un mes de antelación. Sin letra pequeña.',
  },
  {
    q: '¿Qué diferencia a Método Dual de una clase de CrossFit o de una clase colectiva normal?',
    a: 'Tres cosas: el tamaño del grupo (máximo 8 personas, no 20-30), la progresión (cada sesión está diseñada para que progreses, no para cansarte por cansarte) y la combinación de fuerza real con HIIT en una sola sesión estructurada.',
  },
  {
    q: '¿Qué incluye la clase de cortesía gratuita?',
    a: 'Una sesión completa de Método Dual exactamente igual que las del resto de suscriptores. Nada de tours del gimnasio ni demos. Entrenas de verdad, ves de qué va y al terminar decides sin presión.',
  },
  {
    q: '¿Puedo combinar Método Dual con mis propios entrenamientos en el gym?',
    a: 'Sí. Si contratas el plan Gym + Método Dual (85€/mes) tienes acceso libre al gimnasio además de tus 2 sesiones semanales. Puedes entrenar por tu cuenta los otros días.',
  },
]

export default function FAQ() {
  const [open, setOpen] = useState(null)
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <section className="section-pad faq-section" id="faq" ref={ref}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center' }}
        >
          <span className="label-tag">Preguntas frecuentes</span>
          <h2 className="section-title">
            Dudas normales<br />
            <span className="accent">antes de reservar.</span>
          </h2>
        </motion.div>

        <div className="faq-list">
          {FAQS.map((item, i) => {
            const isOpen = open === i
            return (
              <motion.div
                key={i}
                className={`faq-item${isOpen ? ' open' : ''}`}
                initial={{ opacity: 0, y: 15 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.05 + i * 0.07 }}
              >
                <button
                  className="faq-trigger"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                >
                  {item.q}
                  <span className="faq-arrow">+</span>
                </button>
                <div
                  className={`faq-body${isOpen ? ' open' : ''}`}
                  style={{ maxHeight: isOpen ? '300px' : '0' }}
                >
                  <div className="faq-body-inner">{item.a}</div>
                </div>
              </motion.div>
            )
          })}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
          style={{ textAlign: 'center', marginTop: '2.5rem' }}
        >
          <p style={{ fontSize: '0.88rem', color: 'var(--white-30)', marginBottom: '1rem' }}>
            ¿Tienes otra duda? Escríbenos directamente.
          </p>
          <a
            href="https://wa.me/34600000000"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp"
            style={{ display: 'inline-flex' }}
          >
            <span>💬</span> Pregunta por WhatsApp
          </a>
        </motion.div>
      </div>
    </section>
  )
}
