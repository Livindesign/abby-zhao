import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useReducedMotion } from 'motion/react'
import { ArrowDownRight, Camera, SquaresFour } from '@phosphor-icons/react'
import type { Lang, ProfileData, ViewTrack } from '../types/portfolio'
import { CrystalPrism3D } from './CrystalPrism3D'
import { MagneticButton } from './MagneticButton'

gsap.registerPlugin(ScrollTrigger)

interface HeroProps {
  profile: ProfileData
  lang: Lang
  track: ViewTrack
  onChangeTrack: (track: ViewTrack) => void
  ready: boolean
}

/**
 * 纯白美术馆 3D 水晶棱镜首屏 + 双赛道视角切换：
 * 支持「全览 / 设计管理 / 商业摄影」一键切换（也支持 URL ?mode=design / ?mode=photo 直达），
 * 面向不同招聘场景精准匹配第一印象。
 */
export function Hero({ profile, lang, track, onChangeTrack, ready }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    if (reduceMotion || !sectionRef.current || !ready) return

    const ctx = gsap.context(() => {
      gsap.from('.hero-line-inner', {
        yPercent: 112,
        duration: 0.95,
        stagger: 0.1,
        ease: 'power4.out',
      })
      gsap.from('.hero-meta', {
        y: 20,
        opacity: 0,
        duration: 0.8,
        stagger: 0.08,
        delay: 0.2,
        ease: 'power3.out',
      })

      gsap.to('.hero-shift-left', {
        xPercent: -8,
        ease: 'none',
        force3D: true,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })
      gsap.to('.hero-shift-right', {
        xPercent: 8,
        ease: 'none',
        force3D: true,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [reduceMotion, ready, lang])

  const roleText =
    track === 'design'
      ? lang === 'zh'
        ? profile.roleDesign.zh
        : profile.roleDesign.en
      : track === 'photo'
        ? lang === 'zh'
          ? profile.rolePhoto.zh
          : profile.rolePhoto.en
        : lang === 'zh'
          ? profile.roleAll.zh
          : profile.roleAll.en

  const line1 =
    track === 'photo'
      ? lang === 'zh'
        ? profile.heroPhotoLine1.zh
        : profile.heroPhotoLine1.en
      : lang === 'zh'
        ? profile.heroHeadlineLine1.zh
        : profile.heroHeadlineLine1.en

  const line2 =
    track === 'photo'
      ? lang === 'zh'
        ? profile.heroPhotoLine2.zh
        : profile.heroPhotoLine2.en
      : lang === 'zh'
        ? profile.heroHeadlineLine2.zh
        : profile.heroHeadlineLine2.en

  const subtext =
    track === 'design'
      ? lang === 'zh'
        ? profile.heroSubtextDesign.zh
        : profile.heroSubtextDesign.en
      : track === 'photo'
        ? lang === 'zh'
          ? profile.heroSubtextPhoto.zh
          : profile.heroSubtextPhoto.en
        : lang === 'zh'
          ? profile.heroSubtextAll.zh
          : profile.heroSubtextAll.en

  return (
    <section
      id="top"
      ref={sectionRef}
      className="atelier-canvas-bg relative flex min-h-[100dvh] flex-col justify-between overflow-hidden pt-24 pb-8 sm:pt-28 sm:pb-10"
    >
      <CrystalPrism3D />

      {/* 顶行身份坐标 */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1400px] flex-wrap items-center justify-between gap-3 px-5 sm:px-8 lg:px-12">
        <div className="hero-meta flex items-center gap-2.5 font-mono text-[11.5px] text-[#5C626E]">
          <span className="h-2 w-2 rounded-full bg-[#0A6B5C]" />
          <span>{roleText}</span>
        </div>
        <div className="hero-meta hidden font-mono text-[11.5px] text-[#5C626E] sm:block">
          {lang === 'zh' ? profile.location.zh : profile.location.en}
        </div>
      </div>

      {/* 中央巨幅排版 + 双赛道视角切换 */}
      <div className="relative z-10 mx-auto my-auto w-full max-w-[1400px] px-5 py-8 sm:px-8 lg:px-12">
        {/* 双赛道视角切换胶囊 */}
        <div className="hero-meta mb-7 inline-flex items-center gap-1 rounded-full border border-[#0C0D10]/10 bg-white/90 p-1 shadow-xs">
          {[
            { id: 'all', label: lang === 'zh' ? '全览 · 双栖' : 'All Works' },
            { id: 'design', label: lang === 'zh' ? '设计管理' : 'Design Lead' },
            { id: 'photo', label: lang === 'zh' ? '商业摄影' : 'Photography' },
          ].map((item) => {
            const active = track === item.id
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onChangeTrack(item.id as ViewTrack)}
                className={`rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? 'bg-[#0A6B5C] text-white'
                    : 'text-[#5C626E] hover:text-[#0C0D10]'
                }`}
              >
                {item.label}
              </button>
            )
          })}
        </div>

        <h1
          className="font-display font-semibold tracking-[-0.042em] text-[#0C0D10]"
          style={{
            fontSize: 'clamp(3.05rem, 7.8vw, 8.1rem)',
            lineHeight: 0.99,
          }}
        >
          <span className="hero-shift-left block overflow-hidden pb-2">
            <span className="hero-line-inner block">{line1}</span>
          </span>
          <span className="hero-shift-right block overflow-hidden pb-2">
            <span className="hero-line-inner flex flex-wrap items-baseline gap-x-4">
              <span className="font-editorial stroke-editorial-strong hidden font-normal italic sm:inline">
                {track === 'photo' ? 'f/1.4' : '16Y+'}
              </span>
              <span>{line2}</span>
            </span>
          </span>
        </h1>

        <div className="hero-meta mt-9 grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <p className="max-w-[46ch] rounded-2xl bg-white/75 p-4 text-[15px] leading-[1.76] text-[#2C313C] ring-1 ring-[#0C0D10]/6 lg:col-span-5">
            {subtext}
          </p>

          <div className="flex flex-wrap items-center gap-3.5 lg:col-span-7 lg:justify-end">
            {track !== 'photo' && (
              <MagneticButton
                href="#design-works"
                className="inline-flex h-12 items-center gap-2.5 whitespace-nowrap rounded-full bg-[#0C0D10] px-7 text-sm font-medium text-white shadow-lg shadow-[#0C0D10]/12 transition-colors duration-300 hover:bg-[#0A6B5C]"
              >
                <SquaresFour size={16} weight="regular" />
                <span>{lang === 'zh' ? '设计管理全案' : 'Design Cases'}</span>
                <ArrowDownRight size={15} />
              </MagneticButton>
            )}

            {track !== 'design' && (
              <MagneticButton
                href="#photography"
                className={`inline-flex h-12 items-center gap-2.5 whitespace-nowrap rounded-full px-7 text-sm font-medium transition-colors duration-300 ${
                  track === 'photo'
                    ? 'bg-[#0C0D10] text-white shadow-lg shadow-[#0C0D10]/12 hover:bg-[#0A6B5C]'
                    : 'border border-[#0C0D10]/16 bg-white/90 text-[#0C0D10] hover:border-[#0A6B5C] hover:text-[#0A6B5C]'
                }`}
              >
                <Camera size={16} weight="regular" />
                <span>{lang === 'zh' ? '商业摄影画廊' : 'Photo Gallery'}</span>
              </MagneticButton>
            )}
          </div>
        </div>
      </div>

      {/* 底部极简数据坐标 */}
      <div className="hero-meta relative z-10 mx-auto flex w-full max-w-[1400px] flex-wrap items-center justify-between gap-4 border-t border-[#0C0D10]/10 px-5 pt-5 text-xs text-[#5C626E] sm:px-8 lg:px-12">
        <div className="flex flex-wrap items-center gap-6 font-mono tabular-nums">
          {track !== 'photo' && (
            <span>
              <strong className="font-semibold text-[#0C0D10]">10+人</strong>{' '}
              {lang === 'zh' ? '58 集团设计管理' : 'Design Team Led'}
            </span>
          )}
          <span>
            <strong className="font-semibold text-[#0A6B5C]">10,000+</strong>{' '}
            {lang === 'zh' ? '30 门店珠宝商拍' : 'Jewelry Studio Shoots'}
          </span>
          <span>
            <strong className="font-semibold text-[#0C0D10]">1,000+</strong>{' '}
            {lang === 'zh' ? '活动快拍与人物 IP' : 'Live Events & IP'}
          </span>
        </div>
        <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em]">
          <span>{lang === 'zh' ? '向下滚动赏片' : 'Scroll to Explore'}</span>
          <span className="inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-[#0A6B5C]" />
        </div>
      </div>
    </section>
  )
}
