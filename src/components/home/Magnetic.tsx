import { useEffect, useRef, type ReactNode } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'

const PULL = 4 // furthest the button moves toward the cursor
const REACH = 40 // how close the cursor must be before it pulls

/** A gentle magnetic pull toward the cursor. Off for touch and reduced motion. */
export default function Magnetic({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const x = useSpring(useMotionValue(0), { stiffness: 260, damping: 18 })
  const y = useSpring(useMotionValue(0), { stiffness: 260, damping: 18 })

  useEffect(() => {
    if (reduced || !window.matchMedia('(pointer: fine)').matches) return
    const move = (e: PointerEvent) => {
      const el = ref.current
      if (!el) return
      const r = el.getBoundingClientRect()
      const cx = r.left + r.width / 2, cy = r.top + r.height / 2
      const dx = e.clientX - cx, dy = e.clientY - cy
      const gap = Math.hypot(Math.max(Math.abs(dx) - r.width / 2, 0), Math.max(Math.abs(dy) - r.height / 2, 0))
      if (gap > REACH) { x.set(0); y.set(0); return }
      x.set(Math.max(-1, Math.min(1, dx / (r.width / 2))) * PULL)
      y.set(Math.max(-1, Math.min(1, dy / (r.height / 2))) * PULL)
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [reduced, x, y])

  return <motion.div ref={ref} className="magnetic inline-block" style={{ x, y }}>{children}</motion.div>
}
