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
 * 现代通透纯白设计全案抽屉（内置 5 步交互架构蓝图）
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
      className="fixed inset-0 z-[110] flex justify-end bg-black/60 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative h-full w-full max-w-4xl overflow-y-auto bg-white text-[#09090B] shadow-2xl"
      >
        <div className="sticky top-0 z-20 flex items-center justify-between border-b border-[#09090B]/8 bg-white/90 px-6 py-4 backdrop-blur-xl sm:px-10">
          <span className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[#E11D48] uppercase">
            {item.category[lang]} · {item.year}
          </span>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#F5F6F8] px-4 py-1.5 font-mono text-[11px] font-semibold text-[#09090B] transition-colors hover:bg-[#09090B] hover:text-white"
          >
            <span>{lang === 'zh' ? '关闭 ESC' : 'CLOSE'}</span>
            <X size={14} />
          </button>
        </div>

        <div className="space-y-9 px-6 py-9 sm:px-10 sm:py-11">
          <div>
            <p className="text-xs font-semibold text-[#646770]">{item.role[lang]}</p>
            <h2 className="mt-2.5 font-display text-3xl font-bold leading-tight tracking-tight text-[#09090B] sm:text-4xl">
              {item.title[lang]}
            </h2>
            <p className="mt-3.5 text-[15px] leading-[1.85] text-[#52555E]">
              {item.summary[lang]}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {item.metrics.map((m) => (
              <div
                key={m.label.zh}
                className="rounded-2xl border border-[#09090B]/8 bg-[#F5F6F8] p-4"
              >
                <p className="font-display text-2xl font-bold text-[#09090B]">
                  {m.value}
                </p>
                <p className="mt-1 text-[11px] text-[#646770]">{m.label[lang]}</p>
              </div>
            ))}
          </div>

          <div className="overflow-hidden rounded-3xl bg-[#09090B]">
            <img
              src={item.coverImage}
              alt={item.title[lang]}
              className="aspect-[16/9] w-full object-cover"
            />
          </div>

          <ArchitectureBlueprint
            title={item.blueprintTitle}
            steps={item.blueprintSteps}
            lang={lang}
          />

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {[
              { code: '01', zh: '业务痛点与挑战', en: 'CHALLENGE', text: item.challenge[lang] },
              { code: '02', zh: '方法论与策略', en: 'APPROACH', text: item.approach[lang] },
              { code: '03', zh: '可验证成果', en: 'OUTCOME', text: item.outcome[lang] },
            ].map((block) => (
              <div
                key={block.code}
                className="rounded-2xl border border-[#09090B]/8 bg-[#FAFAFB] p-5"
              >
                <p className="font-mono text-[10px] font-semibold tracking-[0.16em] text-[#E11D48] uppercase">
                  {block.code} · {lang === 'zh' ? block.zh : block.en}
                </p>
                <p className="mt-2.5 text-[13.5px] leading-[1.8] text-[#3F434D]">
                  {block.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
