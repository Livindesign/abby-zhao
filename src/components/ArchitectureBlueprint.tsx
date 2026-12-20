import { useState } from 'react'
import type { BlueprintStep, Lang } from '../types/portfolio'

interface ArchitectureBlueprintProps {
  title?: { zh: string; en: string }
  steps?: BlueprintStep[]
  lang: Lang
}

/**
 * 出版物风格 5 步交互方法论蓝图（暖宣纸 × 炭墨 × 赤陶红高亮）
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
    <div className="border border-[#171513]/15 bg-[#EAE3D5]/55 p-5 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#171513]/12 pb-3">
        <p className="font-mono text-[10px] tracking-[0.22em] text-[#B84A27] uppercase">
          {title ? title[lang] : lang === 'zh' ? '系统架构蓝图' : 'OPERATIONAL BLUEPRINT'}
        </p>
        <span className="font-mono text-[10px] tracking-[0.14em] text-[#665E55]">
          {lang === 'zh' ? '点击任一节点查阅详情' : 'SELECT ANY STAGE'}
        </span>
      </div>

      {/* 5 步横向细线节点 */}
      <div className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-5">
        {steps.map((step, idx) => {
          const isActive = idx === activeIdx
          return (
            <button
              key={step.step}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className={`border p-3.5 text-left transition-colors ${
                isActive
                  ? 'border-[#171513] bg-[#171513] text-[#F3EFE7]'
                  : 'border-[#171513]/14 bg-[#F3EFE7] text-[#171513] hover:border-[#B84A27]'
              }`}
            >
              <div className="flex items-center justify-between">
                <span
                  className={`font-mono text-[10px] tracking-[0.18em] ${
                    isActive ? 'text-[#E6B89C]' : 'text-[#B84A27]'
                  }`}
                >
                  {step.step}
                </span>
                {step.highlight && (
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      isActive ? 'bg-[#B84A27]' : 'bg-[#B84A27]/70'
                    }`}
                  />
                )}
              </div>
              <p className="mt-2 font-editorial text-lg font-medium leading-snug">
                {step.title[lang]}
              </p>
              <p
                className={`mt-1 text-[11px] leading-snug ${
                  isActive ? 'text-[#CFC7BD]' : 'text-[#665E55]'
                }`}
              >
                {step.brief[lang]}
              </p>
            </button>
          )
        })}
      </div>

      {/* 当前节点详细说明 */}
      <div className="mt-4 border-l-2 border-[#B84A27] bg-[#F3EFE7] px-4 py-3.5">
        <p className="font-mono text-[10px] tracking-[0.18em] text-[#B84A27] uppercase">
          STAGE {activeStep.step} · {activeStep.title[lang]}
        </p>
        <p className="mt-1.5 text-[13px] leading-[1.8] text-[#3F3933]">
          {activeStep.detail[lang]}
        </p>
      </div>
    </div>
  )
}
