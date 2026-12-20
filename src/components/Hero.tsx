import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { Aperture, ArrowDownRight, ArrowUpRight, Sparkle } from '@phosphor-icons/react'
import type { Lang, MetricItem, PhotoWorkItem, ProfileData, ViewTrack } from '../types/portfolio'

interface HeroProps {
  profile: ProfileData
  metrics: MetricItem[]
  photos: PhotoWorkItem[]
  lang: Lang
  track: ViewTrack
  onChangeTrack: (next: ViewTrack) => void
  onOpenPhoto: (index: number) => void
  ready: boolean
}

/**
 * 极净纯白 3D 空间悬浮视差摄影首屏（Spatial Floating Photo Field + Aperture Scroll Expand）：
 * - 四周立体悬浮 4 张不同景深的商业摄影大片，跟随鼠标平滑 3D 视差漂移（视口外自动暂停 rAF，120 FPS）
 * - 中央超现代无衬线视觉排版 + 紧接其下的全宽镜头绽放宽幕舞台（随滚动由 scale 0.90 绽放至 1.0）
 */
export function Hero({
  profile,
  metrics,
  photos,
  lang,
  track,
  onChangeTrack,
  onOpenPhoto,
  ready,
}: HeroProps) {
  const stageRef = useRef<HTMLElement>(null)
  const floatRefs = useRef<(HTMLButtonElement | null)[]>([])
  const expandFrameRef = useRef<HTMLDivElement>(null)

  // 4 张四周空间悬浮作品 + 1 张底部宽幕绽放主视觉
  const floatSpecs = [
    {
      photoIdx: 0, // 暗房琥珀水晶
      depth: 26,
      rot: -3.5,
      posClass: 'top-24 left-[3%] xl:left-[5%] w-[195px] xl:w-[235px] aspect-[3/4]',
      scrollDir: { x: -85, y: -55 },
    },
    {
      photoIdx: 1, // 画廊创意总监肖像
      depth: 20,
      rot: 3,
      posClass: 'top-28 right-[3%] xl:right-[5%] w-[225px] xl:w-[265px] aspect-[4/3]',
      scrollDir: { x: 95, y: -45 },
    },
    {
      photoIdx: 5, // 全国品牌沙龙空间纪实（与右上角人像错开，4 张悬浮图涵盖全赛道）
      depth: 30,
      rot: 2.5,
      posClass: 'top-[470px] left-[5%] xl:left-[8%] w-[198px] xl:w-[228px] aspect-[4/3]',
      scrollDir: { x: -110, y: 40 },
    },
    {
      photoIdx: 4, // 水晶球银饰微距
      depth: 24,
      rot: -2.5,
      posClass: 'top-[430px] right-[5%] xl:right-[8%] w-[182px] xl:w-[212px] aspect-[4/5]',
      scrollDir: { x: 105, y: 50 },
    },
  ]

  const heroWideIdx = track === 'design' ? 6 : 2
  const heroWidePhoto = photos[heroWideIdx] || photos[0]

  // 桌面端轻量 3D 鼠标景深漂移（视口不可见时自动停帧，保证滚动全程 120 FPS）
  useEffect(() => {
    if (!window.matchMedia('(min-width: 1024px) and (pointer: fine)').matches) return
    const stage = stageRef.current
    if (!stage) return

    let targetX = 0
    let targetY = 0
    let currX = 0
    let currY = 0
    let visible = true
    let rafId = 0

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting
        if (visible && !rafId) rafId = window.requestAnimationFrame(loop)
      },
      { threshold: 0.02 }
    )
    observer.observe(stage)

    const onMove = (e: MouseEvent) => {
      targetX = (e.clientX / window.innerWidth - 0.5) * 2
      targetY = (e.clientY / window.innerHeight - 0.5) * 2
    }

    const loop = () => {
      if (!visible) {
        rafId = 0
        return
      }
      currX += (targetX - currX) * 0.08
      currY += (targetY - currY) * 0.08
      floatRefs.current.forEach((el, idx) => {
        if (!el) return
        const spec = floatSpecs[idx]
        if (!spec) return
        const tx = currX * spec.depth
        const ty = currY * spec.depth * 0.7
        const ry = currX * 5
        const rx = -currY * 4
        el.style.transform = `perspective(900px) translate3d(${tx}px, ${ty}px, 0) rotate(${spec.rot}deg) rotateX(${rx}deg) rotateY(${ry}deg)`
      })
      rafId = window.requestAnimationFrame(loop)
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    rafId = window.requestAnimationFrame(loop)

    return () => {
      observer.disconnect()
      window.removeEventListener('mousemove', onMove)
      if (rafId) window.cancelAnimationFrame(rafId)
    }
  }, [])

  // GSAP 纯 GPU 滚动绽放动效：底部宽幕画幅平滑放大铺满
  useEffect(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      if (expandFrameRef.current) {
        gsap.fromTo(
          expandFrameRef.current,
          { scale: 0.9, borderRadius: '36px' },
          {
            scale: 1,
            borderRadius: '24px',
            ease: 'none',
            force3D: true,
            scrollTrigger: {
              trigger: expandFrameRef.current,
              start: 'top 92%',
              end: 'top 24%',
              scrub: true,
            },
          }
        )
      }
    })
    return () => mm.revert()
  }, [])

  const roleText =
    track === 'design'
      ? profile.roleDesign[lang]
      : track === 'photo'
        ? profile.rolePhoto[lang]
        : profile.roleAll[lang]

  const headline1 =
    track === 'photo'
      ? profile.heroPhotoLine1[lang]
      : profile.heroHeadlineLine1[lang]
  const headline2 =
    track === 'photo'
      ? profile.heroPhotoLine2[lang]
      : profile.heroHeadlineLine2[lang]

  const subtext =
    track === 'design'
      ? profile.heroSubtextDesign[lang]
      : track === 'photo'
        ? profile.heroSubtextPhoto[lang]
        : profile.heroSubtextAll[lang]

  const tracks: { id: ViewTrack; zh: string; en: string }[] = [
    { id: 'all', zh: '双栖全览', en: 'All' },
    { id: 'photo', zh: '商业摄影', en: 'Photo' },
    { id: 'design', zh: '设计管理', en: 'Design' },
  ]

  return (
    <section
      ref={stageRef}
      className="spatial-white-bg relative w-full overflow-x-clip pt-28 pb-16 sm:pt-32 sm:pb-24"
    >
      {/* 四周 3D 空间悬浮摄影卡片（仅桌面端展示，零遮挡中央排版） */}
      <div className="pointer-events-none absolute inset-0 mx-auto hidden max-w-[1540px] lg:block">
        {floatSpecs.map((spec, idx) => {
          const item = photos[spec.photoIdx]
          if (!item) return null
          return (
            <button
              key={item.id}
              ref={(el) => {
                floatRefs.current[idx] = el
              }}
              type="button"
              onClick={() => onOpenPhoto(spec.photoIdx)}
              data-cursor={lang === 'zh' ? '看原片' : 'VIEW'}
              style={{ transform: `rotate(${spec.rot}deg)` }}
              className={`kinetic-float-shadow pointer-events-auto group absolute overflow-hidden rounded-[22px] border-4 border-white bg-[#09090B] transition-opacity duration-700 will-change-transform ${spec.posClass} ${
                ready ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <img
                src={item.image}
                alt={item.title[lang]}
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
              />
              <div className="frosted-dark-pill absolute right-2.5 bottom-2.5 left-2.5 flex items-center justify-between rounded-full px-3 py-1 text-[9px] font-mono text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <span className="truncate">{item.title[lang]}</span>
                <span className="ml-2 shrink-0 text-[#FB7185]">0{idx + 1}</span>
              </div>
            </button>
          )
        })}
      </div>

      {/* 中央高张力现代无衬线视觉核 */}
      <div className="relative z-10 mx-auto max-w-[820px] px-5 pt-6 text-center sm:px-8 sm:pt-12 lg:pt-16">
        {/* 移动端赛道切换 */}
        <div className="mb-6 flex justify-center md:hidden">
          <div className="inline-flex rounded-full border border-[#09090B]/10 bg-[#F5F6F8] p-1">
            {tracks.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onChangeTrack(item.id)}
                className={`rounded-full px-3.5 py-1 text-[11px] font-semibold transition-all ${
                  track === item.id
                    ? 'bg-[#09090B] text-white'
                    : 'text-[#646770]'
                }`}
              >
                {lang === 'zh' ? item.zh : item.en}
              </button>
            ))}
          </div>
        </div>

        {/* 光学身份胶囊 */}
        <div
          className={`inline-flex items-center gap-2.5 rounded-full border border-[#09090B]/10 bg-white/90 px-4 py-1.5 shadow-sm backdrop-blur-md transition-all duration-700 ${
            ready ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'
          }`}
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#E11D48] opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#E11D48]" />
          </span>
          <span className="font-mono text-[11px] font-medium tracking-[0.06em] text-[#09090B]">
            {roleText}
          </span>
        </div>

        {/* 超现代锐利无衬线巨型标题 */}
        <h1
          className={`mt-7 font-display font-bold tracking-[-0.04em] text-[#09090B] transition-all duration-700 ${
            lang === 'zh'
              ? 'text-[clamp(2.6rem,5.4vw,4.9rem)] leading-[1.08]'
              : 'text-[clamp(2.8rem,5.8vw,5.4rem)] leading-[0.98]'
          } ${ready ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'}`}
        >
          <span className="block">{headline1}</span>
          <span className="block bg-gradient-to-r from-[#09090B] via-[#3F434D] to-[#717580] bg-clip-text text-transparent">
            {headline2}
          </span>
        </h1>

        <p
          className={`mx-auto mt-6 max-w-xl text-[15px] leading-[1.85] text-[#52555E] transition-all duration-400 sm:text-base ${
            ready ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'
          }`}
        >
          {subtext}
        </p>

        {/* 主行动胶囊组 */}
        <div
          className={`mt-9 flex flex-wrap items-center justify-center gap-3.5 transition-all duration-400 ${
            ready ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'
          }`}
        >
          <a
            href={track === 'design' ? '#design-stack' : '#kinetic-gallery'}
            className="group inline-flex items-center gap-2.5 rounded-full bg-[#09090B] px-7 py-3.5 text-[13px] font-semibold text-white shadow-xl shadow-black/15 transition-all hover:scale-[1.03] hover:bg-[#E11D48]"
          >
            <span>
              {track === 'design'
                ? lang === 'zh'
                  ? '浏览设计管理全案'
                  : 'Explore Design Leadership'
                : lang === 'zh'
                  ? '进入商业摄影画廊'
                  : 'Explore Photo Gallery'}
            </span>
            <ArrowDownRight
              size={16}
              className="transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5"
            />
          </a>

          <a
            href={track === 'design' ? '#chronicle' : '#design-stack'}
            className="inline-flex items-center gap-2 rounded-full border border-[#09090B]/14 bg-white px-6 py-3.5 text-[13px] font-semibold text-[#09090B] shadow-sm transition-all hover:border-[#09090B] hover:bg-[#F5F6F8]"
          >
            <span>
              {track === 'design'
                ? lang === 'zh'
                  ? '十六年演进轨迹'
                  : '16-Yr Trajectory'
                : lang === 'zh'
                  ? '设计管理代表作'
                  : 'Design Leadership'}
            </span>
            <ArrowUpRight size={15} />
          </a>
        </div>

        {/* 精炼 4 维核心数据悬浮胶囊条 */}
        <div className="mx-auto mt-12 grid max-w-2xl grid-cols-2 gap-2.5 sm:grid-cols-4">
          {metrics.slice(0, 4).map((m) => (
            <div
              key={m.id}
              className="rounded-2xl border border-[#09090B]/8 bg-white/90 px-3.5 py-3.5 text-center shadow-sm backdrop-blur-md"
            >
              <p className="font-display text-lg font-bold tracking-tight text-[#09090B] sm:text-xl">
                {m.value}
              </p>
              <p className="mt-1 line-clamp-2 text-[10.5px] leading-snug text-[#646770]">
                {m.label[lang]}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* 镜头绽放全宽沉浸主画幅（滚动时从 0.90 平滑缩放至 1.0，极致视觉冲击力） */}
      {heroWidePhoto && (
        <div className="relative z-20 mx-auto mt-14 max-w-[1380px] px-4 sm:mt-20 sm:px-8 lg:mt-24">
          <div
            ref={expandFrameRef}
            onClick={() => onOpenPhoto(heroWideIdx)}
            data-cursor={lang === 'zh' ? '全屏看片' : 'INSPECT'}
            className="kinetic-float-shadow group relative aspect-[16/10] w-full cursor-pointer overflow-hidden rounded-[28px] bg-[#09090B] will-change-transform sm:aspect-[21/10]"
          >
            <img
              src={heroWidePhoto.image}
              alt={heroWidePhoto.title[lang]}
              className="h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.03]"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />

            {/* 顶部光学参数浮窗 */}
            <div className="absolute top-5 right-5 left-5 flex items-center justify-between gap-3">
              <span className="frosted-dark-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 font-mono text-[10px] tracking-[0.14em] text-white uppercase">
                <Aperture size={13} className="text-[#FB7185]" />
                <span>FEATURED SHOWREEL PLATE</span>
              </span>
              <span className="frosted-dark-pill hidden items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-[10px] tracking-[0.1em] text-white/90 sm:inline-flex">
                <Sparkle size={12} className="text-[#FB7185]" />
                <span>{heroWidePhoto.exif}</span>
              </span>
            </div>

            {/* 底部作品信息 */}
            <div className="absolute right-6 bottom-6 left-6 flex flex-col justify-between gap-3 text-white sm:flex-row sm:items-end">
              <div>
                <p className="font-mono text-[11px] tracking-[0.16em] text-white/75 uppercase">
                  {heroWidePhoto.client[lang]}
                </p>
                <h2 className="mt-1 font-display text-2xl font-bold tracking-tight sm:text-3xl">
                  {heroWidePhoto.title[lang]}
                </h2>
              </div>
              <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-white px-4 py-2 text-[11px] font-semibold text-[#09090B] transition-colors group-hover:bg-[#E11D48] group-hover:text-white">
                <span>{lang === 'zh' ? '进入全屏灯箱' : 'Open Lightbox'}</span>
                <ArrowUpRight size={14} />
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
