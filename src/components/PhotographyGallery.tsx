import { useMemo, useState } from 'react'
import { Aperture, ArrowsOutSimple } from '@phosphor-icons/react'
import type { Lang, PhotoCategory, PhotoWorkItem } from '../types/portfolio'

interface PhotographyGalleryProps {
  photos: PhotoWorkItem[]
  lang: Lang
  onOpenLightbox: (list: PhotoWorkItem[], index: number) => void
}

const CATEGORIES: { id: 'all' | PhotoCategory; zh: string; en: string }[] = [
  { id: 'all', zh: '全部作品', en: 'All Frames' },
  { id: 'jewelry', zh: '珠宝水晶静物', en: 'Jewelry Macro' },
  { id: 'portrait', zh: '人物 IP 肖像', en: 'IP Portraits' },
  { id: 'event', zh: '大型活动纪实', en: 'Live Events' },
  { id: 'editorial', zh: '品牌与空间美学', en: 'Editorial' },
]

/**
 * 纯白极简美术馆商业摄影画廊：
 * - 非对称杂志 Lookbook 网格排布，保护每一幅摄影作品的原始构图完整性（无遮挡水印）；
 * - 支持分类筛选 + 光学 EXIF 标注 + 点击呼出全屏纯白灯箱赏片。
 */
export function PhotographyGallery({
  photos,
  lang,
  onOpenLightbox,
}: PhotographyGalleryProps) {
  const [filter, setFilter] = useState<'all' | PhotoCategory>('all')

  const filtered = useMemo(() => {
    if (filter === 'all') return photos
    return photos.filter((p) => p.category === filter)
  }, [photos, filter])

  return (
    <section
      id="photography"
      className="relative border-t border-[#0C0D10]/10 bg-white py-24 sm:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        {/* 画廊头部与分类筛选 */}
        <div className="mb-14 flex flex-col justify-between gap-6 border-b border-[#0C0D10]/10 pb-8 lg:flex-row lg:items-end">
          <div>
            <div className="flex items-center gap-2 font-mono text-xs text-[#0A6B5C]">
              <Aperture size={15} weight="regular" />
              <span>COMMERCIAL PHOTOGRAPHY EXHIBITION</span>
            </div>
            <h2
              className="mt-2 font-display font-semibold tracking-[-0.04em] text-[#0C0D10]"
              style={{ fontSize: 'clamp(2.2rem, 4.3vw, 3.9rem)', lineHeight: 1.04 }}
            >
              {lang === 'zh' ? '商业摄影美术馆' : 'Photography Gallery'}
            </h2>
            <p className="mt-3 max-w-[56ch] text-sm leading-relaxed text-[#5C626E]">
              {lang === 'zh'
                ? '涵盖高反光珠宝水晶棚拍、个人品牌 IP 肖像与大型活动即拍即传；点击任意画幅进入全屏灯箱赏片，支持键盘左右切换。'
                : 'Curated commercial jewelry macro, executive portraits, and live event documentary frames. Select any plate to view in full-screen lightbox.'}
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {CATEGORIES.map((cat) => {
              const active = filter === cat.id
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setFilter(cat.id)}
                  className={`whitespace-nowrap rounded-full px-4 py-2 text-xs font-medium transition-colors ${
                    active
                      ? 'bg-[#0C0D10] text-white'
                      : 'border border-[#0C0D10]/12 bg-[#F9FAFB] text-[#5C626E] hover:border-[#0A6B5C] hover:text-[#0A6B5C]'
                  }`}
                >
                  {lang === 'zh' ? cat.zh : cat.en}
                </button>
              )
            })}
          </div>
        </div>

        {/* 非对称美术馆摄影网格（根据横竖构图自然错落） */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-9">
          {filtered.map((photo, idx) => {
            // 横构图占 7 列，竖构图占 5 列，自然形成高定画册韵律
            const colSpan =
              photo.aspect === 'portrait' ? 'md:col-span-5' : 'md:col-span-7'

            return (
              <figure
                key={photo.id}
                onClick={() => onOpenLightbox(filtered, idx)}
                data-cursor-label={lang === 'zh' ? '全屏赏片' : 'VIEW PLATE'}
                className={`group cursor-pointer ${colSpan}`}
              >
                <div className="relative overflow-hidden rounded-[20px] border border-[#0C0D10]/8 bg-[#F4F6F6] shadow-[0_14px_40px_-24px_rgba(12,13,16,0.16)]">
                  <div
                    className={`w-full overflow-hidden ${
                      photo.aspect === 'portrait' ? 'aspect-[4/5]' : 'aspect-[16/10]'
                    }`}
                  >
                    <img
                      src={photo.image}
                      alt={lang === 'zh' ? photo.title.zh : photo.title.en}
                      className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.035] will-change-transform"
                    />
                  </div>

                  {/* 极低调右上角展开提示（仅悬停显示，绝不打扰日常看片） */}
                  <span className="pointer-events-none absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/92 text-[#0C0D10] opacity-0 shadow-sm transition-opacity duration-300 group-hover:opacity-100">
                    <ArrowsOutSimple size={15} />
                  </span>
                </div>

                {/* 博物馆展签式底部铭牌 */}
                <figcaption className="mt-4 flex flex-wrap items-baseline justify-between gap-2 px-1">
                  <div>
                    <h3 className="font-display text-base font-semibold tracking-tight text-[#0C0D10]">
                      {lang === 'zh' ? photo.title.zh : photo.title.en}
                    </h3>
                    <p className="mt-0.5 text-xs text-[#5C626E]">
                      {lang === 'zh' ? photo.client.zh : photo.client.en}
                    </p>
                  </div>
                  <span className="font-mono text-[11px] text-[#0A6B5C]">
                    {photo.exif}
                  </span>
                </figcaption>
              </figure>
            )
          })}
        </div>
      </div>
    </section>
  )
}
