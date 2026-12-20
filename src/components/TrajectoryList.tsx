import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { CaretDown } from '@phosphor-icons/react'
import type { ExperienceItem, Lang } from '../types/portfolio'

gsap.registerPlugin(ScrollTrigger)

interface TrajectoryListProps {
  experiences: ExperienceItem[]
  lang: Lang
}

/**
 * 全宽瑞士极简 16 年演进轨迹纯列表（无左侧冗余配图）：
 * 背景保留超大低对比衬线年份水印随滚动缓慢视差，聚焦清晰履历与量化交付。
 */
export function TrajectoryList({ experiences, lang }: TrajectoryListProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const watermarkRef = useRef<HTMLDivElement>(null)
  const [activeIdx, setActiveIdx] = useState(0)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    if (reduceMotion || !sectionRef.current || !watermarkRef.current) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        watermarkRef.current,
        { yPercent: -10 },
        {
          yPercent: 14,
          ease: 'none',
          force3D: true,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [reduceMotion])

  const activeExp = experiences[activeIdx] || experiences[0]

  return (
    <section
      id="trajectory"
      ref={sectionRef}
      className="relative overflow-hidden border-t border-[#0C0D10]/10 bg-[#F9FAFB] py-24 sm:py-32 lg:py-40"
    >
      <div
        ref={watermarkRef}
        aria-hidden="true"
        className="pointer-events-none absolute right-[-2vw] top-8 select-none font-editorial font-medium italic leading-none tracking-[-0.04em] stroke-editorial opacity-70 will-change-transform"
        style={{ fontSize: 'clamp(9rem, 22vw, 22rem)' }}
      >
        {activeExp?.yearMark || '2022'}
      </div>

      <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div className="mb-14 max-w-2xl">
          <h2
            className="font-display font-semibold tracking-[-0.04em] text-[#0C0D10]"
            style={{ fontSize: 'clamp(2.2rem, 4.3vw, 3.9rem)', lineHeight: 1.04 }}
          >
            {lang === 'zh' ? '16 年演进轨迹' : '16-Year Trajectory'}
          </h2>
          <p className="mt-3 text-[14.5px] leading-relaxed text-[#5C626E]">
            {lang === 'zh'
              ? '从大型互联网视觉规范与 10+ 人设计管理，到 0→1 AI 产品矩阵、30 店全渠道品牌与万级商业摄影闭环。'
              : 'From enterprise UI systems and 10+ designer leadership to 0-to-1 AI apps, 30-store branding, and commercial photography.'}
          </p>
        </div>

        <div className="divide-y divide-[#0C0D10]/12 border-y border-[#0C0D10]/12">
          {experiences.map((exp, idx) => {
            const isOpen = idx === activeIdx
            return (
              <div
                key={exp.id}
                onMouseEnter={() => setActiveIdx(idx)}
                onClick={() => setActiveIdx(idx)}
                className={`cursor-pointer py-7 transition-opacity duration-300 sm:py-8 ${
                  isOpen ? 'opacity-100' : 'opacity-70 hover:opacity-100'
                }`}
              >
                <div className="grid grid-cols-1 items-baseline gap-3 md:grid-cols-12 md:gap-6">
                  <div className="md:col-span-3">
                    <div className="font-mono text-xs font-medium text-[#0A6B5C] tabular-nums">
                      {exp.period}
                    </div>
                    <div className="mt-1 font-mono text-[11.5px] text-[#5C626E]">
                      {lang === 'zh' ? exp.location.zh : exp.location.en}
                    </div>
                  </div>

                  <div className="md:col-span-8">
                    <div className="flex flex-wrap items-center gap-3">
                      <h3 className="font-display text-xl font-semibold tracking-tight text-[#0C0D10] sm:text-2xl">
                        {lang === 'zh' ? exp.company.zh : exp.company.en}
                      </h3>
                      {exp.badge && (
                        <span className="rounded-full bg-[#0A6B5C]/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#0A6B5C]">
                          {lang === 'zh' ? exp.badge.zh : exp.badge.en}
                        </span>
                      )}
                    </div>

                    <div className="mt-1.5 text-sm font-medium text-[#5C626E]">
                      {lang === 'zh' ? exp.role.zh : exp.role.en}
                    </div>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={reduceMotion ? false : { height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={reduceMotion ? undefined : { height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="pt-4">
                            <p className="text-[14.5px] leading-relaxed text-[#5C626E]">
                              {lang === 'zh' ? exp.context.zh : exp.context.en}
                            </p>
                            <ul className="mt-4 space-y-2.5">
                              {exp.highlights.map((hl, hIdx) => (
                                <li
                                  key={hIdx}
                                  className="flex items-start gap-3 text-[14.5px] leading-[1.74] text-[#1E2430]"
                                >
                                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0A6B5C]" />
                                  <span>{lang === 'zh' ? hl.zh : hl.en}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  <div className="hidden justify-end md:col-span-1 md:flex">
                    <span
                      className={`flex h-9 w-9 items-center justify-center rounded-full border border-[#0C0D10]/12 transition-transform duration-300 ${
                        isOpen
                          ? 'rotate-180 border-[#0C0D10] bg-[#0C0D10] text-white'
                          : 'text-[#0C0D10]'
                      }`}
                    >
                      <CaretDown size={14} weight="regular" />
                    </span>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
