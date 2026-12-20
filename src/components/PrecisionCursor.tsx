import { useEffect, useState } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react'

export function PrecisionCursor() {
  const reduceMotion = useReducedMotion()
  const [enabled, setEnabled] = useState(false)
  const [cursorLabel, setCursorLabel] = useState('')
  const [visible, setVisible] = useState(false)

  const mouseX = useMotionValue(-100)
  const mouseY = useMotionValue(-100)
  const springX = useSpring(mouseX, { stiffness: 420, damping: 32, mass: 0.35 })
  const springY = useSpring(mouseY, { stiffness: 420, damping: 32, mass: 0.35 })

  useEffect(() => {
    if (reduceMotion) return
    const mq = window.matchMedia('(pointer: fine)')
    if (!mq.matches) return
    setEnabled(true)

    let lastLabel = ''
    let isShown = false
    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX)
      mouseY.set(e.clientY)
      if (!isShown) {
        isShown = true
        setVisible(true)
      }
      const target = e.target as HTMLElement | null
      const labelled = target?.closest<HTMLElement>('[data-cursor-label]')
      const next = labelled?.dataset.cursorLabel || ''
      if (next !== lastLabel) {
        lastLabel = next
        setCursorLabel(next)
      }
    }
    const onLeave = () => {
      isShown = false
      setVisible(false)
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    document.addEventListener('mouseleave', onLeave)
    return () => {
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseleave', onLeave)
    }
  }, [mouseX, mouseY, reduceMotion])

  if (!enabled || reduceMotion) return null
  const hasLabel = Boolean(cursorLabel)

  return (
    <motion.div
      aria-hidden="true"
      style={{ x: springX, y: springY, translateX: '-50%', translateY: '-50%' }}
      animate={{
        opacity: visible ? 1 : 0,
        width: hasLabel ? 96 : 11,
        height: hasLabel ? 36 : 11,
      }}
      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
      className="pointer-events-none fixed left-0 top-0 z-[90] flex items-center justify-center rounded-full border border-[#0C0D10]/20 bg-[#0C0D10]/92 text-[11px] font-medium tracking-[0.14em] text-white backdrop-blur-md"
    >
      {hasLabel && <span className="font-mono uppercase">{cursorLabel}</span>}
    </motion.div>
  )
}
