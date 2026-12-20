import { useEffect, useState } from 'react'

interface ShutterPreloaderProps {
  onDone: () => void
}

/**
 * 胶片暗房揭幕（0.62s 极速）：双帘水平对开露出画册首屏，绝不拖慢首屏进入
 */
export function ShutterPreloader({ onDone }: ShutterPreloaderProps) {
  const [phase, setPhase] = useState<'visible' | 'opening' | 'gone'>('visible')

  useEffect(() => {
    const t1 = window.setTimeout(() => setPhase('opening'), 260)
    const t2 = window.setTimeout(() => {
      setPhase('gone')
      onDone()
    }, 680)
    return () => {
      window.clearTimeout(t1)
      window.clearTimeout(t2)
    }
  }, [onDone])

  if (phase === 'gone') return null

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[100] flex overflow-hidden"
    >
      {/* 左侧暗房帘幕 */}
      <div
        className={`h-full w-1/2 bg-[#100F0E] transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] ${
          phase === 'opening' ? '-translate-x-full' : 'translate-x-0'
        }`}
      />
      {/* 右侧暗房帘幕 */}
      <div
        className={`h-full w-1/2 bg-[#100F0E] transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] ${
          phase === 'opening' ? 'translate-x-full' : 'translate-x-0'
        }`}
      />
      {/* 中央光学刊头印记 */}
      <div
        className={`absolute inset-0 flex flex-col items-center justify-center text-[#F3EFE7] transition-opacity duration-300 ${
          phase === 'opening' ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <p className="font-mono text-[10px] tracking-[0.34em] text-[#B84A27] uppercase">
          ISSUE NO. 16 · HANGZHOU
        </p>
        <p className="mt-2 font-editorial text-3xl italic tracking-wide sm:text-4xl">
          Abby Zhao
        </p>
      </div>
    </div>
  )
}
