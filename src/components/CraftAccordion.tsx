import type { CapabilityCard, Lang } from '../types/portfolio'

interface CraftAccordionProps {
  capabilities: CapabilityCard[]
  lang: Lang
}

/**
 * 2×2 瑞士建筑网格能力矩阵（Capabilities Ledger）：
 * - 彻底摒弃横向展开手风琴，改为出版物四象限细线矩阵
 * - 超大号斜体衬线序号 + 悬浮赤陶色指示顶线 + 量化成果 + 工具栈
 */
export function CraftAccordion({ capabilities, lang }: CraftAccordionProps) {
  return (
    <section className="w-full border-b border-[#171513]/14 bg-[#F3EFE7] py-20 sm:py-28">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[10px] tracking-[0.26em] text-[#B84A27] uppercase">
              {lang === 'zh'
                ? 'ROOM 04 · DISCIPLINES & CRAFT MATRIX'
                : 'ROOM 04 · DISCIPLINES & CRAFT MATRIX'}
            </p>
            <h2 className="mt-3 font-editorial text-4xl font-normal tracking-tight text-[#171513] sm:text-5xl">
              {lang === 'zh' ? '四大核心专业能力图谱' : 'Four-Pillar Craft Matrix'}
            </h2>
          </div>
          <p className="max-w-md text-[13.5px] leading-relaxed text-[#5C544B]">
            {lang === 'zh'
              ? '打通设计组织管理、DesignOps 提效、高反光商业摄影与 AIGC 视觉内容生产，一人即可兜底从战略定调到商业成片全链路。'
              : 'Bridging design management, DesignOps systems, high-reflection studio photography, and AIGC visual pipelines under one senior creative lead.'}
          </p>
        </div>

        {/* 2x2 瑞士 1px 细线四象限矩阵 */}
        <div className="grid grid-cols-1 border-t border-l border-[#171513]/15 md:grid-cols-2">
          {capabilities.map((cap) => (
            <div
              key={cap.id}
              className="group relative flex flex-col justify-between border-r border-b border-[#171513]/15 bg-[#F3EFE7] p-7 transition-colors duration-300 hover:bg-[#EAE3D5]/75 sm:p-10"
            >
              {/* 悬停顶部赤陶细线 */}
              <div className="pointer-events-none absolute top-0 right-0 left-0 h-[2px] origin-left scale-x-0 bg-[#B84A27] transition-transform duration-500 ease-out group-hover:scale-x-100" />

              <div>
                <div className="flex items-start justify-between gap-4">
                  <span className="font-editorial text-5xl leading-none italic text-[#B84A27]/85">
                    {cap.indexLabel}
                  </span>
                  {cap.statValue && (
                    <div className="text-right">
                      <p className="font-editorial text-2xl font-semibold text-[#171513]">
                        {cap.statValue}
                      </p>
                      {cap.statLabel && (
                        <p className="font-mono text-[10px] text-[#665E55]">
                          {cap.statLabel[lang]}
                        </p>
                      )}
                    </div>
                  )}
                </div>

                <h3 className="mt-6 font-editorial text-2xl font-medium tracking-tight text-[#171513] sm:text-3xl">
                  {cap.title[lang]}
                </h3>

                <p className="mt-3.5 text-[14px] leading-[1.85] text-[#4A433C]">
                  {cap.description[lang]}
                </p>
              </div>

              <div className="mt-7 flex flex-wrap gap-1.5 border-t border-[#171513]/10 pt-5">
                {cap.tools.map((tool) => (
                  <span
                    key={tool}
                    className="border border-[#171513]/14 px-2.5 py-1 font-mono text-[10px] tracking-[0.06em] text-[#5C544B]"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
