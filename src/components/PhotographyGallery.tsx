import { useEffect, useMemo, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ArrowsOutSimple, Camera } from '@phosphor-icons/react'
import type { Lang, PhotoCategory, PhotoWorkItem } from '../types/portfolio'

interface PhotographyGalleryProps {
  photos: PhotoWorkItem[]
  lang: Lang
  onOpenLightbox: (list: PhotoWorkItem[], index: number) => void
}

const CATEGORIES: { id: 'all' | PhotoCategory; zh: string; en: string }[] = [
  { id: 'all', zh: '全部底片', en: 'All Plates' },
  { id: 'jewelry', zh: '珠宝与水晶静物', en: 'Jewelry & Crystal' },
  { id: 'portrait', zh: '人物 IP 肖像', en: 'Editorial Portraits' },
  { id: 'event', zh: '活动空间纪实', en: 'Live & Spaces' },
  { id: 'editorial', zh: '品牌视觉定调', en: 'Art Direction' },
]

/**
 * 摄影暗房展厅（Darkroom Exhibition · #100F0E）：
 * - 以深暖暗房黑幕衬托珠宝高光折射与人物肤色层次，与上下暖象牙白形成美术馆空间切换
 * - 左右两列错落排版 + 极轻 GPU y 视差（120 FPS 丝滑）+ Gallery Focus Spotlight 聚焦退暗
 */
export function PhotographyGallery({
  photos,
  lang,
  onOpenLightbox,
}: PhotographyGalleryProps) {
  const [activeCat, setActiveCat] = useState<'all' | PhotoCategory>('all')
  const sectionRef = useRef<HTMLElement>(null)
  const rightColRef = useRef<HTMLDivElement>(null)

  const filtered = useMemo(
    () => (activeCat === 'all' ? photos : photos.filter((p) => p.category === activeCat)),
    [photos, activeCat]
  )

  const leftCol = useMemo(
    () => filtered.map((item, idx) => ({ item, idx })).filter((_, i) => i % 2 === 0),
    [filtered]
  )
  const rightCol = useMemo(
    () => filtered.map((item, idx) => ({ item, idx })).filter((_, i) => i % 2 === 1),
    [filtered]
  )

  // 纯 GPU transform 轻度右列视差：无任何布局重排，保持 120 FPS
  useEffect(() => {
    const mm = gsap.matchMedia()
    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      if (!sectionRef.current || !rightColRef.current) return
      gsap.fromTo(
        rightColRef.current,
        { y: 42 },
        {
          y: -28,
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
    })
    return () => mm.revert()
  }, [activeCat, filtered.length])

  return (
    <section
      id="darkroom"
      ref={sectionRef}
      className="darkroom-stage-bg relative w-full py-20 text-[#F3EFE7] sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* 暗房展厅头部 */}
        <div className="hairline-dark-b flex flex-col justify-between gap-8 pb-10 lg:flex-row lg:items-end">
          <div>
            <div className="flex items-center gap-2.5 font-mono text-[10px] tracking-[0.28em] text-[#B84A27] uppercase">
              <Camera size={14} />
              <span>
                {lang === 'zh'
                  ? 'ROOM 01 · DARKROOM EXHIBITION'
                  : 'ROOM 01 · DARKROOM EXHIBITION'}
              </span>
            </div>
            <h2 className="mt-4 font-editorial text-4xl font-normal tracking-tight text-[#F3EFE7] sm:text-5xl lg:text-6xl">
              {lang === 'zh' ? '商业摄影与光影展厅' : 'Commercial Photography'}
              <span className="ml-3 font-editorial text-3xl italic text-[#B84A27] sm:text-4xl">
                ({String(filtered.length).padStart(2, '0')})
              </span>
            </h2>
            <p className="mt-4 max-w-2xl text-[14px] leading-relaxed text-[#B6AEA4]">
              {lang === 'zh'
                ? '涵盖 30 家连锁水晶门店高反光珠宝静物、千人主理人自然光情绪肖像与大型活动即拍即传实录。点击任意底片进入暗房全屏高清灯箱。'
                : 'Selected studio jewelry shoots across 30 stores, natural-light executive portraits, and live event coverages. Select any plate to inspect in the darkroom lightbox.'}
            </p>
          </div>

          {/* 暗房胶片分类条 */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const active = activeCat === cat.id
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCat(cat.id)}
                  className={`border px-3.5 py-2 font-mono text-[10px] tracking-[0.16em] uppercase transition-colors ${
                    active
                      ? 'border-[#B84A27] bg-[#B84A27] text-[#F3EFE7]'
                      : 'border-[#F3EFE7]/16 bg-transparent text-[#B6AEA4] hover:border-[#F3EFE7]/45 hover:text-[#F3EFE7]'
                  }`}
                >
                  {lang === 'zh' ? cat.zh : cat.en}
                </button>
              )
            })}
          </div>
        </div>

        {/* 非对称错落双列画廊（带聚光聚焦效果） */}
        <div className="gallery-spotlight-grid mt-14 grid grid-cols-1 gap-x-10 gap-y-16 lg:grid-cols-12 lg:gap-x-14">
          {/* 左列：7 栏宽幅策展流 */}
          <div className="space-y-16 lg:col-span-7 lg:space-y-24">
            {leftCol.map(({ item, idx }) => (
              <PhotoPlateCard
                key={item.id}
                item={item}
                plateNumber={idx + 1}
                lang={lang}
                onClick={() => onOpenLightbox(filtered, idx)}
              />
            ))}
          </div>

          {/* 右列：5 栏错落视差流（顶部下沉制造美术馆节奏） */}
          <div
            ref={rightColRef}
            className="space-y-16 lg:col-span-5 lg:mt-20 lg:space-y-24"
          >
            {rightCol.map(({ item, idx }) => (
              <PhotoPlateCard
                key={item.id}
                item={item}
                plateNumber={idx + 1}
                lang={lang}
                onClick={() => onOpenLightbox(filtered, idx)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

interface PhotoPlateCardProps {
  item: PhotoWorkItem
  plateNumber: number
  lang: Lang
  onClick: () => void
}

function PhotoPlateCard({ item, plateNumber, lang, onClick }: PhotoPlateCardProps) {
  const aspectClass =
    item.aspect === 'portrait' ? 'aspect-[3/4]' : 'aspect-[16/11]'

  return (
    <figure
      onClick={onClick}
      data-cursor={lang === 'zh' ? '放大审阅' : 'EXPAND'}
      className="gallery-plate group cursor-pointer"
    >
      {/* 顶部底片编号栏 */}
      <div className="mb-3 flex items-center justify-between gap-4 font-mono text-[10px] tracking-[0.2em] text-[#8E867C] uppercase">
        <span className="shrink-0 whitespace-nowrap">
          PLATE {String(plateNumber).padStart(2, '0')} · {item.year}
        </span>
        <span className="min-w-0 truncate text-right">{item.exif}</span>
      </div>

      {/* 摄影画面容器 */}
      <div
        className={`relative w-full overflow-hidden bg-[#191715] ${aspectClass}`}
      >
        <img
          src={item.image}
          alt={item.title[lang]}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.035]"
        />
        <div className="pointer-events-none absolute top-4 right-4 flex h-9 w-9 items-center justify-center bg-[#100F0E]/70 text-[#F3EFE7] opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
          <ArrowsOutSimple size={16} />
        </div>
      </div>

      {/* 底部美术馆展签 */}
      <figcaption className="mt-4 flex flex-col justify-between gap-2 border-t border-[#F3EFE7]/12 pt-4 sm:flex-row sm:items-baseline">
        <div>
          <h3 className="font-editorial text-2xl font-normal tracking-wide text-[#F3EFE7] transition-colors group-hover:text-[#E6B89C]">
            {item.title[lang]}
          </h3>
          <p className="mt-1.5 max-w-xl text-[13px] leading-relaxed text-[#A39B91]">
            {item.caption[lang]}
          </p>
        </div>
        <span className="shrink-0 font-mono text-[10px] tracking-[0.16em] text-[#B84A27] uppercase">
          {item.client[lang]}
        </span>
      </figcaption>
    </figure>
  )
}
