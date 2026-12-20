import { useEffect, useState } from 'react'
import { ArrowDownRight, ArrowUpRight, Aperture, Crosshair } from '@phosphor-icons/react'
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
 * 12 栏非对称时尚画册封面（Editorial Cover + Optical Viewfinder Stage）：
 * - 彻底摒弃居中 3D 几何体，以大幅商业摄影视觉与瑞士高反差衬线排版直击视觉总监与摄影师定位
 * - 右侧为交互式光学取景展台，支持 3 幅核心代表作（高定暗房水晶 / 艺术总监人像 / 品牌沙龙空间）即时切换与放大审阅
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
  const [plateIdx, setPlateIdx] = useState(0)

  // 从作品集中挑选 3 张最具张力的封面轮展大片
  const featuredIndices = [0, 1, 2].filter((idx) => idx < photos.length)
  const activePhotoIndex = featuredIndices[plateIdx] ?? 0
  const activePhoto = photos[activePhotoIndex]

  // 切换赛道时自动切换最贴合的首屏封面大片
  useEffect(() => {
    if (track === 'photo') setPlateIdx(0)
    else if (track === 'design') setPlateIdx(featuredIndices.length > 1 ? 1 : 0)
    else setPlateIdx(0)
  }, [track, featuredIndices.length])

  // 轻柔 6.5 秒自动轮换封面大片（无重度 WebGL，零卡顿）
  useEffect(() => {
    if (featuredIndices.length <= 1) return
    const timer = window.setInterval(() => {
      setPlateIdx((prev) => (prev + 1) % featuredIndices.length)
    }, 6500)
    return () => window.clearInterval(timer)
  }, [featuredIndices.length])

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
    { id: 'all', zh: '双栖全览', en: 'Full Monograph' },
    { id: 'photo', zh: '商业摄影', en: 'Photography' },
    { id: 'design', zh: '设计管理', en: 'Design Lead' },
  ]

  return (
    <section className="editorial-paper-bg relative w-full border-b border-[#171513]/14">
      <div className="mx-auto max-w-[1440px] px-5 pt-8 pb-12 sm:px-8 sm:pt-12 sm:pb-16 lg:px-12 lg:pt-14 lg:pb-20">
        {/* 顶栏微注脚：版期、坐标与状态 */}
        <div
          className={`mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-[#171513]/12 pb-3 font-mono text-[10px] tracking-[0.2em] text-[#665E55] uppercase transition-opacity duration-700 ${
            ready ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <span>
            {lang === 'zh'
              ? 'MONOGRAPH VOL. 16 · 设计管理 × 商业影像'
              : 'MONOGRAPH VOL. 16 · DESIGN LEADERSHIP × PHOTOGRAPHY'}
          </span>
          <span className="flex items-center gap-2 text-[#171513]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#B84A27]" />
            {profile.location[lang]}
          </span>
        </div>

        {/* 12 栏非对称杂志封面主体 */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          {/* 左侧 5 栏：高反差衬线刊名、定位、双赛道切换与瑞士细线指标 */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              {/* 移动端可见的双赛道切换条 */}
              <div className="mb-6 flex flex-wrap items-center gap-2 md:hidden">
                {tracks.map((item) => {
                  const active = track === item.id
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onChangeTrack(item.id)}
                      className={`border px-3 py-1.5 font-mono text-[10px] tracking-[0.16em] uppercase transition-colors ${
                        active
                          ? 'border-[#171513] bg-[#171513] text-[#F3EFE7]'
                          : 'border-[#171513]/18 text-[#665E55]'
                      }`}
                    >
                      {lang === 'zh' ? item.zh : item.en}
                    </button>
                  )
                })}
              </div>

              <p className="font-mono text-[11px] tracking-[0.18em] text-[#B84A27] uppercase">
                {roleText}
              </p>

              <h1
                className={`mt-5 font-editorial font-medium leading-[1.12] tracking-[-0.02em] text-[#171513] transition-all duration-700 ${
                  lang === 'zh'
                    ? 'text-[clamp(2.35rem,3.6vw,3.75rem)]'
                    : 'text-[clamp(2.65rem,4.5vw,4.55rem)] leading-[1.03]'
                } ${ready ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}
              >
                <span className="block sm:whitespace-nowrap">{headline1}</span>
                <span className="block italic text-[#B84A27] sm:whitespace-nowrap">
                  {headline2}
                </span>
              </h1>

              <p className="mt-6 max-w-md text-[15px] leading-[1.85] text-[#4A433C]">
                {subtext}
              </p>

              {/* 双行动按钮：锐利建筑矩形按钮（零圆角胶囊） */}
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href={track === 'design' ? '#dossier' : '#darkroom'}
                  className="group inline-flex items-center gap-3 bg-[#171513] px-6 py-3.5 font-mono text-[11px] tracking-[0.18em] text-[#F3EFE7] uppercase transition-colors hover:bg-[#B84A27]"
                >
                  <span>
                    {track === 'design'
                      ? lang === 'zh'
                        ? '查阅设计管理卷宗'
                        : 'Read Design Dossier'
                      : lang === 'zh'
                        ? '步入暗房影像展厅'
                        : 'Enter Darkroom Gallery'}
                  </span>
                  <ArrowDownRight
                    size={15}
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                  />
                </a>

                <a
                  href={track === 'design' ? '#chronicle' : '#dossier'}
                  className="inline-flex items-center gap-2 border border-[#171513]/22 px-5 py-3.5 font-mono text-[11px] tracking-[0.18em] text-[#171513] uppercase transition-colors hover:border-[#171513] hover:bg-[#EAE3D5]"
                >
                  <span>
                    {track === 'design'
                      ? lang === 'zh'
                        ? '十六年履历年表'
                        : '16-Yr Chronicle'
                      : lang === 'zh'
                        ? '设计管理档案'
                        : 'Design Dossier'}
                  </span>
                  <ArrowUpRight size={14} />
                </a>
              </div>
            </div>

            {/* 左下角：瑞士 1px 细线量化凭证网格（纯排版无卡片边框） */}
            <div className="mt-12 grid grid-cols-2 border-t border-[#171513]/15 pt-5">
              {metrics.slice(0, 4).map((m, idx) => (
                <div
                  key={m.id}
                  className={`py-3 ${idx % 2 === 0 ? 'pr-4' : 'border-l border-[#171513]/12 pl-4'} ${
                    idx >= 2 ? 'border-t border-[#171513]/12' : ''
                  }`}
                >
                  <p className="font-editorial text-2xl font-semibold tracking-tight text-[#171513] sm:text-[28px]">
                    {m.value}
                  </p>
                  <p className="mt-1 text-[11px] leading-snug text-[#665E55]">
                    {m.label[lang]}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* 右侧 7 栏：全出血光学取景器摄影舞台 */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div
              onClick={() => activePhoto && onOpenPhoto(activePhotoIndex)}
              data-cursor={lang === 'zh' ? '审阅原片' : 'INSPECT'}
              className="viewfinder-frame editorial-frame-shadow group relative aspect-[4/3] w-full cursor-pointer overflow-hidden bg-[#100F0E] sm:aspect-[16/11] lg:min-h-[540px] lg:flex-1"
            >
              {/* 多图交叉溶解层 */}
              {featuredIndices.map((photoIdx, i) => {
                const item = photos[photoIdx]
                if (!item) return null
                const isActive = i === plateIdx
                return (
                  <img
                    key={item.id}
                    src={item.image}
                    alt={item.title[lang]}
                    className={`absolute inset-0 h-full w-full object-cover transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isActive
                        ? 'scale-100 opacity-100 group-hover:scale-[1.03]'
                        : 'pointer-events-none scale-[1.04] opacity-0'
                    }`}
                  />
                )
              })}

              {/* 暗部渐变底衬保证光学参数绝对可读 */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#100F0E]/85 via-[#100F0E]/30 to-transparent" />

              {/* 顶部光学取景器标尺信息 */}
              <div className="pointer-events-none absolute top-5 right-6 left-6 z-10 flex items-center justify-between font-mono text-[10px] tracking-[0.2em] text-[#F3EFE7]/85 uppercase">
                <span className="inline-flex items-center gap-2 bg-[#100F0E]/55 px-2.5 py-1 backdrop-blur-sm">
                  <Aperture size={12} className="text-[#B84A27]" />
                  PLATE 0{plateIdx + 1} / 0{featuredIndices.length}
                </span>
                <span className="hidden bg-[#100F0E]/55 px-2.5 py-1 backdrop-blur-sm sm:inline-flex sm:items-center sm:gap-1.5">
                  <Crosshair size={12} />
                  {activePhoto?.exif || '100mm Macro · f/8'}
                </span>
              </div>

              {/* 底部作品图注 */}
              {activePhoto && (
                <div className="absolute right-6 bottom-5 left-6 z-10 flex items-end justify-between gap-4 text-[#F3EFE7]">
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.2em] text-[#E6B89C] uppercase">
                      {activePhoto.client[lang]}
                    </p>
                    <p className="mt-1 font-editorial text-xl font-medium tracking-wide sm:text-2xl">
                      {activePhoto.title[lang]}
                    </p>
                  </div>
                  <span className="hidden shrink-0 border border-[#F3EFE7]/35 px-3 py-1 font-mono text-[10px] tracking-[0.16em] uppercase transition-colors group-hover:border-[#B84A27] group-hover:bg-[#B84A27] sm:inline-block">
                    {lang === 'zh' ? '全屏看片' : 'Full Plate'}
                  </span>
                </div>
              )}
            </div>

            {/* 舞台下方：胶片底片索引切换条 */}
            <div className="mt-4 grid grid-cols-3 gap-3 border-t border-[#171513]/14 pt-4">
              {featuredIndices.map((photoIdx, i) => {
                const item = photos[photoIdx]
                if (!item) return null
                const isActive = i === plateIdx
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setPlateIdx(i)}
                    className={`group flex items-center gap-3 border p-2 text-left transition-colors ${
                      isActive
                        ? 'border-[#171513] bg-[#EAE3D5]/90'
                        : 'border-transparent bg-transparent hover:border-[#171513]/18'
                    }`}
                  >
                    <div className="h-11 w-14 shrink-0 overflow-hidden bg-[#100F0E]">
                      <img
                        src={item.image}
                        alt={item.title[lang]}
                        className={`h-full w-full object-cover transition-opacity ${
                          isActive ? 'opacity-100' : 'opacity-65 group-hover:opacity-100'
                        }`}
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="font-mono text-[9px] tracking-[0.18em] text-[#B84A27] uppercase">
                        0{i + 1} · {item.year}
                      </p>
                      <p className="mt-0.5 truncate text-[12px] font-medium text-[#171513]">
                        {item.title[lang]}
                      </p>
                    </div>
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
