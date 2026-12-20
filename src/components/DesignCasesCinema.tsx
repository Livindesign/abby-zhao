import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useReducedMotion } from 'motion/react'
import { ArrowUpRight } from '@phosphor-icons/react'
import type { DesignCaseItem, Lang } from '../types/portfolio'

gsap.registerPlugin(ScrollTrigger)

interface DesignCasesCinemaProps {
  cases: DesignCaseItem[]
  lang: Lang
  onSelectCase: (item: DesignCaseItem) => void
}

/**
 * 120 FPS 设计管理与品牌全案横向巡游画廊（纯 GPU translate3d + 封面图反向视差）。
 */
export function DesignCasesCinema({ cases, lang, onSelectCase }: DesignCasesCinemaProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const progressBarRef = useRef<HTMLDivElement>(null)
  const activeIdxRef = useRef(0)
  const [activeIndex, setActiveIndex] = useState(0)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    if (reduceMotion || !sectionRef.current || !trackRef.current || cases.length === 0) return

    const mm = gsap.matchMedia()
    mm.add('(min-width: 1024px)', () => {
      const ctx = gsap.context(() => {
        const track = trackRef.current!
        const getDistance = () => Math.max(0, track.scrollWidth - window.innerWidth + 120)

        const horizontalTween = gsap.to(track, {
          x: () => -getDistance(),
          ease: 'none',
          force3D: true,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: () => `+=${getDistance() + 220}`,
            pin: true,
            scrub: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              if (progressBarRef.current) {
                progressBarRef.current.style.transform = `scaleX(${self.progress})`
              }
              const idx = Math.min(cases.length - 1, Math.floor(self.progress * cases.length))
              if (idx !== activeIdxRef.current) {
                activeIdxRef.current = idx
                setActiveIndex(idx)
              }
            },
          },
        })

        const cards = gsap.utils.toArray<HTMLElement>('.design-case-card')
        cards.forEach((card) => {
          const img = card.querySelector<HTMLElement>('.case-parallax-img')
          if (!img) return
          gsap.fromTo(
            img,
            { xPercent: -6, scale: 1.1 },
            {
              xPercent: 6,
              scale: 1.04,
              ease: 'none',
              force3D: true,
              scrollTrigger: {
                trigger: card,
                containerAnimation: horizontalTween,
                start: 'left right',
                end: 'right left',
                scrub: true,
              },
            }
          )
        })
      }, sectionRef)

      return () => ctx.revert()
    })

    return () => mm.revert()
  }, [cases, reduceMotion])

  return (
    <section
      id="design-works"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#F9FAFB] py-20 lg:flex lg:h-[100dvh] lg:flex-col lg:justify-between lg:py-0"
    >
      <div className="mx-auto flex w-full max-w-[1400px] flex-wrap items-end justify-between gap-4 px-5 pt-4 sm:px-8 lg:px-12 lg:pt-24">
        <div>
          <span className="font-mono text-xs text-[#0A6B5C]">
            {lang === 'zh' ? 'DESIGN LEADERSHIP & SYSTEMS' : 'DESIGN LEADERSHIP & SYSTEMS'}
          </span>
          <h2
            className="mt-1.5 font-display font-semibold tracking-[-0.04em] text-[#0C0D10]"
            style={{ fontSize: 'clamp(2.1rem, 4vw, 3.6rem)', lineHeight: 1.04 }}
          >
            {lang === 'zh' ? '设计管理与全案精选' : 'Design Systems & Brand Cases'}
          </h2>
        </div>

        <div className="flex items-center gap-4 font-mono text-xs text-[#5C626E]">
          <span className="hidden lg:inline">
            {lang === 'zh' ? '向下滚轮横向巡游' : 'Scroll vertically to pan'}
          </span>
          <span className="rounded-full border border-[#0C0D10]/12 bg-white px-3.5 py-1.5 text-[#0C0D10] tabular-nums">
            {String(activeIndex + 1).padStart(2, '0')} / {String(cases.length).padStart(2, '0')}
          </span>
        </div>
      </div>

      <div className="mt-10 lg:mt-0 lg:flex lg:flex-1 lg:items-center">
        <div
          ref={trackRef}
          className="flex flex-col gap-8 px-5 sm:px-8 lg:flex-row lg:items-center lg:gap-12 lg:px-12 will-change-transform"
        >
          {cases.map((item, idx) => (
            <article
              key={item.id}
              onClick={() => onSelectCase(item)}
              data-cursor-label={lang === 'zh' ? '查看复盘' : 'READ CASE'}
              className="design-case-card group relative w-full shrink-0 cursor-pointer overflow-hidden rounded-[24px] border border-[#0C0D10]/10 bg-white shadow-[0_18px_48px_-22px_rgba(12,13,16,0.11)] transition-shadow duration-300 hover:shadow-[0_26px_64px_-20px_rgba(12,13,16,0.17)] lg:w-[74vw] lg:max-w-[980px]"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12">
                <div className="relative overflow-hidden bg-[#EEF2F1] lg:col-span-7">
                  <div className="aspect-[16/10] w-full overflow-hidden lg:h-[52vh] lg:min-h-[390px] lg:max-h-[520px] lg:aspect-auto">
                    <img
                      src={item.coverImage}
                      alt={lang === 'zh' ? item.title.zh : item.title.en}
                      className="case-parallax-img h-full w-full object-cover object-center will-change-transform"
                    />
                  </div>
                  <div className="pointer-events-none absolute left-5 top-5 inline-flex items-center gap-2 rounded-full bg-white/95 px-3.5 py-1.5 font-mono text-[11px] font-medium text-[#0C0D10] ring-1 ring-[#0C0D10]/10">
                    <span className="text-[#0A6B5C]">{String(idx + 1).padStart(2, '0')}</span>
                    <span className="text-[#0C0D10]/25">/</span>
                    <span>{item.year}</span>
                  </div>
                </div>

                <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5 lg:p-10">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-medium text-[#0A6B5C]">
                        {lang === 'zh' ? item.category.zh : item.category.en}
                      </span>
                      <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#0C0D10]/12 text-[#0C0D10] transition-colors duration-300 group-hover:border-[#0A6B5C] group-hover:bg-[#0A6B5C] group-hover:text-white">
                        <ArrowUpRight size={17} />
                      </span>
                    </div>

                    <h3 className="mt-5 font-display text-2xl font-semibold leading-[1.2] tracking-tight text-[#0C0D10] sm:text-[26px]">
                      {lang === 'zh' ? item.title.zh : item.title.en}
                    </h3>

                    <p className="mt-4 text-[14.5px] leading-[1.75] text-[#5C626E]">
                      {lang === 'zh' ? item.summary.zh : item.summary.en}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {item.tags.slice(0, 4).map((tag) => (
                        <span
                          key={tag}
                          className="rounded-lg bg-[#F9FAFB] px-2.5 py-1 font-mono text-[11px] text-[#5C626E] ring-1 ring-[#0C0D10]/6"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-8 grid grid-cols-2 gap-4 border-t border-[#0C0D10]/10 pt-5">
                    {item.metrics.slice(0, 2).map((m, mIdx) => (
                      <div key={mIdx}>
                        <div className="font-display text-xl font-semibold tracking-tight text-[#0C0D10] tabular-nums sm:text-2xl">
                          {m.value}
                        </div>
                        <div className="mt-0.5 text-xs text-[#5C626E]">
                          {lang === 'zh' ? m.label.zh : m.label.en}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="mx-auto hidden w-full max-w-[1400px] items-center gap-6 px-12 pb-8 lg:flex">
        <span className="font-mono text-[11px] text-[#5C626E]">CASE INDEX</span>
        <div className="relative h-[2px] flex-1 overflow-hidden rounded-full bg-[#0C0D10]/10">
          <div
            ref={progressBarRef}
            className="h-full origin-left bg-[#0A6B5C] will-change-transform"
            style={{ transform: 'scaleX(0)' }}
          />
        </div>
        <span className="font-mono text-[11px] text-[#0C0D10]">
          {cases[activeIndex]
            ? lang === 'zh'
              ? cases[activeIndex].category.zh
              : cases[activeIndex].category.en
            : ''}
        </span>
      </div>
    </section>
  )
}
