import { useEffect, useRef, useState } from 'react'
import '../styles/CustomCursor.css'

const TRAIL_COUNT = 9

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false)
  const [hovering, setHovering] = useState(false)
  const cursorRef = useRef(null)
  const trailRefs = useRef([])
  const mouse = useRef({ x: -100, y: -100 })
  const cursorPos = useRef({ x: -100, y: -100 })
  const trailPos = useRef(Array.from({ length: TRAIL_COUNT }, () => ({ x: -100, y: -100 })))
  const rafId = useRef(null)

  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!isFinePointer || prefersReducedMotion) return

    setEnabled(true)
    document.documentElement.classList.add('custom-cursor-active')

    const handleMove = (e) => {
      mouse.current.x = e.clientX
      mouse.current.y = e.clientY
    }
    const handleOver = (e) => {
      const interactive = e.target.closest(
        'a, button, input, textarea, select, [role="button"], .contact-card, .skill-chip'
      )
      setHovering(!!interactive)
    }
    const handleLeaveWindow = () => {
      mouse.current.x = -100
      mouse.current.y = -100
    }

    window.addEventListener('mousemove', handleMove, { passive: true })
    window.addEventListener('mouseover', handleOver, { passive: true })
    document.documentElement.addEventListener('mouseleave', handleLeaveWindow)

    const tick = () => {
      cursorPos.current.x += (mouse.current.x - cursorPos.current.x) * 0.35
      cursorPos.current.y += (mouse.current.y - cursorPos.current.y) * 0.35
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${cursorPos.current.x}px, ${cursorPos.current.y}px, 0)`
      }

      let prevX = cursorPos.current.x
      let prevY = cursorPos.current.y
      trailPos.current.forEach((p, i) => {
        const ease = Math.max(0.3 - i * 0.02, 0.12)
        p.x += (prevX - p.x) * ease
        p.y += (prevY - p.y) * ease
        const el = trailRefs.current[i]
        if (el) el.style.transform = `translate3d(${p.x}px, ${p.y}px, 0)`
        prevX = p.x
        prevY = p.y
      })

      rafId.current = requestAnimationFrame(tick)
    }
    rafId.current = requestAnimationFrame(tick)

    return () => {
      window.removeEventListener('mousemove', handleMove)
      window.removeEventListener('mouseover', handleOver)
      document.documentElement.removeEventListener('mouseleave', handleLeaveWindow)
      document.documentElement.classList.remove('custom-cursor-active')
      cancelAnimationFrame(rafId.current)
    }
  }, [])

  if (!enabled) return null

  return (
    <>
      <div className="cursor-trail" aria-hidden="true">
        {Array.from({ length: TRAIL_COUNT }).map((_, i) => (
          <span
            key={i}
            ref={(el) => (trailRefs.current[i] = el)}
            className="cursor-trail-dot"
            style={{ '--i': i }}
          />
        ))}
      </div>
      <div ref={cursorRef} className={`cursor-arrow${hovering ? ' is-hover' : ''}`} aria-hidden="true">
        <img src="/cursor/cursor-56.png" alt="" draggable="false" />
      </div>
    </>
  )
}
