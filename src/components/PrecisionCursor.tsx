import { useEffect, useRef } from 'react'

/**
 * 现代光学圆环磁吸光标（仅桌面精细指针，纯 GPU translate3d）
 */
export function PrecisionCursor() {
  const pillRef = useRef<HTMLDivElement>(null)
  const textRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return
    const pill = pillRef.current
    const text = textRef.current
    if (!pill || !text) return

    let mx = -120
    let my = -120
    let px = -120
    let py = -120
    let raf = 0

    const onMove = (e: MouseEvent) => {
      mx = e.clientX
      my = e.clientY
      const el = (e.target as HTMLElement | null)?.closest<HTMLElement>('[data-cursor]')
      if (el) {
        text.textContent = el.getAttribute('data-cursor') || ''
        pill.dataset.open = 'true'
      } else {
        text.textContent = ''
        pill.dataset.open = 'false'
      }
    }

    const onLeave = () => {
      mx = -120
      my = -120
      pill.dataset.open = 'false'
    }

    const tick = () => {
      px += (mx - px) * 0.2
      py += (my - py) * 0.2
      pill.style.transform = `translate3d(${px}px, ${py}px, 0)`
      raf = window.requestAnimationFrame(tick)
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    document.addEventListener('mouseleave', onLeave)
    raf = window.requestAnimationFrame(tick)
    return () => {
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseleave', onLeave)
      window.cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <div
      ref={pillRef}
      aria-hidden
      data-open="false"
      className="pointer-events-none fixed top-0 left-0 z-[95] hidden -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#09090B] px-4 py-2 text-white opacity-0 shadow-2xl transition-opacity duration-200 will-change-transform data-[open=true]:opacity-100 lg:flex"
    >
      <span
        ref={textRef}
        className="font-mono text-[10px] font-medium tracking-[0.18em] whitespace-nowrap uppercase"
      />
    </div>
  )
}
