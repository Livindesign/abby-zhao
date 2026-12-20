import { useEffect } from 'react'
import { ArrowLeft, ArrowRight, X } from '@phosphor-icons/react'
import type { Lang, PhotoWorkItem } from '../types/portfolio'

interface LightboxViewerProps {
  photos: PhotoWorkItem[]
  activeIndex: number | null
  lang: Lang
  onChangeIndex: (next: number) => void
  onClose: () => void
}

/**
 * 极简沉浸式全屏高清看片灯箱 + 底部圆角胶片缩略切换条
 */
export function LightboxViewer({
  photos,
  activeIndex,
  lang,
  onChangeIndex,
  onClose,
}: LightboxViewerProps) {
  const isOpen = activeIndex !== null && photos[activeIndex] !== undefined
  const current = isOpen ? photos[activeIndex!] : null

  useEffect(() => {
    if (!isOpen) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onChangeIndex((activeIndex! + 1) % photos.length)
      if (e.key === 'ArrowLeft')
        onChangeIndex((activeIndex! - 1 + photos.length) % photos.length)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [isOpen, activeIndex, photos.length, onChangeIndex, onClose])

  if (!isOpen || !current) return null

  const prevIdx = (activeIndex! - 1 + photos.length) % photos.length
  const nextIdx = (activeIndex! + 1) % photos.length

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-[120] flex flex-col justify-between bg-[#09090B]/96 text-white backdrop-blur-xl"
    >
      {/* 顶栏 */}
      <div className="flex items-center justify-between px-5 py-4 sm:px-8">
        <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.16em]">
          <span className="rounded-full bg-[#E11D48] px-3 py-1 font-semibold text-white">
            {String(activeIndex! + 1).padStart(2, '0')} / {String(photos.length).padStart(2, '0')}
          </span>
          <span className="hidden text-white/65 sm:inline">{current.exif}</span>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 font-mono text-[11px] tracking-[0.14em] uppercase transition-colors hover:bg-white hover:text-[#09090B]"
        >
          <span>{lang === 'zh' ? '关闭 ESC' : 'CLOSE'}</span>
          <X size={14} />
        </button>
      </div>

      {/* 主图 */}
      <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 py-4 sm:px-16">
        <button
          type="button"
          onClick={() => onChangeIndex(prevIdx)}
          aria-label="Previous"
          className="absolute left-3 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-md transition-colors hover:bg-white hover:text-[#09090B] sm:left-6"
        >
          <ArrowLeft size={18} />
        </button>

        <img
          src={current.image}
          alt={current.title[lang]}
          className="max-h-[68vh] max-w-full rounded-2xl object-contain shadow-2xl"
        />

        <button
          type="button"
          onClick={() => onChangeIndex(nextIdx)}
          aria-label="Next"
          className="absolute right-3 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-md transition-colors hover:bg-white hover:text-[#09090B] sm:right-6"
        >
          <ArrowRight size={18} />
        </button>
      </div>

      {/* 底栏图注与缩略条 */}
      <div className="border-t border-white/10 bg-black/50 px-5 py-4 backdrop-blur-md sm:px-8">
        <div className="mx-auto flex max-w-[1400px] flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div className="min-w-0">
            <p className="font-mono text-[10px] tracking-[0.14em] text-[#FB7185] uppercase">
              {current.client[lang]} · {current.year}
            </p>
            <h3 className="mt-1 font-display text-lg font-bold text-white sm:text-xl">
              {current.title[lang]}
            </h3>
            <p className="mt-0.5 max-w-2xl text-xs text-white/65">
              {current.caption[lang]}
            </p>
          </div>

          <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1">
            {photos.map((p, idx) => (
              <button
                key={p.id}
                type="button"
                onClick={() => onChangeIndex(idx)}
                className={`h-12 w-16 shrink-0 overflow-hidden rounded-lg border-2 transition-all ${
                  idx === activeIndex
                    ? 'border-[#E11D48] opacity-100'
                    : 'border-transparent opacity-45 hover:opacity-85'
                }`}
              >
                <img
                  src={p.image}
                  alt={p.title[lang]}
                  className="h-full w-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
