import { useEffect, useRef } from 'react'

/**
 * 极克制光学取景器准星光标（仅桌面端精细指针生效，纯 transform 零重排）
 */
export function PrecisionCursor() {
  const ringRef = useRef<HTMLDivElement>(null)
  const labelRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return

    const ring = ringRef.current
    const label = labelRef.current
    if (!ring || !label) return

    let mouseX = -100
    let mouseY = -100
    let posX = -100
    let posY = -100
    let rafId = 0

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX
      mouseY = e.clientY
      const target = e.target as HTMLElement | null
      const interactive = target?.closest<HTMLElement>('[data-cursor]')
      if (interactive) {
        const text = interactive.getAttribute('data-cursor') || ''
        label.textContent = text
        ring.dataset.active = 'true'
      } else {
        label.textContent = ''
        ring.dataset.active = 'false'
      }
    }

    const onLeave = () => {
      mouseX = -100
      mouseY = -100
    }

    const loop = () => {
      posX += (mouseX - posX) * 0.22
      posY += (mouseY - posY) * 0.22
      ring.style.transform = `translate3d(${posX}px, ${posY}px, 0)`
      rafId = window.requestAnimationFrame(loop)
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    document.addEventListener('mouseleave', onLeave)
    rafId = window.requestAnimationFrame(loop)

    return () => {
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseleave', onLeave)
      window.cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <div
      ref={ringRef}
      aria-hidden
      data-active="false"
      className="pointer-events-none fixed top-0 left-0 z-[90] hidden -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#B84A27]/60 bg-[#171513]/85 text-[#F3EFE7] opacity-0 transition-[width,height,opacity] duration-200 will-change-transform data-[active=true]:h-16 data-[active=true]:w-16 data-[active=true]:opacity-100 lg:flex"
    >
      <span
        ref={labelRef}
        className="font-mono text-[9px] tracking-[0.18em] uppercase"
      />
    </div>
  )
}
