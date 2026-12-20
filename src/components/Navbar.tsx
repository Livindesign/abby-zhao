import { useRef } from 'react'
import { GlobeSimple, LockSimple } from '@phosphor-icons/react'
import type { Lang, ProfileData, ViewTrack } from '../types/portfolio'

interface NavbarProps {
  profile: ProfileData
  lang: Lang
  track: ViewTrack
  onChangeTrack: (next: ViewTrack) => void
  onToggleLang: () => void
  onSecretTrigger: () => void
}

/**
 * 极简双角悬空导航（无通栏灰线、无居中长胶囊，极致呼吸空间留给首屏悬浮摄影墙）：
 * - 左上角：光学黑圈 AZ 标识（连续点击 5 次呼出私有 Studio 鉴权暗门）
 * - 右上角：悬浮磨砂模式切换 + 语言 + 加密联络
 */
export function Navbar({
  profile,
  lang,
  track,
  onChangeTrack,
  onToggleLang,
  onSecretTrigger,
}: NavbarProps) {
  const tapCountRef = useRef(0)
  const tapTimerRef = useRef<number | null>(null)

  const handleSecretTap = () => {
    tapCountRef.current += 1
    if (tapTimerRef.current) window.clearTimeout(tapTimerRef.current)
    if (tapCountRef.current >= 5) {
      tapCountRef.current = 0
      onSecretTrigger()
      return
    }
    tapTimerRef.current = window.setTimeout(() => {
      tapCountRef.current = 0
    }, 1400)
  }

  const tracks: { id: ViewTrack; zh: string; en: string }[] = [
    { id: 'all', zh: '双栖全览', en: 'All' },
    { id: 'photo', zh: '商业摄影', en: 'Photo' },
    { id: 'design', zh: '设计管理', en: 'Design' },
  ]

  return (
    <header className="pointer-events-none fixed top-0 right-0 left-0 z-50 px-5 py-4 sm:px-8 lg:px-10">
      <div className="mx-auto flex max-w-[1480px] items-center justify-between gap-3">
        {/* 左上角：极简光学黑圈徽标（5 连击暗门） */}
        <button
          type="button"
          onClick={handleSecretTap}
          title={profile.name[lang]}
          className="frosted-glass pointer-events-auto group flex items-center gap-3 rounded-full border border-[#09090B]/8 py-1.5 pr-4 pl-1.5 transition-transform duration-300 hover:scale-[1.02]"
        >
          <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-[#09090B] font-mono text-[11px] font-semibold tracking-wider text-white">
            {profile.monogram}
            <span className="absolute -right-0.5 -bottom-0.5 h-2.5 w-2.5 rounded-full border-2 border-white bg-[#E11D48]" />
          </span>
          <div className="text-left leading-none">
            <p className="font-display text-[13px] font-bold tracking-tight text-[#09090B]">
              Abby Zhao
            </p>
            <p className="mt-0.5 font-mono text-[9px] tracking-[0.16em] text-[#646770] uppercase">
              {profile.name.zh} · Visual Lead
            </p>
          </div>
        </button>

        {/* 右上角：紧凑磨砂模式切换 + 语言 + 私密联络 */}
        <div className="pointer-events-auto flex items-center gap-2">
          <div className="frosted-glass hidden items-center rounded-full border border-[#09090B]/8 p-1 md:flex">
            {tracks.map((item) => {
              const active = track === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onChangeTrack(item.id)}
                  className={`rounded-full px-3.5 py-1.5 text-[11px] font-semibold tracking-wide transition-all ${
                    active
                      ? 'bg-[#09090B] text-white shadow-sm'
                      : 'text-[#646770] hover:text-[#09090B]'
                  }`}
                >
                  {lang === 'zh' ? item.zh : item.en}
                </button>
              )
            })}
          </div>

          <button
            type="button"
            onClick={onToggleLang}
            aria-label="Toggle language"
            className="frosted-glass inline-flex h-10 items-center gap-1.5 rounded-full border border-[#09090B]/8 px-3.5 font-mono text-[11px] font-medium text-[#09090B] transition-colors hover:bg-[#09090B] hover:text-white"
          >
            <GlobeSimple size={14} />
            <span>{lang === 'zh' ? 'EN' : '中文'}</span>
          </button>

          <a
            href="#secure-footer"
            className="inline-flex h-10 items-center gap-2 rounded-full bg-[#09090B] px-4 text-[11px] font-semibold tracking-wide text-white shadow-lg shadow-black/15 transition-all hover:scale-[1.02] hover:bg-[#E11D48]"
          >
            <LockSimple size={13} />
            <span className="hidden sm:inline">
              {lang === 'zh' ? '私密联络' : 'Contact'}
            </span>
          </a>
        </div>
      </div>
    </header>
  )
}
