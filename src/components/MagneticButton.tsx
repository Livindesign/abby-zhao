import { useRef } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react'

interface MagneticButtonProps {
  children: React.ReactNode
  className?: string
  strength?: number
  onClick?: () => void
  href?: string
  target?: string
  rel?: string
  type?: 'button' | 'submit'
  ariaLabel?: string
}

export function MagneticButton({
  children,
  className = '',
  strength = 0.25,
  onClick,
  href,
  target,
  rel,
  type = 'button',
  ariaLabel,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null)
  const reduceMotion = useReducedMotion()

  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const x = useSpring(rawX, { stiffness: 260, damping: 20, mass: 0.45 })
  const y = useSpring(rawY, { stiffness: 260, damping: 20, mass: 0.45 })

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduceMotion || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    rawX.set((e.clientX - (rect.left + rect.width / 2)) * strength)
    rawY.set((e.clientY - (rect.top + rect.height / 2)) * strength)
  }

  const handleLeave = () => {
    rawX.set(0)
    rawY.set(0)
  }

  const inner = href ? (
    <a href={href} target={target} rel={rel} onClick={onClick} aria-label={ariaLabel} className={className}>
      {children}
    </a>
  ) : (
    <button type={type} onClick={onClick} aria-label={ariaLabel} className={className}>
      {children}
    </button>
  )

  return (
    <motion.div
      ref={ref}
      style={reduceMotion ? undefined : { x, y }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className="inline-flex"
    >
      {inner}
    </motion.div>
  )
}
