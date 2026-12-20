import { useEffect, useRef, useState } from 'react'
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
 * 全宽瑞士编辑部报头（Masthead）：
 * - 彻底摒弃居中悬浮胶囊，改为 1px 细线通栏杂志报头
 * - 隐藏后台暗门保留：连续点击左上角 ABBY ZHAO / AZ 刊头 5 次触发
 */
export function Navbar({
  profile,
  lang,
  track,
  onChangeTrack,
  onToggleLang,
  onSecretTrigger,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false)
  const tapCountRef = useRef(0)
  const tapTimerRef = useRef<number | null>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleMastheadTap = () => {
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

  const navLinks = [
    {
      href: '#darkroom',
      zh: '影像暗房',
      en: 'Exhibition',
      hidden: track === 'design',
    },
    {
      href: '#dossier',
      zh: '设计卷宗',
      en: 'Dossier',
      hidden: track === 'photo',
    },
    { href: '#chronicle', zh: '十六年志', en: 'Chronicle', hidden: false },
    { href: '#colophon', zh: '联络档案', en: 'Colophon', hidden: false },
  ].filter((item) => !item.hidden)

  const tracks: { id: ViewTrack; zh: string; en: string }[] = [
    { id: 'all', zh: '全册', en: 'Index' },
    { id: 'photo', zh: '商业摄影', en: 'Photo' },
    { id: 'design', zh: '设计管理', en: 'Design' },
  ]

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-colors duration-300 ${
        scrolled
          ? 'border-b border-[#171513]/14 bg-[#F3EFE7]/92 backdrop-blur-md'
          : 'border-b border-[#171513]/10 bg-[#F3EFE7]/80 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-12">
        {/* 左侧：杂志刊头与隐藏 5 连击暗门 */}
        <button
          type="button"
          onClick={handleMastheadTap}
          className="group flex items-baseline gap-3 text-left focus:outline-none"
          title={profile.name[lang]}
        >
          <span className="font-editorial text-2xl font-medium tracking-tight text-[#171513] sm:text-[26px]">
            Abby Zhao
          </span>
          <span className="hidden font-mono text-[10px] tracking-[0.22em] text-[#665E55] uppercase sm:inline">
            / {profile.name.zh} · №16
          </span>
        </button>

        {/* 中部：紧凑双赛道模式切换（瑞士细线分段） */}
        <div className="hidden items-center border border-[#171513]/15 bg-[#EAE3D5]/60 p-0.5 md:flex">
          {tracks.map((item) => {
            const active = track === item.id
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onChangeTrack(item.id)}
                className={`px-3.5 py-1 font-mono text-[10px] tracking-[0.16em] uppercase transition-colors ${
                  active
                    ? 'bg-[#171513] text-[#F3EFE7]'
                    : 'text-[#665E55] hover:text-[#171513]'
                }`}
              >
                {lang === 'zh' ? item.zh : item.en}
              </button>
            )
          })}
        </div>

        {/* 右侧：目录锚点 + 语言切换 + 加密联络 */}
        <nav className="flex items-center gap-5 lg:gap-7">
          <div className="hidden items-center gap-6 lg:flex">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="font-mono text-[11px] tracking-[0.14em] text-[#665E55] uppercase transition-colors hover:text-[#B84A27]"
              >
                {lang === 'zh' ? item.zh : item.en}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onToggleLang}
              className="inline-flex items-center gap-1.5 border border-[#171513]/15 px-2.5 py-1.5 font-mono text-[10px] tracking-[0.16em] text-[#171513] uppercase transition-colors hover:border-[#171513] hover:bg-[#171513] hover:text-[#F3EFE7]"
              aria-label="Toggle language"
            >
              <GlobeSimple size={13} />
              <span>{lang === 'zh' ? 'EN' : '中文'}</span>
            </button>

            <a
              href="#colophon"
              className="inline-flex items-center gap-1.5 bg-[#B84A27] px-3 py-1.5 font-mono text-[10px] tracking-[0.16em] text-[#F3EFE7] uppercase transition-colors hover:bg-[#171513]"
            >
              <LockSimple size={12} />
              <span className="hidden sm:inline">
                {lang === 'zh' ? '私密联络' : 'Inquire'}
              </span>
            </a>
          </div>
        </nav>
      </div>
    </header>
  )
}
