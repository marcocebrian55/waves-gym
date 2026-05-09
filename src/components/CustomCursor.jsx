import { useEffect, useRef, useState } from 'react'

export default function CustomCursor() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)
  const [hovered, setHovered] = useState(false)
  const pos = useRef({ x: -100, y: -100 })
  const ring = useRef({ x: -100, y: -100 })
  const raf = useRef(null)

  useEffect(() => {
    // Only on non-touch devices
    if (window.matchMedia('(pointer: coarse)').matches) return

    document.body.style.cursor = 'none'

    const move = (e) => {
      pos.current = { x: e.clientX, y: e.clientY }
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${e.clientX - 4}px, ${e.clientY - 4}px)`
      }
    }

    const lerp = () => {
      ring.current.x += (pos.current.x - ring.current.x) * 0.12
      ring.current.y += (pos.current.y - ring.current.y) * 0.12
      if (ringRef.current) {
        const size = hovered ? 44 : 28
        const offset = size / 2
        ringRef.current.style.transform = `translate(${ring.current.x - offset}px, ${ring.current.y - offset}px)`
        ringRef.current.style.width = size + 'px'
        ringRef.current.style.height = size + 'px'
      }
      raf.current = requestAnimationFrame(lerp)
    }

    const onEnter = (e) => {
      if (e.target.closest('button, a, [role="button"], input, select, textarea')) {
        setHovered(true)
      }
    }
    const onLeave = (e) => {
      if (e.target.closest('button, a, [role="button"], input, select, textarea')) {
        setHovered(false)
      }
    }

    window.addEventListener('mousemove', move)
    document.addEventListener('mouseover', onEnter)
    document.addEventListener('mouseout', onLeave)
    raf.current = requestAnimationFrame(lerp)

    return () => {
      document.body.style.cursor = ''
      window.removeEventListener('mousemove', move)
      document.removeEventListener('mouseover', onEnter)
      document.removeEventListener('mouseout', onLeave)
      cancelAnimationFrame(raf.current)
    }
  }, [hovered])

  if (typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches) return null

  return (
    <>
      {/* Dot */}
      <div ref={dotRef} style={{
        position: 'fixed', top: 0, left: 0,
        width: 8, height: 8,
        background: 'var(--accent)',
        borderRadius: '50%',
        pointerEvents: 'none',
        zIndex: 99999,
        transition: 'opacity 0.2s',
        boxShadow: '0 0 6px var(--accent)',
        willChange: 'transform',
      }} />
      {/* Ring */}
      <div ref={ringRef} style={{
        position: 'fixed', top: 0, left: 0,
        width: 28, height: 28,
        border: `1.5px solid ${hovered ? 'var(--accent)' : 'rgba(26,107,255,0.5)'}`,
        borderRadius: '50%',
        pointerEvents: 'none',
        zIndex: 99998,
        transition: 'width 0.25s, height 0.25s, border-color 0.25s',
        willChange: 'transform',
        mixBlendMode: 'normal',
      }} />
    </>
  )
}
