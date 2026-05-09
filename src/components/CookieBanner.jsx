import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const STORAGE_KEY = 'wavesgym_cookies'

export default function CookieBanner() {
  const [visible, setVisible] = useState(() => !localStorage.getItem(STORAGE_KEY))
  const [showModal, setShowModal] = useState(false)

  const accept = () => {
    localStorage.setItem(STORAGE_KEY, 'all')
    setVisible(false)
  }
  const reject = () => {
    localStorage.setItem(STORAGE_KEY, 'necessary')
    setVisible(false)
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="cookie-banner"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 30 }}
          transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
        >
          <p className="cookie-text">
            Usamos cookies para mejorar tu experiencia. Puedes aceptarlas todas o solo las necesarias.{' '}
            <button
              onClick={() => setShowModal(true)}
              style={{ background: 'none', border: 'none', color: 'var(--accent)', cursor: 'pointer', textDecoration: 'underline', fontSize: 'inherit', padding: 0 }}
            >
              Más información
            </button>
          </p>
          <div className="cookie-actions">
            <button className="cookie-btn reject" onClick={reject}>Solo necesarias</button>
            <button className="cookie-btn accept" onClick={accept}>Aceptar todas</button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
