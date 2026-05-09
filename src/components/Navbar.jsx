import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { WHATSAPP_NUMBER } from '../config'

const NAV_LINKS = [
  { label: 'Método', href: '#metodo' },
  { label: 'Powerlifting', href: '#powerlifting' },
  { label: 'Horario', href: '#horario' },
  { label: 'Precios', href: '#precios' },
  { label: 'FAQ', href: '#faq' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = ['metodo', 'powerlifting', 'horario', 'precios', 'faq']
    const observers = sections.map(id => {
      const el = document.getElementById(id)
      if (!el) return null
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActive(id) },
        { rootMargin: '-40% 0px -55% 0px' }
      )
      obs.observe(el)
      return obs
    })
    return () => observers.forEach(o => o?.disconnect())
  }, [])

  const scrollTo = (href) => {
    setMenuOpen(false)
    const id = href.replace('#', '')
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <nav className={`navbar${scrolled ? ' scrolled' : ''}`}>
        <div className="container navbar-inner">
          <button className="navbar-logo" style={{background:'none',border:'none',cursor:'pointer'}} onClick={() => window.scrollTo({top:0,behavior:'smooth'})}>
            WAVES GYM <span>· MÉTODO DUAL</span>
          </button>

          <ul className="navbar-links">
            {NAV_LINKS.map(l => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className={active === l.href.replace('#','') ? 'active' : ''}
                  onClick={e => { e.preventDefault(); scrollTo(l.href) }}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="navbar-cta">
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost"
              style={{fontSize:'0.82rem', padding:'0.6rem 1.2rem'}}
            >
              WhatsApp
            </a>
            <button
              className="btn-primary"
              style={{fontSize:'0.82rem', padding:'0.6rem 1.2rem'}}
              onClick={() => scrollTo('#reservar')}
            >
              Clase gratis
            </button>
          </div>

          <button
            className={`hamburger${menuOpen ? ' open' : ''}`}
            onClick={() => setMenuOpen(v => !v)}
            aria-label="Menú"
          >
            <span /><span /><span />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="mobile-menu"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
          >
            {NAV_LINKS.map(l => (
              <button key={l.href} onClick={() => scrollTo(l.href)}>
                {l.label}
              </button>
            ))}
            <button onClick={() => scrollTo('#reservar')} style={{color:'var(--accent)'}}>
              Clase gratis →
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
