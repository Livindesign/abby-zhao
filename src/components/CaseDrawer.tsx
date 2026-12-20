import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { X } from '@phosphor-icons/react'
import type { DesignCaseItem, Lang } from '../types/portfolio'
import { ArchitectureBlueprint } from './ArchitectureBlueprint'

interface CaseDrawerProps {
  item: DesignCaseItem | null
  lang: Lang
  onClose: () => void
}

export function CaseDrawer({ item, lang, onClose }: CaseDrawerProps) {
  const [activeImgIdx, setActiveImgIdx] = useState(0)

  useEffect(() => {
    setActiveImgIdx(0)
  }, [item?.id])

  useEffect(() => {
    if (!item) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [item, onClose])

  const gallery = item
    ? Array.from(new Set([item.coverImage, ...(item.galleryImages || [])].filter(Boolean)))
    : []

  return (
    <AnimatePresence>
      {item && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-end"
          role="dialog"
          aria-modal="true"
          aria-label={lang === 'zh' ? item.title.zh : item.title.en}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#0C0D10]/45 backdrop-blur-sm"
          />

          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 34 }}
            className="relative z-10 flex h-full w-full max-w-4xl flex-col bg-[#F9FAFB] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#0C0D10]/10 bg-white px-6 py-4 sm:px-8">
              <div className="flex items-center gap-3 font-mono text-xs text-[#5C626E]">
                <span className="text-[#0A6B5C]">
                  {lang === 'zh' ? item.category.zh : item.category.en}
                </span>
                <span>·</span>
                <span>{item.year}</span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="关闭案例详情"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#0C0D10]/12 bg-white text-[#0C0D10] hover:bg-[#0C0D10] hover:text-white"
              >
                <X size={16} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-8 sm:px-10 sm:py-10">
              <h2 className="font-display text-2xl font-semibold leading-tight tracking-tight text-[#0C0D10] sm:text-4xl">
                {lang === 'zh' ? item.title.zh : item.title.en}
              </h2>
              <p className="mt-3 text-[15.5px] leading-relaxed text-[#5C626E]">
                {lang === 'zh' ? item.subtitle.zh : item.subtitle.en}
              </p>
              <div className="mt-4 font-mono text-xs text-[#5C626E]">
                {lang === 'zh' ? item.role.zh : item.role.en}
              </div>

              {gallery.length > 0 && (
                <div className="mt-7">
                  <div className="overflow-hidden rounded-2xl border border-[#0C0D10]/10 bg-white">
                    <img
                      src={gallery[activeImgIdx] || gallery[0]}
                      alt=""
                      className="aspect-[16/10] w-full object-cover"
                    />
                  </div>
                  {gallery.length > 1 && (
                    <div className="mt-3 flex gap-2.5 overflow-x-auto pb-1">
                      {gallery.map((imgUrl, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setActiveImgIdx(idx)}
                          className={`h-16 w-26 shrink-0 overflow-hidden rounded-lg border transition-all ${
                            activeImgIdx === idx
                              ? 'border-[#0A6B5C] ring-2 ring-[#0A6B5C]/25'
                              : 'border-[#0C0D10]/12 opacity-70 hover:opacity-100'
                          }`}
                        >
                          <img src={imgUrl} alt="" className="h-full w-full object-cover" />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}

              <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {item.metrics.map((m, idx) => (
                  <div key={idx} className="rounded-xl border border-[#0C0D10]/8 bg-white p-4">
                    <div className="font-display text-xl font-semibold text-[#0C0D10] tabular-nums">
                      {m.value}
                    </div>
                    <div className="mt-1 text-xs text-[#5C626E]">
                      {lang === 'zh' ? m.label.zh : m.label.en}
                    </div>
                  </div>
                ))}
              </div>

              {item.blueprintSteps && item.blueprintSteps.length > 0 && (
                <ArchitectureBlueprint
                  title={item.blueprintTitle}
                  steps={item.blueprintSteps}
                  lang={lang}
                />
              )}

              <div className="mt-8 space-y-5">
                <div className="rounded-2xl border border-[#0C0D10]/8 bg-white p-6">
                  <h3 className="font-mono text-xs font-medium text-[#0A6B5C]">
                    {lang === 'zh' ? '01 / 背景与业务痛点' : '01 / Context & Friction'}
                  </h3>
                  <p className="mt-3 text-[15px] leading-[1.8] text-[#27303F]">
                    {lang === 'zh' ? item.challenge.zh : item.challenge.en}
                  </p>
                </div>

                <div className="rounded-2xl border border-[#0C0D10]/8 bg-white p-6">
                  <h3 className="font-mono text-xs font-medium text-[#0A6B5C]">
                    {lang === 'zh' ? '02 / 体系方案与执行闭环' : '02 / System & Execution'}
                  </h3>
                  <p className="mt-3 text-[15px] leading-[1.8] text-[#27303F]">
                    {lang === 'zh' ? item.approach.zh : item.approach.en}
                  </p>
                </div>

                <div className="rounded-2xl border border-[#0A6B5C]/20 bg-[#0A6B5C]/[0.035] p-6">
                  <h3 className="font-mono text-xs font-medium text-[#0A6B5C]">
                    {lang === 'zh' ? '03 / 管理与商业成效' : '03 / Verified Impact'}
                  </h3>
                  <p className="mt-3 text-[15px] leading-[1.8] text-[#0C0D10]">
                    {lang === 'zh' ? item.outcome.zh : item.outcome.en}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
