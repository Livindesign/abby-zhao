import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Globe } from '@phosphor-icons/react'
import type { Lang, ProfileData, ViewTrack } from '../types/portfolio'

gsap.registerPlugin(ScrollTrigger)

interface NavbarProps {
  profile: ProfileData
  lang: Lang
  track: ViewTrack
  onToggleLang: () => void
  onSecretTrigger: () => void
}

/**
 * 悬浮极简美术馆玻璃导航：
 * 彻底零公开编辑按钮；连点左上角 AZ 标志 5 次（或 #studio / Ctrl+Shift+L）呼出私有身份锁。
 */
export function Navbar({
  profile,
  lang,
  track,
  onToggleLang,
  onSecretTrigger,
}: NavbarProps) {
  const tapCountRef = useRef(0)
  const tapTimerRef = useRef<number | null>(null)
  const progressRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const bar = progressRef.current
    if (!bar) return
    const trigger = ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: (self) => {
        bar.style.transform = `scaleX(${self.progress})`
      },
    })
    return () => trigger.kill()
  }, [])

  const handleBrandClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    tapCountRef.current += 1
    if (tapTimerRef.current) window.clearTimeout(tapTimerRef.current)
    if (tapCountRef.current >= 5) {
      e.preventDefault()
      tapCountRef.current = 0
      onSecretTrigger()
      return
    }
    tapTimerRef.current = window.setTimeout(() => {
      tapCountRef.current = 0
    }, 2200)
  }

  const navItems = [
    ...(track !== 'photo'
      ? [{ href: '#design-works', label: lang === 'zh' ? '设计管理全案' : 'Design Cases' }]
      : []),
    ...(track !== 'design'
      ? [{ href: '#photography', label: lang === 'zh' ? '商业摄影画廊' : 'Photography' }]
      : []),
    { href: '#trajectory', label: lang === 'zh' ? '16 年履历' : 'Trajectory' },
    { href: '#craft', label: lang === 'zh' ? '核心能力' : 'Craft' },
    { href: '#contact', label: lang === 'zh' ? '联系' : 'Contact' },
  ]

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-8 sm:pt-5">
      <div className="pointer-events-auto glass-pill mx-auto flex h-14 max-w-[1180px] items-center justify-between rounded-full border border-[#0C0D10]/10 px-3 sm:px-4">
        <a
          href="#top"
          onClick={handleBrandClick}
          className="group flex items-center gap-2.5 whitespace-nowrap rounded-full pl-1 pr-2 focus:outline-none"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0C0D10] font-mono text-[11px] font-medium tracking-wider text-white transition-colors duration-300 group-hover:bg-[#0A6B5C]">
            {profile.monogram || 'AZ'}
          </span>
          <span className="font-display text-sm font-semibold tracking-tight text-[#0C0D10]">
            {lang === 'zh' ? profile.name.zh : profile.name.en}
          </span>
        </a>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary Navigation">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap text-[13px] font-medium text-[#5C626E] transition-colors duration-200 hover:text-[#0C0D10]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleLang}
            className="inline-flex h-9 items-center gap-1.5 whitespace-nowrap rounded-full border border-[#0C0D10]/12 bg-white/95 px-3.5 text-xs font-medium text-[#0C0D10] transition-colors hover:border-[#0C0D10]/40"
            aria-label="Switch Language"
          >
            <Globe size={14} weight="regular" className="text-[#5C626E]" />
            <span className="font-mono">{lang === 'zh' ? 'EN' : '中文'}</span>
          </button>

          <a
            href="#contact"
            className="hidden h-9 items-center whitespace-nowrap rounded-full bg-[#0C0D10] px-4 text-xs font-medium text-white transition-colors hover:bg-[#0A6B5C] sm:inline-flex"
          >
            {lang === 'zh' ? '预约沟通' : 'Inquire'}
          </a>
        </div>
      </div>

      <div className="mx-auto mt-1.5 max-w-[1120px] px-6">
        <div
          ref={progressRef}
          style={{ transform: 'scaleX(0)' }}
          className="h-[1.5px] origin-left rounded-full bg-[#0A6B5C]/85 will-change-transform"
        />
      </div>
    </header>
  )
}
