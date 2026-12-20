import { ArrowUpRight, Stack } from '@phosphor-icons/react'
import type { DesignCaseItem, Lang } from '../types/portfolio'

interface DesignCasesCinemaProps {
  cases: DesignCaseItem[]
  lang: Lang
  onSelectCase: (item: DesignCaseItem) => void
}

/**
 * 层叠吸附视差设计管理全案（Sticky Stacking Case Cards）：
 * - Motionsites.ai 标志性立体堆叠卡片动效：3 张超大圆角电影材质卡依次吸附堆叠，
 *   滚动时后一张从下方丝滑推上覆盖前一张，零 ScrollTrigger 劫持、120 FPS 原生顺滑
 * - 黑曜石 / 冰川纯白 / 光学深银 三种高级材质交替节奏
 */
export function DesignCasesCinema({
  cases,
  lang,
  onSelectCase,
}: DesignCasesCinemaProps) {
  const cardThemes = [
    {
      shell: 'bg-[#09090B] text-white border border-white/10',
      subText: 'text-white/70',
      mutedText: 'text-white/50',
      chip: 'bg-white/10 text-white/90 border border-white/12',
      metricBox: 'bg-white/6 border border-white/10',
      btn: 'bg-white text-[#09090B] hover:bg-[#E11D48] hover:text-white',
    },
    {
      shell: 'bg-[#F5F6F8] text-[#09090B] border border-[#09090B]/10',
      subText: 'text-[#4B4E57]',
      mutedText: 'text-[#646770]',
      chip: 'bg-white text-[#09090B] border border-[#09090B]/10',
      metricBox: 'bg-white border border-[#09090B]/8',
      btn: 'bg-[#09090B] text-white hover:bg-[#E11D48]',
    },
    {
      shell: 'bg-[#16181D] text-white border border-white/10',
      subText: 'text-white/72',
      mutedText: 'text-white/50',
      chip: 'bg-white/10 text-white/90 border border-white/12',
      metricBox: 'bg-white/6 border border-white/10',
      btn: 'bg-white text-[#09090B] hover:bg-[#E11D48] hover:text-white',
    },
  ]

  return (
    <section id="design-stack" className="w-full bg-[#FAFAFB] py-20 sm:py-28">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        {/* 头部标题 */}
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 font-mono text-[10px] font-medium tracking-[0.18em] text-[#09090B] shadow-xs uppercase">
              <Stack size={13} className="text-[#E11D48]" />
              <span>STICKY CASE STACK · DESIGN LEADERSHIP</span>
            </div>
            <h2 className="mt-4 font-display text-4xl font-bold tracking-[-0.03em] text-[#09090B] sm:text-5xl lg:text-6xl">
              {lang === 'zh' ? '设计管理与全案代表作' : 'Selected Leadership Cases'}
            </h2>
          </div>
          <p className="max-w-md text-[14px] leading-relaxed text-[#646770]">
            {lang === 'zh'
              ? '向下滚动逐层解锁 3 份核心代表作：58 集团风火轮 DesignOps、AI 心理矩阵与 30 店品牌全案、万级珠宝摄影工业化体系。点击任一卡片展开 5 步架构蓝图。'
              : 'Scroll to stack through 3 flagship dossiers: 58 Group Fenghuolun DesignOps, AI Wellness & 30-Store Brand, and 10K+ Jewelry Studio Pipeline.'}
          </p>
        </div>

        {/* 层叠吸附大卡栈 */}
        <div className="space-y-8 pb-8">
          {cases.map((item, idx) => {
            const theme = cardThemes[idx % cardThemes.length]
            const topOffset = 88 + idx * 24

            return (
              <article
                key={item.id}
                style={{ top: `${topOffset}px` }}
                className={`kinetic-float-shadow sticky overflow-hidden rounded-[32px] p-6 sm:p-10 lg:p-12 ${theme.shell}`}
              >
                <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
                  {/* 左 6 栏：结构化设计管理叙述与指标 */}
                  <div className="flex flex-col justify-between lg:col-span-6">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] tracking-[0.14em] uppercase">
                        <span className="text-[#FB7185]">
                          0{idx + 1} / {item.category[lang]}
                        </span>
                        <span className={theme.mutedText}>{item.year}</span>
                      </div>

                      <h3 className="mt-4 font-display text-2xl font-bold leading-[1.18] tracking-tight sm:text-3xl lg:text-[34px]">
                        {item.title[lang]}
                      </h3>

                      <p className={`mt-2 text-xs font-medium ${theme.mutedText}`}>
                        {item.role[lang]}
                      </p>

                      <p className={`mt-4 text-[14px] leading-[1.85] ${theme.subText}`}>
                        {item.summary[lang]}
                      </p>

                      {/* 4 指标微卡 */}
                      <div className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                        {item.metrics.map((m) => (
                          <div
                            key={m.label.zh}
                            className={`rounded-2xl px-3.5 py-3 ${theme.metricBox}`}
                          >
                            <p className="font-display text-lg font-bold tracking-tight">
                              {m.value}
                            </p>
                            <p className={`mt-0.5 text-[10px] leading-snug ${theme.mutedText}`}>
                              {m.label[lang]}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
                      <div className="flex flex-wrap gap-1.5">
                        {item.tags.slice(0, 4).map((tag) => (
                          <span
                            key={tag}
                            className={`rounded-full px-3 py-1 font-mono text-[10px] ${theme.chip}`}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={() => onSelectCase(item)}
                        className={`group inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold transition-all ${theme.btn}`}
                      >
                        <span>
                          {lang === 'zh' ? '查看 5 步架构蓝图' : 'Open 5-Step Blueprint'}
                        </span>
                        <ArrowUpRight
                          size={15}
                          className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                      </button>
                    </div>
                  </div>

                  {/* 右 6 栏：全出血大幅视觉封面 */}
                  <div
                    onClick={() => onSelectCase(item)}
                    data-cursor={lang === 'zh' ? '展开蓝图' : 'INSPECT'}
                    className="group relative aspect-[16/11] w-full cursor-pointer overflow-hidden rounded-[24px] bg-black/20 lg:col-span-6"
                  >
                    <img
                      src={item.coverImage}
                      alt={item.title[lang]}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
