import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'

interface ShutterPreloaderProps {
  onDone: () => void
}

/**
 * 相机光学快门与光圈刻度开场（0.72s）：定调视觉总监 × 商业摄影师美学气场。
 */
export function ShutterPreloader({ onDone }: ShutterPreloaderProps) {
  const reduceMotion = useReducedMotion()
  const [progress, setProgress] = useState(0)
  const [visible, setVisible] = useState(!reduceMotion)

  useEffect(() => {
    if (reduceMotion) {
      onDone()
      return
    }
    let rafId = 0
    const start = performance.now()
    const duration = 680

    const step = (now: number) => {
      const t = Math.min(1, (now - start) / duration)
      const eased = 1 - Math.pow(1 - t, 3)
      setProgress(Math.round(eased * 100))
      if (t < 1) {
        rafId = requestAnimationFrame(step)
      } else {
        setTimeout(() => {
          setVisible(false)
          onDone()
        }, 100)
      }
    }

    rafId = requestAnimationFrame(step)
    return () => cancelAnimationFrame(rafId)
  }, [onDone, reduceMotion])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.72, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-white px-6 py-8 sm:px-12 sm:py-10"
        >
          <div className="flex items-center justify-between font-mono text-xs text-[#5C626E]">
            <span>ABBY ZHAO — ATELIER</span>
            <span>f/1.4 · 1/250s · ISO 100</span>
          </div>

          <div className="mx-auto w-full max-w-4xl">
            <div className="flex items-baseline justify-between">
              <span className="font-editorial text-2xl italic text-[#5C626E] sm:text-3xl">
                Design Leadership &amp; Commercial Photography
              </span>
              <span className="font-editorial text-6xl font-medium tracking-tight text-[#0C0D10] tabular-nums sm:text-8xl">
                {String(progress).padStart(2, '0')}
              </span>
            </div>
            <div className="mt-5 h-[1.5px] w-full overflow-hidden bg-[#0C0D10]/10">
              <div
                className="h-full origin-left bg-[#0A6B5C]"
                style={{ transform: `scaleX(${progress / 100})` }}
              />
            </div>
          </div>

          <div className="flex items-center justify-between font-mono text-[11px] text-[#5C626E]">
            <span>HANGZHOU / REMOTE UTC+8</span>
            <span>2009 — {new Date().getFullYear()}</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
