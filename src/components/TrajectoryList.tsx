import type { ExperienceItem, Lang } from '../types/portfolio'

interface TrajectoryListProps {
  experiences: ExperienceItem[]
  lang: Lang
}

/**
 * 极净纯白十六年演进轨迹（纯全宽列表，左侧零配图，现代简洁高质感）
 */
export function TrajectoryList({ experiences, lang }: TrajectoryListProps) {
  return (
    <section id="chronicle" className="w-full bg-[#FAFAFB] py-20 sm:py-28">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[11px] font-medium tracking-[0.2em] text-[#E11D48] uppercase">
              16-YEAR TRAJECTORY · 职业演进轨迹
            </p>
            <h2 className="mt-3 font-display text-4xl font-bold tracking-[-0.03em] text-[#09090B] sm:text-5xl">
              {lang === 'zh' ? '十六年设计管理与影像实战' : '16-Year Career Trajectory'}
            </h2>
          </div>
          <p className="max-w-md text-[14px] leading-relaxed text-[#646770]">
            {lang === 'zh'
              ? '从智联招聘、58 集团 8 年设计经理带队治理，到独立统筹 AI 心理矩阵与全国 30 家连锁水晶门店商业摄影全案。'
              : 'From Zhaopin and 8 years managing 10+ designers at 58 Group to AI wellness apps and 30-store commercial photography.'}
          </p>
        </div>

        <div className="space-y-4">
          {experiences.map((exp) => (
            <article
              key={exp.id}
              className="group rounded-[26px] border border-[#09090B]/8 bg-white p-6 transition-all duration-300 hover:border-[#09090B]/20 hover:shadow-lg hover:shadow-black/4 sm:p-8 lg:p-10"
            >
              <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-8">
                {/* 左列：时间段、坐标与标签（无配图） */}
                <div className="md:col-span-3">
                  <p className="font-mono text-xs font-semibold tracking-[0.08em] whitespace-nowrap text-[#09090B]">
                    {exp.period}
                  </p>
                  <p className="mt-1.5 text-xs text-[#646770]">{exp.location[lang]}</p>
                  {exp.badge && (
                    <span className="mt-3.5 inline-block rounded-full bg-[#09090B] px-3 py-1 font-mono text-[10px] font-medium text-white">
                      {exp.badge[lang]}
                    </span>
                  )}
                </div>

                {/* 右列：组织、职衔与业绩要点 */}
                <div className="md:col-span-9">
                  <h3 className="font-display text-xl font-bold tracking-tight text-[#09090B] sm:text-2xl">
                    {exp.company[lang]}
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-[#E11D48]">
                    {exp.role[lang]}
                  </p>
                  <p className="mt-3 text-[14px] leading-[1.8] text-[#52555E]">
                    {exp.context[lang]}
                  </p>

                  <ul className="mt-5 space-y-2.5 border-t border-[#09090B]/8 pt-4">
                    {exp.highlights.map((hl, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-3 text-[13.5px] leading-[1.8] text-[#272930]"
                      >
                        <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#E11D48]" />
                        <span>{hl[lang]}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
