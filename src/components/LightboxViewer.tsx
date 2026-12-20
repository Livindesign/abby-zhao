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
 * 暗房级全屏审片灯箱（Darkroom Lightbox + 底部胶片缩略胶卷条）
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
      className="fixed inset-0 z-[120] flex flex-col justify-between bg-[#0B0A09]/97 text-[#F3EFE7] backdrop-blur-md"
    >
      {/* 顶栏：底片序号与关闭 */}
      <div className="flex items-center justify-between border-b border-[#F3EFE7]/12 px-5 py-4 sm:px-8">
        <div className="flex items-center gap-4 font-mono text-[11px] tracking-[0.2em] uppercase">
          <span className="text-[#B84A27]">
            PLATE {String(activeIndex! + 1).padStart(2, '0')} /{' '}
            {String(photos.length).padStart(2, '0')}
          </span>
          <span className="hidden text-[#9A9288] sm:inline">{current.exif}</span>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="inline-flex items-center gap-2 border border-[#F3EFE7]/20 px-3.5 py-1.5 font-mono text-[10px] tracking-[0.2em] uppercase transition-colors hover:border-[#B84A27] hover:bg-[#B84A27]"
        >
          <span>{lang === 'zh' ? '关闭 ESC' : 'CLOSE'}</span>
          <X size={14} />
        </button>
      </div>

      {/* 中央全高清画面区 */}
      <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 py-6 sm:px-16">
        <button
          type="button"
          onClick={() => onChangeIndex(prevIdx)}
          aria-label="Previous plate"
          className="absolute left-3 z-10 flex h-11 w-11 items-center justify-center border border-[#F3EFE7]/18 bg-[#100F0E]/80 text-[#F3EFE7] transition-colors hover:border-[#B84A27] hover:bg-[#B84A27] sm:left-6"
        >
          <ArrowLeft size={18} />
        </button>

        <img
          src={current.image}
          alt={current.title[lang]}
          className="max-h-[68vh] max-w-full object-contain shadow-[0_30px_90px_rgba(0,0,0,0.75)]"
        />

        <button
          type="button"
          onClick={() => onChangeIndex(nextIdx)}
          aria-label="Next plate"
          className="absolute right-3 z-10 flex h-11 w-11 items-center justify-center border border-[#F3EFE7]/18 bg-[#100F0E]/80 text-[#F3EFE7] transition-colors hover:border-[#B84A27] hover:bg-[#B84A27] sm:right-6"
        >
          <ArrowRight size={18} />
        </button>
      </div>

      {/* 底部展签 + 胶卷缩略底条 */}
      <div className="border-t border-[#F3EFE7]/12 bg-[#100F0E] px-5 py-4 sm:px-8">
        <div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div className="min-w-0">
            <p className="font-mono text-[10px] tracking-[0.18em] text-[#B84A27] uppercase">
              {current.client[lang]} · {current.year}
            </p>
            <h3 className="mt-1 font-editorial text-xl text-[#F3EFE7] sm:text-2xl">
              {current.title[lang]}
            </h3>
            <p className="mt-1 max-w-2xl text-[12px] text-[#A39B91]">
              {current.caption[lang]}
            </p>
          </div>

          {/* 胶片底片切换条 */}
          <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1">
            {photos.map((p, idx) => (
              <button
                key={p.id}
                type="button"
                onClick={() => onChangeIndex(idx)}
                className={`h-12 w-16 shrink-0 overflow-hidden border transition-all ${
                  idx === activeIndex
                    ? 'border-[#B84A27] opacity-100 ring-1 ring-[#B84A27]'
                    : 'border-[#F3EFE7]/15 opacity-45 hover:opacity-85'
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
