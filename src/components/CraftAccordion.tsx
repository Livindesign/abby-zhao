import { Sparkle } from '@phosphor-icons/react'
import type { CapabilityCard, Lang } from '../types/portfolio'

interface CraftAccordionProps {
  capabilities: CapabilityCard[]
  lang: Lang
}

/**
 * 现代不对称 Bento Grid 能力矩阵（12 栏 7+5 / 5+7 黑白混搭立体卡片）
 */
export function CraftAccordion({ capabilities, lang }: CraftAccordionProps) {
  const layoutRules = [
    { span: 'lg:col-span-7', dark: true },
    { span: 'lg:col-span-5', dark: false },
    { span: 'lg:col-span-5', dark: false },
    { span: 'lg:col-span-7', dark: true },
  ]

  return (
    <section className="w-full bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-[#F5F6F8] px-3.5 py-1.5 font-mono text-[10px] font-medium tracking-[0.18em] text-[#09090B] uppercase">
              <Sparkle size={13} className="text-[#E11D48]" />
              <span>CAPABILITIES BENTO · 全链路能力矩阵</span>
            </div>
            <h2 className="mt-4 font-display text-4xl font-bold tracking-[-0.03em] text-[#09090B] sm:text-5xl">
              {lang === 'zh' ? '设计管理 × 商业影像四维能力' : 'Four-Pillar Capability Matrix'}
            </h2>
          </div>
          <p className="max-w-md text-[14px] leading-relaxed text-[#646770]">
            {lang === 'zh'
              ? '打通产研设计治理、0→1 品牌与 AI 产品、万级珠宝商拍控光及活动快修短视频，一人闭环高商业转化视觉链路。'
              : 'Uniting enterprise DesignOps, 0-to-1 AI brand systems, studio jewelry lighting, and live fast-turnaround photography.'}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {capabilities.map((cap, idx) => {
            const rule = layoutRules[idx % layoutRules.length]
            return (
              <div
                key={cap.id}
                className={`group flex flex-col justify-between rounded-[28px] p-7 transition-all duration-300 hover:-translate-y-1 sm:p-9 ${rule.span} ${
                  rule.dark
                    ? 'kinetic-card-shadow bg-[#09090B] text-white'
                    : 'border border-[#09090B]/8 bg-[#F5F6F8] text-[#09090B] hover:border-[#09090B]/18'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <span
                      className={`inline-flex h-9 w-9 items-center justify-center rounded-full font-mono text-xs font-bold ${
                        rule.dark
                          ? 'bg-white/10 text-[#FB7185]'
                          : 'bg-white text-[#E11D48] shadow-xs'
                      }`}
                    >
                      {cap.indexLabel}
                    </span>

                    {cap.statValue && (
                      <div className="text-right">
                        <p className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
                          {cap.statValue}
                        </p>
                        {cap.statLabel && (
                          <p
                            className={`mt-0.5 text-[11px] ${
                              rule.dark ? 'text-white/55' : 'text-[#646770]'
                            }`}
                          >
                            {cap.statLabel[lang]}
                          </p>
                        )}
                      </div>
                    )}
                  </div>

                  <h3 className="mt-6 font-display text-2xl font-bold tracking-tight">
                    {cap.title[lang]}
                  </h3>

                  <p
                    className={`mt-3 text-[14px] leading-[1.85] ${
                      rule.dark ? 'text-white/70' : 'text-[#52555E]'
                    }`}
                  >
                    {cap.description[lang]}
                  </p>
                </div>

                <div className="mt-7 flex flex-wrap gap-2">
                  {cap.tools.map((tool) => (
                    <span
                      key={tool}
                      className={`rounded-full px-3 py-1 font-mono text-[10.5px] ${
                        rule.dark
                          ? 'border border-white/12 bg-white/8 text-white/85'
                          : 'border border-[#09090B]/8 bg-white text-[#4B4E57]'
                      }`}
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
