import { useEffect, useMemo, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useReducedMotion } from 'motion/react'
import type { Lang, MetricItem, ProfileData } from '../types/portfolio'

gsap.registerPlugin(ScrollTrigger)

interface EditorialManifestoProps {
  profile: ProfileData
  metrics: MetricItem[]
  lang: Lang
}

export function EditorialManifesto({ profile, metrics, lang }: EditorialManifestoProps) {
  const wrapRef = useRef<HTMLElement>(null)
  const frameRef = useRef<HTMLDivElement>(null)
  const marqueeRef = useRef<HTMLDivElement>(null)
  const reduceMotion = useReducedMotion()

  const text = lang === 'zh' ? profile.manifesto.zh : profile.manifesto.en

  const tokens = useMemo(() => {
    if (lang === 'en') {
      const words = text.split(' ')
      const chunks: string[] = []
      for (let i = 0; i < words.length; i += 2) {
        chunks.push(words.slice(i, i + 2).join(' ') + (i + 2 < words.length ? ' ' : ''))
      }
      return chunks
    }
    const out: string[] = []
    let buf = ''
    for (const ch of text) {
      buf += ch
      if (buf.length >= 5 || /[，。、：；！？—]/.test(ch)) {
        out.push(buf)
        buf = ''
      }
    }
    if (buf) out.push(buf)
    return out
  }, [text, lang])

  useEffect(() => {
    if (reduceMotion || !wrapRef.current) return

    const ctx = gsap.context(() => {
      if (frameRef.current) {
        gsap.fromTo(
          frameRef.current,
          { scale: 0.94, y: 24 },
          {
            scale: 1,
            y: 0,
            ease: 'none',
            force3D: true,
            scrollTrigger: {
              trigger: frameRef.current,
              start: 'top 90%',
              end: 'top 30%',
              scrub: true,
            },
          }
        )
      }

      const spans = gsap.utils.toArray<HTMLElement>('.editorial-token')
      gsap.fromTo(
        spans,
        { opacity: 0.16 },
        {
          opacity: 1,
          stagger: 0.06,
          ease: 'none',
          scrollTrigger: {
            trigger: wrapRef.current,
            start: 'top 74%',
            end: 'bottom 58%',
            scrub: true,
          },
        }
      )

      if (marqueeRef.current) {
        gsap.to(marqueeRef.current, {
          xPercent: -22,
          ease: 'none',
          force3D: true,
          scrollTrigger: {
            trigger: wrapRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        })
      }
    }, wrapRef)

    return () => ctx.revert()
  }, [reduceMotion, tokens])

  return (
    <section ref={wrapRef} className="relative py-20 sm:py-28 lg:py-36">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-8 lg:px-12">
        <div
          ref={frameRef}
          className="atelier-shadow overflow-hidden rounded-[24px] border border-[#0C0D10]/8 bg-white p-7 sm:p-12 lg:p-16 will-change-transform"
        >
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-3">
              <div className="inline-flex items-center gap-2 font-mono text-xs text-[#5C626E]">
                <span className="h-px w-6 bg-[#0A6B5C]" />
                <span>{lang === 'zh' ? '视觉与影像主张' : 'Philosophy'}</span>
              </div>
              <p className="mt-5 text-xs leading-relaxed text-[#5C626E]">
                {lang === 'zh' ? profile.bio.zh : profile.bio.en}
              </p>
            </div>

            <div className="lg:col-span-9">
              <p
                className="font-display font-medium tracking-[-0.026em] text-[#0C0D10]"
                style={{
                  fontSize: 'clamp(1.55rem, 3.0vw, 2.75rem)',
                  lineHeight: 1.38,
                }}
              >
                {tokens.map((t, i) => (
                  <span key={`${lang}-${i}`} className="editorial-token inline">
                    {t}
                  </span>
                ))}
              </p>

              <div className="mt-12 grid grid-cols-2 gap-6 border-t border-[#0C0D10]/10 pt-8 lg:grid-cols-4">
                {metrics.map((m) => (
                  <div key={m.id}>
                    <div
                      className={`font-display text-2xl font-semibold tracking-tight tabular-nums sm:text-3xl ${
                        m.accent ? 'text-[#0A6B5C]' : 'text-[#0C0D10]'
                      }`}
                    >
                      {m.value}
                    </div>
                    <div className="mt-1.5 text-xs leading-relaxed text-[#5C626E]">
                      {lang === 'zh' ? m.label.zh : m.label.en}
                    </div>
                  </div>
                ))}
              </div>

              {/* 稀缺双栖身份背书坐标条 */}
              <div className="mt-8 grid grid-cols-2 gap-3 border-t border-[#0C0D10]/8 pt-6 lg:grid-cols-4">
                {[
                  {
                    k: lang === 'zh' ? '大厂管理沉淀' : 'Enterprise Scale',
                    v: lang === 'zh' ? '58 集团 8 年 · 10+ 人团队' : '58 Group 8Y · 10+ Team',
                  },
                  {
                    k: lang === 'zh' ? '提效体系建设' : 'DesignOps Tooling',
                    v: lang === 'zh' ? '风火轮组件与多线规范' : 'Fenghuolun & Tokens',
                  },
                  {
                    k: lang === 'zh' ? '全渠道商业落地' : 'Omnichannel Brand',
                    v: lang === 'zh' ? 'AI 产品矩阵 + 30 家门店' : 'AI Apps + 30 Stores',
                  },
                  {
                    k: lang === 'zh' ? '商业摄影闭环' : 'Commercial Photo',
                    v: lang === 'zh' ? '万级珠宝 + 千场活动快拍' : '10K+ Jewelry & Events',
                  },
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl bg-[#F9FAFB] px-3.5 py-2.5 ring-1 ring-[#0C0D10]/6"
                  >
                    <div className="font-mono text-[10.5px] text-[#5C626E]">{item.k}</div>
                    <div className="mt-0.5 text-xs font-semibold text-[#0C0D10]">{item.v}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 滚动联动轮廓字带 */}
      <div className="mt-20 overflow-hidden border-y border-[#0C0D10]/8 bg-[#F9FAFB] py-6 select-none sm:mt-28">
        <div
          ref={marqueeRef}
          className="flex w-max items-center gap-12 whitespace-nowrap font-editorial text-5xl font-medium tracking-[-0.02em] will-change-transform sm:text-7xl"
        >
          {[
            'DESIGN LEADERSHIP',
            'COMMERCIAL PHOTOGRAPHY',
            'DESIGNOPS & TOKENS',
            '10,000+ JEWELRY SHOOTS',
            '30-STORE BRAND IDENTITY',
            'AIGC VISUAL STORYTELLING',
          ].map((word, idx) => (
            <span key={idx} className="flex items-center gap-12">
              <span
                className={
                  idx % 2 === 0
                    ? 'stroke-editorial-strong italic'
                    : 'text-[#0C0D10]/85'
                }
              >
                {word}
              </span>
              <span className="h-2 w-2 rounded-full bg-[#0A6B5C]" />
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
