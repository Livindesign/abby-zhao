import { useEffect, useState } from 'react'

interface ShutterPreloaderProps {
  onDone: () => void
}

/**
 * 现代光学快门极速揭幕（0.58s）：纯白光圈缩放切入，零拖沓
 */
export function ShutterPreloader({ onDone }: ShutterPreloaderProps) {
  const [phase, setPhase] = useState<'in' | 'out' | 'gone'>('in')

  useEffect(() => {
    const t1 = window.setTimeout(() => setPhase('out'), 240)
    const t2 = window.setTimeout(() => {
      setPhase('gone')
      onDone()
    }, 600)
    return () => {
      window.clearTimeout(t1)
      window.clearTimeout(t2)
    }
  }, [onDone])

  if (phase === 'gone') return null

  return (
    <div
      aria-hidden
      className={`pointer-events-none fixed inset-0 z-[100] flex items-center justify-center bg-[#09090B] transition-all duration-400 ease-[cubic-bezier(0.76,0,0.24,1)] ${
        phase === 'out' ? 'scale-105 opacity-0' : 'scale-100 opacity-100'
      }`}
    >
      <div className="flex items-center gap-3 text-white">
        <span className="h-2.5 w-2.5 rounded-full bg-[#E11D48]" />
        <span className="font-mono text-xs tracking-[0.34em] uppercase">
          ABBY ZHAO · VISUAL STUDIO
        </span>
      </div>
    </div>
  )
}
