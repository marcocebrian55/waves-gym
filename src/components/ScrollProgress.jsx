import { useEffect, useState } from 'react'
import { motion, useSpring } from 'framer-motion'

export default function ScrollProgress() {
  const [pct, setPct] = useState(0)
  const spring = useSpring(0, { stiffness: 200, damping: 30 })

  useEffect(() => {
    const onScroll = () => {
      const el = document.documentElement
      const scrolled = el.scrollTop / (el.scrollHeight - el.clientHeight)
      setPct(scrolled)
      spring.set(scrolled)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [spring])

  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, right: 0,
      height: '3px', zIndex: 9999, background: 'rgba(255,255,255,0.05)',
    }}>
      <motion.div
        style={{
          height: '100%',
          background: 'linear-gradient(90deg, var(--accent), var(--accent-light))',
          scaleX: spring,
          transformOrigin: '0%',
          boxShadow: '0 0 8px var(--accent)',
        }}
      />
    </div>
  )
}
