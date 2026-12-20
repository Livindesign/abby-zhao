import { useState } from 'react'
import type { BlueprintStep, Lang } from '../types/portfolio'

interface ArchitectureBlueprintProps {
  title?: { zh: string; en: string }
  steps?: BlueprintStep[]
  lang: Lang
}

/**
 * 现代极简 5 步交互架构蓝图（黑白光学高亮 + 徕卡红点）
 */
export function ArchitectureBlueprint({
  title,
  steps,
  lang,
}: ArchitectureBlueprintProps) {
  const initialIdx = Math.max(
    0,
    (steps || []).findIndex((s) => s.highlight)
  )
  const [activeIdx, setActiveIdx] = useState(initialIdx)

  if (!steps || steps.length === 0) return null
  const activeStep = steps[activeIdx] || steps[0]

  return (
    <div className="rounded-3xl border border-[#09090B]/10 bg-[#F5F6F8] p-5 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-mono text-[10.5px] font-semibold tracking-[0.16em] text-[#E11D48] uppercase">
          {title ? title[lang] : lang === 'zh' ? '系统架构蓝图' : 'OPERATIONAL BLUEPRINT'}
        </p>
        <span className="font-mono text-[10px] text-[#646770]">
          {lang === 'zh' ? '点击节点切换详情' : 'CLICK STAGE'}
        </span>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-5">
        {steps.map((step, idx) => {
          const isActive = idx === activeIdx
          return (
            <button
              key={step.step}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className={`rounded-2xl border p-3.5 text-left transition-all ${
                isActive
                  ? 'border-[#09090B] bg-[#09090B] text-white shadow-lg shadow-black/15'
                  : 'border-[#09090B]/8 bg-white text-[#09090B] hover:border-[#09090B]/30'
              }`}
            >
              <div className="flex items-center justify-between">
                <span
                  className={`font-mono text-[10px] font-bold ${
                    isActive ? 'text-[#FB7185]' : 'text-[#E11D48]'
                  }`}
                >
                  {step.step}
                </span>
                {step.highlight && (
                  <span className="h-1.5 w-1.5 rounded-full bg-[#E11D48]" />
                )}
              </div>
              <p className="mt-2 font-display text-sm font-bold leading-snug">
                {step.title[lang]}
              </p>
              <p
                className={`mt-1 text-[11px] leading-snug ${
                  isActive ? 'text-white/65' : 'text-[#646770]'
                }`}
              >
                {step.brief[lang]}
              </p>
            </button>
          )
        })}
      </div>

      <div className="mt-4 rounded-2xl border border-[#09090B]/8 bg-white p-4">
        <p className="font-mono text-[10px] font-semibold tracking-[0.14em] text-[#E11D48] uppercase">
          STEP {activeStep.step} · {activeStep.title[lang]}
        </p>
        <p className="mt-1.5 text-[13.5px] leading-[1.8] text-[#272930]">
          {activeStep.detail[lang]}
        </p>
      </div>
    </div>
  )
}
