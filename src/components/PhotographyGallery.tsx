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
  { id: 'all', zh: '全部作品', en: 'All Works' },
  { id: 'jewelry', zh: '珠宝与水晶静物', en: 'Jewelry & Crystal' },
  { id: 'portrait', zh: '人物 IP 肖像', en: 'IP Portraits' },
  { id: 'event', zh: '大型活动纪实', en: 'Live Events' },
  { id: 'editorial', zh: '品牌视觉定调', en: 'Art Direction' },
]

/**
 * 反向双轨视差摄影胶片流 + 纯白无框呼吸感分类画廊：
 * - 上半段：随页面滚动两排大片反向平滑横移（纯 GPU xPercent，丝滑 120 FPS）
 * - 下半段：支持分类筛选的极净纯白大圆角画廊网格，点击任一作品进入全屏高清灯箱
 */
export function PhotographyGallery({
  photos,
  lang,
  onOpenLightbox,
}: PhotographyGalleryProps) {
  const [activeCat, setActiveCat] = useState<'all' | PhotoCategory>('all')
  const railWrapRef = useRef<HTMLDivElement>(null)
  const topRailRef = useRef<HTMLDivElement>(null)
  const bottomRailRef = useRef<HTMLDivElement>(null)

  const filtered = useMemo(
    () => (activeCat === 'all' ? photos : photos.filter((p) => p.category === activeCat)),
    [photos, activeCat]
  )

  const topRow = useMemo(() => photos.slice(0, 4), [photos])
  const bottomRow = useMemo(
    () => (photos.length > 4 ? photos.slice(4) : photos),
    [photos]
  )

  // 双向视差胶片轨道（纯 GPU transform，滚动体验极酷且丝滑）
  useEffect(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      if (!railWrapRef.current) return
      if (topRailRef.current) {
        gsap.fromTo(
          topRailRef.current,
          { xPercent: 2 },
          {
            xPercent: -12,
            ease: 'none',
            force3D: true,
            scrollTrigger: {
              trigger: railWrapRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        )
      }
      if (bottomRailRef.current) {
        gsap.fromTo(
          bottomRailRef.current,
          { xPercent: -12 },
          {
            xPercent: 2,
            ease: 'none',
            force3D: true,
            scrollTrigger: {
              trigger: railWrapRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        )
      }
    })
    return () => mm.revert()
  }, [photos.length])

  return (
    <section id="kinetic-gallery" className="w-full bg-white py-20 sm:py-28">
      {/* 标题头 */}
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-[#F5F6F8] px-3.5 py-1.5 font-mono text-[10px] font-medium tracking-[0.18em] text-[#09090B] uppercase">
              <Camera size={13} className="text-[#E11D48]" />
              <span>KINETIC OPTICAL GALLERY</span>
            </div>
            <h2 className="mt-4 font-display text-4xl font-bold tracking-[-0.03em] text-[#09090B] sm:text-5xl lg:text-6xl">
              {lang === 'zh' ? '商业摄影光影展厅' : 'Commercial Photography'}
            </h2>
          </div>
          <p className="max-w-md text-[14px] leading-relaxed text-[#646770]">
            {lang === 'zh'
              ? '10,000+ 件 30 家连锁水晶门店高反光珠宝商拍、1,000+ 人次主理人 IP 情绪肖像与 1,000+ 场大型活动即拍即传实录。'
              : '10,000+ reflective jewelry studio shoots across 30 stores, 1,000+ executive IP portraits, and 1,000+ live event fast-turnaround sets.'}
          </p>
        </div>
      </div>

      {/* 反向双轨滚动视差胶片流 */}
      <div ref={railWrapRef} className="mt-12 space-y-5 overflow-hidden py-2">
        {/* 上轨：向左流动 */}
        <div
          ref={topRailRef}
          className="flex w-max gap-5 pl-6 will-change-transform sm:pl-12"
        >
          {topRow.map((item, idx) => (
            <button
              key={`top-${item.id}`}
              type="button"
              onClick={() => onOpenLightbox(photos, idx)}
              data-cursor={lang === 'zh' ? '放大' : 'ZOOM'}
              className="kinetic-card-shadow group relative h-[260px] w-[360px] shrink-0 overflow-hidden rounded-[24px] bg-[#09090B] text-left sm:h-[320px] sm:w-[460px]"
            >
              <img
                src={item.image}
                alt={item.title[lang]}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-106"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-80 transition-opacity group-hover:opacity-95" />
              <div className="absolute right-4 bottom-4 left-4 flex items-end justify-between gap-3 text-white">
                <div className="min-w-0">
                  <p className="truncate font-mono text-[10px] tracking-[0.12em] text-white/75">
                    {item.exif}
                  </p>
                  <p className="mt-0.5 truncate font-display text-base font-semibold">
                    {item.title[lang]}
                  </p>
                </div>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/15 backdrop-blur-md transition-colors group-hover:bg-[#E11D48]">
                  <ArrowsOutSimple size={14} />
                </span>
              </div>
            </button>
          ))}
        </div>

        {/* 下轨：向右流动 */}
        <div
          ref={bottomRailRef}
          className="flex w-max gap-5 pl-6 will-change-transform sm:pl-12"
        >
          {bottomRow.map((item) => {
            const globalIdx = photos.findIndex((p) => p.id === item.id)
            return (
              <button
                key={`bot-${item.id}`}
                type="button"
                onClick={() => onOpenLightbox(photos, globalIdx >= 0 ? globalIdx : 0)}
                data-cursor={lang === 'zh' ? '放大' : 'ZOOM'}
                className="kinetic-card-shadow group relative h-[260px] w-[360px] shrink-0 overflow-hidden rounded-[24px] bg-[#09090B] text-left sm:h-[320px] sm:w-[460px]"
              >
                <img
                  src={item.image}
                  alt={item.title[lang]}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-106"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-80 transition-opacity group-hover:opacity-95" />
                <div className="absolute right-4 bottom-4 left-4 flex items-end justify-between gap-3 text-white">
                  <div className="min-w-0">
                    <p className="truncate font-mono text-[10px] tracking-[0.12em] text-white/75">
                      {item.exif}
                    </p>
                    <p className="mt-0.5 truncate font-display text-base font-semibold">
                      {item.title[lang]}
                    </p>
                  </div>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/15 backdrop-blur-md transition-colors group-hover:bg-[#E11D48]">
                    <ArrowsOutSimple size={14} />
                  </span>
                </div>
              </button>
            )
          })}
        </div>
      </div>

      {/* 按分类逐张审片画廊 */}
      <div className="mx-auto mt-16 max-w-[1400px] px-5 sm:mt-20 sm:px-8 lg:px-12">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#09090B]/8 pb-6">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const active = activeCat === cat.id
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCat(cat.id)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                    active
                      ? 'bg-[#09090B] text-white shadow-md shadow-black/10'
                      : 'bg-[#F5F6F8] text-[#646770] hover:bg-[#EAECEF] hover:text-[#09090B]'
                  }`}
                >
                  {lang === 'zh' ? cat.zh : cat.en}
                </button>
              )
            })}
          </div>
          <span className="font-mono text-[11px] text-[#646770]">
            {String(filtered.length).padStart(2, '0')} PLATES · CLICK TO INSPECT
          </span>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((item, idx) => (
            <figure
              key={item.id}
              onClick={() => onOpenLightbox(filtered, idx)}
              data-cursor={lang === 'zh' ? '审阅' : 'VIEW'}
              className="group cursor-pointer"
            >
              <div className="kinetic-card-shadow relative aspect-[4/5] w-full overflow-hidden rounded-[22px] bg-[#F5F6F8]">
                <img
                  src={item.image}
                  alt={item.title[lang]}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-106"
                />
                <span className="frosted-dark-pill absolute top-3.5 left-3.5 rounded-full px-2.5 py-1 font-mono text-[9px] tracking-[0.12em] text-white uppercase">
                  {item.year}
                </span>
              </div>
              <figcaption className="mt-3.5 px-1">
                <p className="font-mono text-[10px] tracking-[0.08em] text-[#E11D48]">
                  {item.client[lang]}
                </p>
                <h3 className="mt-1 line-clamp-1 font-display text-[15px] font-bold text-[#09090B] transition-colors group-hover:text-[#E11D48]">
                  {item.title[lang]}
                </h3>
                <p className="mt-1 line-clamp-2 text-[12px] leading-relaxed text-[#646770]">
                  {item.caption[lang]}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
