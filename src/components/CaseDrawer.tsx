import { useEffect } from 'react'
import { X } from '@phosphor-icons/react'
import type { DesignCaseItem, Lang } from '../types/portfolio'
import { ArchitectureBlueprint } from './ArchitectureBlueprint'

interface CaseDrawerProps {
  item: DesignCaseItem | null
  lang: Lang
  onClose: () => void
}

/**
 * 编辑部全案卷宗阅读抽屉（暖象牙纸 × 1px 瑞士分栏）
 */
export function CaseDrawer({ item, lang, onClose }: CaseDrawerProps) {
  useEffect(() => {
    if (!item) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [item, onClose])

  if (!item) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-[110] flex justify-end bg-[#100F0E]/65 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative h-full w-full max-w-4xl overflow-y-auto border-l border-[#171513]/20 bg-[#F3EFE7] text-[#171513] shadow-2xl"
      >
        {/* 粘性顶部卷宗条 */}
        <div className="sticky top-0 z-20 flex items-center justify-between border-b border-[#171513]/14 bg-[#F3EFE7]/95 px-6 py-4 backdrop-blur-md sm:px-10">
          <div className="font-mono text-[10px] tracking-[0.2em] text-[#B84A27] uppercase">
            {item.category[lang]} · {item.year}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-2 border border-[#171513]/20 px-3.5 py-1.5 font-mono text-[10px] tracking-[0.18em] text-[#171513] uppercase transition-colors hover:border-[#171513] hover:bg-[#171513] hover:text-[#F3EFE7]"
          >
            <span>{lang === 'zh' ? '关闭 ESC' : 'CLOSE'}</span>
            <X size={14} />
          </button>
        </div>

        <div className="space-y-10 px-6 py-10 sm:px-10 sm:py-12">
          {/* 标题与角色 */}
          <div>
            <p className="font-mono text-[11px] tracking-[0.14em] text-[#665E55]">
              {item.role[lang]}
            </p>
            <h2 className="mt-3 font-editorial text-3xl font-medium leading-[1.15] text-[#171513] sm:text-5xl">
              {item.title[lang]}
            </h2>
            <p className="mt-4 text-[15px] leading-[1.85] text-[#4A433C]">
              {item.summary[lang]}
            </p>
          </div>

          {/* 4 项量化指标 */}
          <div className="grid grid-cols-2 border-y border-[#171513]/15 sm:grid-cols-4">
            {item.metrics.map((m, idx) => (
              <div
                key={m.label.zh}
                className={`py-4 ${
                  idx > 0 ? 'sm:border-l sm:border-[#171513]/12 sm:pl-4' : ''
                } ${idx % 2 === 1 ? 'border-l border-[#171513]/12 pl-4' : 'pr-3'} ${
                  idx >= 2 ? 'border-t border-[#171513]/12 sm:border-t-0' : ''
                }`}
              >
                <p className="font-editorial text-2xl font-semibold text-[#171513]">
                  {m.value}
                </p>
                <p className="mt-1 font-mono text-[10px] text-[#665E55]">
                  {m.label[lang]}
                </p>
              </div>
            ))}
          </div>

          {/* 封面视觉 */}
          <div className="overflow-hidden bg-[#100F0E]">
            <img
              src={item.coverImage}
              alt={item.title[lang]}
              className="aspect-[16/9] w-full object-cover"
            />
          </div>

          {/* 5 步交互架构蓝图 */}
          <ArchitectureBlueprint
            title={item.blueprintTitle}
            steps={item.blueprintSteps}
            lang={lang}
          />

          {/* 挑战 / 策略 / 成果三栏 */}
          <div className="grid grid-cols-1 gap-6 border-t border-[#171513]/14 pt-8 md:grid-cols-3">
            <div>
              <p className="font-mono text-[10px] tracking-[0.22em] text-[#B84A27] uppercase">
                01 · {lang === 'zh' ? '业务痛点与挑战' : 'THE CHALLENGE'}
              </p>
              <p className="mt-3 text-[13.5px] leading-[1.85] text-[#4A433C]">
                {item.challenge[lang]}
              </p>
            </div>
            <div className="border-t border-[#171513]/12 pt-5 md:border-t-0 md:border-l md:pt-0 md:pl-6">
              <p className="font-mono text-[10px] tracking-[0.22em] text-[#B84A27] uppercase">
                02 · {lang === 'zh' ? '方法论与落地策略' : 'THE APPROACH'}
              </p>
              <p className="mt-3 text-[13.5px] leading-[1.85] text-[#4A433C]">
                {item.approach[lang]}
              </p>
            </div>
            <div className="border-t border-[#171513]/12 pt-5 md:border-t-0 md:border-l md:pt-0 md:pl-6">
              <p className="font-mono text-[10px] tracking-[0.22em] text-[#B84A27] uppercase">
                03 · {lang === 'zh' ? '可验证业务结果' : 'THE OUTCOME'}
              </p>
              <p className="mt-3 text-[13.5px] leading-[1.85] text-[#4A433C]">
                {item.outcome[lang]}
              </p>
            </div>
          </div>

          {/* 附属配图画廊 */}
          {item.galleryImages && item.galleryImages.length > 1 && (
            <div className="grid grid-cols-1 gap-4 border-t border-[#171513]/14 pt-8 sm:grid-cols-2">
              {item.galleryImages.slice(1).map((imgUrl, idx) => (
                <div key={imgUrl + idx} className="overflow-hidden bg-[#100F0E]">
                  <img
                    src={imgUrl}
                    alt={`${item.title[lang]} ${idx + 2}`}
                    className="aspect-[16/10] w-full object-cover"
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
