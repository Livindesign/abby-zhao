import { useState } from 'react'
import {
  ArrowUpRight,
  Check,
  Copy,
  GraduationCap,
  Key,
  LockSimple,
  ShieldCheck,
  X,
} from '@phosphor-icons/react'
import type {
  EducationItem,
  EncryptedPrivateVault,
  Lang,
  PrivateContactPayload,
  ProfileData,
  WalkthroughItem,
} from '../types/portfolio'
import { decryptPrivateVault } from '../utils/security'

interface SecureFooterProps {
  profile: ProfileData
  education: EducationItem[]
  walkthroughs: WalkthroughItem[]
  privateVault: EncryptedPrivateVault
  lang: Lang
  updatedAt: string
}

/**
 * 现代纯白页脚 + 超大圆角深黑加密联络卡：
 * - 面试演示清单说明文字严格置于标题正下方
 * - 教育背景专业置于学校名称正下方，右侧年限锁定不换行
 * - 零隐私裸露，联络方式与完整简历通过客户端 AES-256 口令解密
 */
export function SecureFooter({
  profile,
  education,
  walkthroughs,
  privateVault,
  lang,
  updatedAt,
}: SecureFooterProps) {
  const [vaultOpen, setVaultOpen] = useState(false)
  const [passcode, setPasscode] = useState('')
  const [unlocking, setUnlocking] = useState(false)
  const [error, setError] = useState('')
  const [unlockedData, setUnlockedData] = useState<PrivateContactPayload | null>(null)
  const [copiedKey, setCopiedKey] = useState('')

  const handleUnlock = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!privateVault.enabled || !privateVault.ciphertext) {
      setError(
        lang === 'zh'
          ? '站长尚未在后台写入加密联络信息，请通过招聘平台直接联系获取。'
          : 'Encrypted contact vault has not been populated yet.'
      )
      return
    }
    setUnlocking(true)
    setError('')
    try {
      const payload = await decryptPrivateVault(privateVault, passcode.trim())
      setUnlockedData(payload)
    } catch {
      setError(
        lang === 'zh'
          ? '访问口令不正确，请向赵镜本人核对本次沟通专属访问码。'
          : 'Invalid passcode. Please verify with Abby Zhao directly.'
      )
    } finally {
      setUnlocking(false)
    }
  }

  const copyField = (key: string, val: string) => {
    navigator.clipboard.writeText(val).then(() => {
      setCopiedKey(key)
      window.setTimeout(() => setCopiedKey(''), 1800)
    })
  }

  return (
    <footer id="secure-footer" className="w-full bg-white text-[#09090B]">
      {/* 模块一：面试现场可演示清单（说明小字紧贴标题正下方） */}
      <div className="mx-auto max-w-[1380px] px-5 pt-20 pb-16 sm:px-8 lg:px-12">
        <div className="max-w-3xl">
          <p className="font-mono text-[11px] font-medium tracking-[0.18em] text-[#E11D48] uppercase">
            LIVE INTERVIEW WALKTHROUGH
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.025em] text-[#09090B] sm:text-4xl">
            {lang === 'zh'
              ? '面试现场 1:1 可演示素材与原片清单'
              : 'Live Interview & Portfolio Review Materials'}
          </h2>
          <p className="mt-3 text-[13.5px] leading-relaxed text-[#646770]">
            {lang === 'zh'
              ? '因尊重企业保密协议与商业客片版权，完整内部组件源码、未裁剪商业原片与客户全案不在公网裸放；面试交流时可现场屏享以下 4 组完整实录。'
              : 'To respect corporate NDAs and commercial copyrights, full internal Figma libraries and raw studio sets are shared live during interviews.'}
          </p>
        </div>

        <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {walkthroughs.map((wt) => (
            <div
              key={wt.id}
              className="rounded-3xl border border-[#09090B]/8 bg-[#F5F6F8] p-6 transition-all duration-300 hover:border-[#09090B]/20 hover:bg-white hover:shadow-md"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs font-bold text-[#E11D48]">
                  {wt.code}
                </span>
                <span className="rounded-full bg-white px-2.5 py-0.5 font-mono text-[10px] text-[#646770] shadow-2xs">
                  {wt.format[lang]}
                </span>
              </div>
              <h3 className="mt-4 font-display text-[15px] font-bold leading-snug text-[#09090B]">
                {wt.title[lang]}
              </h3>
              <p className="mt-2 text-[12.5px] leading-relaxed text-[#646770]">
                {wt.description[lang]}
              </p>
            </div>
          ))}
        </div>

        {/* 模块二：教育背景（专业在学校下方，右侧年限不换行） */}
        <div className="mt-14 border-t border-[#09090B]/10 pt-10">
          <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-12">
            <div className="flex items-center gap-2.5 md:col-span-4">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F5F6F8] text-[#E11D48]">
                <GraduationCap size={17} />
              </span>
              <span className="font-display text-sm font-bold text-[#09090B]">
                {lang === 'zh' ? '教育背景' : 'Education'}
              </span>
            </div>

            <div className="divide-y divide-[#09090B]/8 md:col-span-8">
              {education.map((edu) => (
                <div
                  key={edu.id}
                  className="flex items-start justify-between gap-6 py-2 first:pt-0"
                >
                  <div className="min-w-0">
                    <p className="font-display text-lg font-bold text-[#09090B]">
                      {edu.school[lang]}
                    </p>
                    <p className="mt-1 text-sm text-[#646770]">
                      {edu.degree[lang]}
                    </p>
                    {edu.note && (
                      <span className="mt-2 inline-block rounded-full bg-[#F5F6F8] px-2.5 py-0.5 font-mono text-[10px] font-medium text-[#E11D48]">
                        {edu.note[lang]}
                      </span>
                    )}
                  </div>
                  <span className="shrink-0 whitespace-nowrap pt-1 font-mono text-xs font-medium text-[#646770]">
                    {edu.period}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 模块三：现代超大圆角深黑联络收尾舞台 */}
        <div className="kinetic-float-shadow relative mt-16 overflow-hidden rounded-[36px] bg-[#09090B] p-8 text-white sm:p-12 lg:p-16">
          <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#E11D48]/18 blur-3xl" />

          <div className="relative z-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.18em] text-[#FB7185] uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-[#E11D48]" />
                <span>{profile.availability[lang]}</span>
              </p>
              <h2 className="mt-4 font-display text-4xl font-bold leading-[1.08] tracking-[-0.03em] text-white sm:text-5xl lg:text-6xl">
                {lang === 'zh' ? '开启下一段视觉与商业合作' : 'Let’s Create Something Iconic.'}
              </h2>
              <p className="mt-4 max-w-xl text-[14px] leading-relaxed text-white/65">
                {lang === 'zh'
                  ? '全站零裸露手机号、个人邮箱及公网简历 PDF。招聘方与品牌合作方可使用专属访问码在浏览器本地解密查看私密联络信息。'
                  : 'Zero public phone numbers, personal emails, or direct PDF links. Recruiters and brand partners may decrypt verified contact info locally via passcode.'}
              </p>
            </div>

            <div className="flex flex-col items-start gap-3.5 lg:col-span-5 lg:items-end">
              <button
                type="button"
                onClick={() => setVaultOpen(true)}
                className="group inline-flex items-center gap-3 rounded-full bg-white px-7 py-4 text-sm font-bold text-[#09090B] transition-all hover:scale-[1.03] hover:bg-[#E11D48] hover:text-white"
              >
                <LockSimple size={16} />
                <span>
                  {lang === 'zh'
                    ? '解锁私密联络与完整简历'
                    : 'Unlock Private Contact & CV'}
                </span>
                <ArrowUpRight
                  size={16}
                  className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </button>
              <p className="flex items-center gap-1.5 font-mono text-[10px] tracking-[0.12em] text-white/50">
                <ShieldCheck size={13} className="text-[#FB7185]" />
                <span>PBKDF2 + AES-256-GCM CLIENT VAULT</span>
              </p>
            </div>
          </div>

          <div className="relative z-10 mt-14 flex flex-col justify-between gap-2 border-t border-white/10 pt-6 font-mono text-[10.5px] text-white/45 sm:flex-row">
            <span>
              © {new Date().getFullYear()} {profile.name.en} ({profile.name.zh}) · All Rights Reserved
            </span>
            <span>
              Updated {updatedAt} · {profile.location[lang]}
            </span>
          </div>
        </div>
      </div>

      {/* AES-256 加密联络保险库弹窗 */}
      {vaultOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[130] flex items-center justify-center bg-black/65 p-4 backdrop-blur-md"
          onClick={() => setVaultOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-3xl border border-[#09090B]/10 bg-white p-7 text-[#09090B] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#09090B]/8 pb-4">
              <div className="flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.14em] text-[#E11D48] uppercase">
                <Key size={15} />
                <span>
                  {lang === 'zh' ? 'AES-256 加密联络保险库' : 'ENCRYPTED CONTACT VAULT'}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setVaultOpen(false)}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F5F6F8] text-[#646770] hover:bg-[#09090B] hover:text-white"
              >
                <X size={15} />
              </button>
            </div>

            {!unlockedData ? (
              <form onSubmit={handleUnlock} className="mt-5 space-y-4">
                <p className="text-[13px] leading-relaxed text-[#52555E]">
                  {privateVault.hint?.[lang] ||
                    (lang === 'zh'
                      ? '请输入向赵镜本人获取的面试或合作专属访问口令：'
                      : 'Enter the interview passcode provided by Abby Zhao:')}
                </p>

                <input
                  type="password"
                  value={passcode}
                  onChange={(e) => setPasscode(e.target.value)}
                  placeholder={lang === 'zh' ? '输入专属访问码' : 'Enter passcode'}
                  className="w-full rounded-xl border border-[#09090B]/15 bg-[#F5F6F8] px-4 py-3 font-mono text-sm text-[#09090B] focus:border-[#09090B] focus:bg-white focus:outline-none"
                  autoFocus
                />

                {error && <p className="text-xs font-medium text-[#E11D48]">{error}</p>}

                <button
                  type="submit"
                  disabled={unlocking || !passcode.trim()}
                  className="w-full rounded-full bg-[#09090B] py-3.5 text-xs font-semibold tracking-wider text-white uppercase transition-colors hover:bg-[#E11D48] disabled:opacity-40"
                >
                  {unlocking
                    ? lang === 'zh'
                      ? '正在本地解密...'
                      : 'DECRYPTING...'
                    : lang === 'zh'
                      ? '客户端解密查看'
                      : 'UNLOCK CREDENTIALS'}
                </button>
              </form>
            ) : (
              <div className="mt-5 space-y-3">
                <p className="font-mono text-[10px] font-semibold tracking-[0.14em] text-[#E11D48] uppercase">
                  {lang === 'zh' ? '解密成功 · 仅限本次沟通使用' : 'VAULT UNLOCKED'}
                </p>

                {[
                  { key: 'email', label: 'Email', val: unlockedData.email },
                  { key: 'phone', label: 'Phone', val: unlockedData.phone },
                  { key: 'wechat', label: 'WeChat', val: unlockedData.wechat },
                ]
                  .filter((f) => f.val)
                  .map((field) => (
                    <div
                      key={field.key}
                      className="flex items-center justify-between rounded-2xl border border-[#09090B]/8 bg-[#F5F6F8] px-4 py-2.5"
                    >
                      <div>
                        <p className="font-mono text-[9px] tracking-[0.14em] text-[#646770] uppercase">
                          {field.label}
                        </p>
                        <p className="mt-0.5 font-mono text-xs font-medium text-[#09090B]">
                          {field.val}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => copyField(field.key, field.val)}
                        className="p-1.5 text-[#646770] hover:text-[#E11D48]"
                      >
                        {copiedKey === field.key ? (
                          <Check size={14} className="text-[#E11D48]" />
                        ) : (
                          <Copy size={14} />
                        )}
                      </button>
                    </div>
                  ))}

                {unlockedData.resumeUrl && (
                  <a
                    href={unlockedData.resumeUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-2 flex w-full items-center justify-center gap-2 rounded-full bg-[#09090B] py-3 text-xs font-semibold text-white hover:bg-[#E11D48]"
                  >
                    <span>{lang === 'zh' ? '下载完整版简历' : 'Download Full CV'}</span>
                    <ArrowUpRight size={14} />
                  </a>
                )}

                {unlockedData.note && (
                  <p className="pt-1 text-xs text-[#646770]">{unlockedData.note}</p>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </footer>
  )
}
