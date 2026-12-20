import type { ExperienceItem, Lang } from '../types/portfolio'

interface TrajectoryListProps {
  experiences: ExperienceItem[]
  lang: Lang
}

/**
 * 十六年履历编年史（Chronicle Ledger）：
 * - 严格保持全宽纯排版列表，左侧零配图
 * - 瑞士 1px 细线表格秩序，清晰展示时间段、地点、组织角色与量化贡献
 */
export function TrajectoryList({ experiences, lang }: TrajectoryListProps) {
  return (
    <section
      id="chronicle"
      className="w-full border-b border-[#171513]/14 bg-[#EAE3D5]/55 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* 区块眉题 */}
        <div className="mb-12 flex flex-col justify-between gap-4 border-b border-[#171513]/18 pb-7 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[10px] tracking-[0.26em] text-[#B84A27] uppercase">
              {lang === 'zh' ? 'ROOM 03 · 16-YEAR CHRONICLE' : 'ROOM 03 · 16-YEAR CHRONICLE'}
            </p>
            <h2 className="mt-3 font-editorial text-4xl font-normal tracking-tight text-[#171513] sm:text-5xl">
              {lang === 'zh' ? '十六年职业履历编年' : 'Sixteen-Year Chronicle'}
            </h2>
          </div>
          <p className="max-w-md text-[13.5px] leading-relaxed text-[#5C544B]">
            {lang === 'zh'
              ? '从智联招聘、58 集团 8 年设计团队治理，到独立统筹 AI 产品矩阵与全国 30 家连锁水晶品牌商业影像全案。'
              : 'From Zhaopin and 8 years managing 10+ designers at 58 Group to leading AI wellness apps and 30-store commercial photography.'}
          </p>
        </div>

        {/* 纯全宽细线履历表（无左侧配图） */}
        <div className="divide-y divide-[#171513]/14 border-b border-[#171513]/14">
          {experiences.map((exp, idx) => (
            <article
              key={exp.id}
              className="group grid grid-cols-1 gap-6 py-9 transition-colors hover:bg-[#F3EFE7]/75 sm:px-4 md:grid-cols-12 md:gap-8 lg:py-11"
            >
              {/* 左栏：等宽时间段与坐标（不换行） */}
              <div className="md:col-span-3">
                <div className="flex items-baseline gap-3">
                  <span className="font-editorial text-3xl italic text-[#B84A27]">
                    {exp.yearMark}
                  </span>
                  <span className="font-mono text-[11px] tracking-[0.12em] whitespace-nowrap text-[#171513]">
                    {exp.period}
                  </span>
                </div>
                <p className="mt-2 font-mono text-[10px] tracking-[0.14em] text-[#665E55] uppercase">
                  {exp.location[lang]}
                </p>
                {exp.badge && (
                  <span className="mt-3 inline-block border border-[#B84A27]/35 bg-[#B84A27]/8 px-2.5 py-0.5 font-mono text-[10px] tracking-[0.1em] text-[#B84A27]">
                    {exp.badge[lang]}
                  </span>
                )}
              </div>

              {/* 右栏：组织、职衔与核心业绩要点 */}
              <div className="md:col-span-9">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-editorial text-2xl font-semibold tracking-tight text-[#171513] sm:text-3xl">
                    {exp.company[lang]}
                  </h3>
                  <span className="font-mono text-[10px] tracking-[0.16em] text-[#665E55]">
                    № 0{idx + 1}
                  </span>
                </div>

                <p className="mt-1.5 text-[15px] font-medium text-[#B84A27]">
                  {exp.role[lang]}
                </p>

                <p className="mt-3 text-[14px] leading-[1.85] text-[#4A433C]">
                  {exp.context[lang]}
                </p>

                <ul className="mt-5 space-y-2.5 border-t border-[#171513]/10 pt-4">
                  {exp.highlights.map((hl, hIdx) => (
                    <li
                      key={hIdx}
                      className="flex items-start gap-3 text-[13.5px] leading-[1.8] text-[#3B352F]"
                    >
                      <span className="mt-2.5 h-1 w-3 shrink-0 bg-[#B84A27]" />
                      <span>{hl[lang]}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
