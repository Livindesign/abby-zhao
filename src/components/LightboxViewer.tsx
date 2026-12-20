import { useEffect } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { CaretLeft, CaretRight, X } from '@phosphor-icons/react'
import type { Lang, PhotoWorkItem } from '../types/portfolio'

interface LightboxViewerProps {
  photos: PhotoWorkItem[]
  activeIndex: number | null
  lang: Lang
  onChangeIndex: (next: number) => void
  onClose: () => void
}

/**
 * 纯白美术馆全屏灯箱赏片器：
 * 无干扰留白框、键盘 ← / → 切换、Esc 退出、展示 EXIF 光学参数与拍摄说明。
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
    if (!isOpen || activeIndex === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onChangeIndex((activeIndex + 1) % photos.length)
      if (e.key === 'ArrowLeft')
        onChangeIndex((activeIndex - 1 + photos.length) % photos.length)
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [isOpen, activeIndex, photos.length, onChangeIndex, onClose])

  return (
    <AnimatePresence>
      {current && activeIndex !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[92] flex flex-col justify-between bg-[#FFFFFF]/97 p-5 backdrop-blur-xl sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label="Photography Lightbox"
        >
          {/* 顶栏 */}
          <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between">
            <div className="font-mono text-xs text-[#5C626E] tabular-nums">
              <span className="font-semibold text-[#0A6B5C]">
                {String(activeIndex + 1).padStart(2, '0')}
              </span>{' '}
              / {String(photos.length).padStart(2, '0')} · {current.year}
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="关闭灯箱"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#0C0D10]/14 bg-white text-[#0C0D10] hover:bg-[#0C0D10] hover:text-white"
            >
              <X size={17} />
            </button>
          </div>

          {/* 中央大画幅与左右切图 */}
          <div className="relative mx-auto my-4 flex min-h-0 w-full max-w-[1360px] flex-1 items-center justify-center">
            {photos.length > 1 && (
              <button
                type="button"
                onClick={() => onChangeIndex((activeIndex - 1 + photos.length) % photos.length)}
                aria-label="上一张"
                className="absolute left-0 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-[#0C0D10]/14 bg-white/95 text-[#0C0D10] shadow-sm hover:border-[#0A6B5C] hover:text-[#0A6B5C]"
              >
                <CaretLeft size={18} />
              </button>
            )}

            <img
              key={current.id}
              src={current.image}
              alt={lang === 'zh' ? current.title.zh : current.title.en}
              className="max-h-[70vh] max-w-[82vw] rounded-2xl border border-[#0C0D10]/8 object-contain shadow-[0_28px_80px_-30px_rgba(12,13,16,0.22)]"
            />

            {photos.length > 1 && (
              <button
                type="button"
                onClick={() => onChangeIndex((activeIndex + 1) % photos.length)}
                aria-label="下一张"
                className="absolute right-0 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-[#0C0D10]/14 bg-white/95 text-[#0C0D10] shadow-sm hover:border-[#0A6B5C] hover:text-[#0A6B5C]"
              >
                <CaretRight size={18} />
              </button>
            )}
          </div>

          {/* 底部展签与光学参数 */}
          <div className="mx-auto flex w-full max-w-[1160px] flex-col justify-between gap-3 border-t border-[#0C0D10]/10 pt-4 sm:flex-row sm:items-end">
            <div>
              <h3 className="font-display text-lg font-semibold text-[#0C0D10]">
                {lang === 'zh' ? current.title.zh : current.title.en}
              </h3>
              <p className="mt-1 max-w-[66ch] text-xs leading-relaxed text-[#5C626E]">
                {lang === 'zh' ? current.caption.zh : current.caption.en}
              </p>
            </div>
            <div className="shrink-0 text-left sm:text-right">
              <div className="font-mono text-xs font-medium text-[#0A6B5C]">{current.exif}</div>
              <div className="mt-0.5 text-xs text-[#5C626E]">
                {lang === 'zh' ? current.client.zh : current.client.en}
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
