import { useState } from 'react'
import type { CapabilityCard, Lang } from '../types/portfolio'

interface CraftAccordionProps {
  capabilities: CapabilityCard[]
  lang: Lang
}

export function CraftAccordion({ capabilities, lang }: CraftAccordionProps) {
  const [activeIdx, setActiveIdx] = useState(0)

  return (
    <section id="craft" className="relative bg-white py-24 sm:py-32 lg:py-40">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="mb-12 max-w-2xl">
          <h2
            className="font-display font-semibold tracking-[-0.04em] text-[#0C0D10]"
            style={{ fontSize: 'clamp(2.2rem, 4.2vw, 3.8rem)', lineHeight: 1.04 }}
          >
            {lang === 'zh' ? '设计管理 × 商业影像能力矩阵' : 'Leadership & Optical Craft'}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#5C626E]">
            {lang === 'zh'
              ? '将大厂设计体系治理能力与商业摄影实战深度融合，打通“视觉定位—产品规范—商业拍摄—内容转化”全链路。'
              : 'Uniting enterprise DesignOps leadership with commercial studio photography across brand, UI, and retail conversion.'}
          </p>
        </div>

        <div className="flex flex-col gap-4 lg:h-[470px] lg:flex-row">
          {capabilities.map((cap, idx) => {
            const active = idx === activeIdx
            return (
              <div
                key={cap.id}
                onMouseEnter={() => setActiveIdx(idx)}
                onClick={() => setActiveIdx(idx)}
                className={`relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-[24px] border p-7 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:p-8 ${
                  active
                    ? 'border-[#0C0D10]/16 bg-[#F9FAFB] shadow-[0_24px_64px_-24px_rgba(12,13,16,0.13)] lg:flex-[2.6]'
                    : 'border-[#0C0D10]/8 bg-white hover:bg-[#F9FAFB]/70 lg:flex-[1]'
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <span
                    className={`font-mono text-xs font-medium ${
                      active ? 'text-[#0A6B5C]' : 'text-[#5C626E]'
                    }`}
                  >
                    {cap.indexLabel}
                  </span>
                  {cap.statValue && (
                    <div
                      className={`text-right transition-opacity duration-300 ${
                        active ? 'opacity-100' : 'opacity-45 lg:opacity-0'
                      }`}
                    >
                      <div className="font-display text-2xl font-semibold text-[#0A6B5C] tabular-nums">
                        {cap.statValue}
                      </div>
                      {cap.statLabel && (
                        <div className="font-mono text-[10.5px] text-[#5C626E]">
                          {lang === 'zh' ? cap.statLabel.zh : cap.statLabel.en}
                        </div>
                      )}
                    </div>
                  )}
                </div>

                <div className="mt-8 lg:mt-auto">
                  <h3 className="font-display text-xl font-semibold tracking-tight text-[#0C0D10] sm:text-2xl">
                    {lang === 'zh' ? cap.title.zh : cap.title.en}
                  </h3>

                  <div
                    className={`overflow-hidden transition-all duration-500 ${
                      active
                        ? 'mt-4 max-h-96 opacity-100'
                        : 'mt-3 max-h-40 opacity-80 lg:mt-0 lg:max-h-0 lg:opacity-0'
                    }`}
                  >
                    <p className="max-w-[46ch] text-[14.5px] leading-[1.76] text-[#5C626E]">
                      {lang === 'zh' ? cap.description.zh : cap.description.en}
                    </p>
                    <div className="mt-6 flex flex-wrap gap-2">
                      {cap.tools.map((t) => (
                        <span
                          key={t}
                          className="rounded-lg bg-white px-2.5 py-1 font-mono text-[11px] text-[#0C0D10] ring-1 ring-[#0C0D10]/8"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div
                  className={`mt-6 h-[2px] w-full origin-left bg-[#0A6B5C] transition-transform duration-500 ${
                    active ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
