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
 * 出版物版权页与私密联络档案（Archival Colophon）：
 * - 面试演示清单说明文字严格置于标题正下方
 * - 教育背景专业置于学校名称下方，右侧年限锁定不换行
 * - 零隐私泄漏：联系方式与完整简历需通过客户端 AES-256 招聘口令解密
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
    <footer id="colophon" className="w-full bg-[#F3EFE7] text-[#171513]">
      {/* 模块一：面试现场 1:1 可演示素材清单（说明紧贴标题正下方） */}
      <div className="mx-auto max-w-[1440px] border-b border-[#171513]/14 px-5 py-20 sm:px-8 lg:px-12">
        <div className="max-w-3xl">
          <p className="font-mono text-[10px] tracking-[0.26em] text-[#B84A27] uppercase">
            LIVE PORTFOLIO REVIEW · 面试现场可演示清单
          </p>
          <h2 className="mt-3 font-editorial text-3xl font-normal tracking-tight text-[#171513] sm:text-4xl">
            {lang === 'zh'
              ? '面试现场 1:1 可演示素材与原片清单'
              : 'Live Interview & Portfolio Review Materials'}
          </h2>
          <p className="mt-3 text-[13.5px] leading-relaxed text-[#5C544B]">
            {lang === 'zh'
              ? '因尊重企业保密协议与商业客片版权，完整内部组件源码、未裁剪商业原片与客户全案不在公网裸放；面试或业务沟通时可现场屏享以下 4 组完整实录。'
              : 'To respect corporate NDAs and commercial client copyrights, full internal Figma systems and raw studio sets are presented live during interviews.'}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 border-t border-l border-[#171513]/14 sm:grid-cols-2 lg:grid-cols-4">
          {walkthroughs.map((wt) => (
            <div
              key={wt.id}
              className="flex flex-col justify-between border-r border-b border-[#171513]/14 bg-[#F3EFE7] p-6 transition-colors hover:bg-[#EAE3D5]/65"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-editorial text-2xl italic text-[#B84A27]">
                    {wt.code}
                  </span>
                  <span className="border border-[#171513]/14 px-2 py-0.5 font-mono text-[10px] text-[#5C544B]">
                    {wt.format[lang]}
                  </span>
                </div>
                <h3 className="mt-4 text-[15px] font-semibold leading-snug text-[#171513]">
                  {wt.title[lang]}
                </h3>
                <p className="mt-2.5 text-[12.5px] leading-[1.75] text-[#5C544B]">
                  {wt.description[lang]}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 模块二：教育背景（专业在学校正下方，右侧年限锁定不换行） */}
      <div className="mx-auto max-w-[1440px] border-b border-[#171513]/14 px-5 py-12 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-12">
          <div className="flex items-center gap-2.5 md:col-span-4">
            <GraduationCap size={18} className="text-[#B84A27]" />
            <span className="font-mono text-[11px] tracking-[0.22em] text-[#171513] uppercase">
              {lang === 'zh' ? '教育背景 · EDUCATION' : 'EDUCATION'}
            </span>
          </div>

          <div className="divide-y divide-[#171513]/12 md:col-span-8">
            {education.map((edu) => (
              <div
                key={edu.id}
                className="flex items-start justify-between gap-6 py-2 first:pt-0"
              >
                <div className="min-w-0">
                  <p className="font-editorial text-2xl font-medium text-[#171513]">
                    {edu.school[lang]}
                  </p>
                  <p className="mt-1 text-[13.5px] text-[#5C544B]">
                    {edu.degree[lang]}
                  </p>
                  {edu.note && (
                    <p className="mt-1 font-mono text-[10px] text-[#B84A27]">
                      {edu.note[lang]}
                    </p>
                  )}
                </div>
                <span className="shrink-0 whitespace-nowrap pt-1 font-mono text-[12px] tracking-[0.12em] text-[#5C544B]">
                  {edu.period}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 模块三：暗房版权尾页（深炭黑收尾 + 加密联络保险库） */}
      <div className="bg-[#100F0E] text-[#F3EFE7]">
        <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 sm:py-24 lg:px-12">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="font-mono text-[10px] tracking-[0.28em] text-[#B84A27] uppercase">
                {profile.availability[lang]}
              </p>
              <p className="mt-4 font-editorial text-5xl leading-none font-normal tracking-tight text-[#F3EFE7] sm:text-7xl lg:text-[84px]">
                Abby Zhao
                <span className="ml-4 font-editorial text-3xl italic text-[#B84A27] sm:text-5xl">
                  赵镜
                </span>
              </p>
              <p className="mt-5 max-w-xl text-[14px] leading-[1.85] text-[#A39B91]">
                {lang === 'zh'
                  ? '为保护个人隐私，公网页面不裸放手机号、个人邮箱或直链简历 PDF。招聘方与商业合作方可通过专属口令解密私密联络档案。'
                  : 'To safeguard personal privacy, no direct phone, email, or public PDF resume is exposed. Recruiters and clients may unlock verified contact credentials with an interview passcode.'}
              </p>
            </div>

            <div className="flex flex-col items-start gap-4 lg:col-span-5 lg:items-end">
              <button
                type="button"
                onClick={() => setVaultOpen(true)}
                className="group inline-flex items-center gap-3 bg-[#B84A27] px-7 py-4 font-mono text-[11px] tracking-[0.2em] text-[#F3EFE7] uppercase transition-colors hover:bg-[#F3EFE7] hover:text-[#100F0E]"
              >
                <LockSimple size={15} />
                <span>
                  {lang === 'zh'
                    ? '解锁私密联络与完整简历'
                    : 'Unlock Private Contact & CV'}
                </span>
                <ArrowUpRight
                  size={15}
                  className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </button>

              <p className="flex items-center gap-2 font-mono text-[10px] tracking-[0.14em] text-[#8E867C]">
                <ShieldCheck size={13} className="text-[#B84A27]" />
                <span>CLIENT-SIDE AES-256-GCM VAULT · ZERO PUBLIC LEAKS</span>
              </p>
            </div>
          </div>

          <div className="mt-16 flex flex-col justify-between gap-3 border-t border-[#F3EFE7]/12 pt-6 font-mono text-[10px] tracking-[0.16em] text-[#8E867C] uppercase sm:flex-row">
            <span>
              © {new Date().getFullYear()} {profile.name.en} ({profile.name.zh}) · ALL RIGHTS RESERVED
            </span>
            <span>
              UPDATED {updatedAt} · {profile.location[lang]}
            </span>
          </div>
        </div>
      </div>

      {/* AES-256 加密联络保险库弹窗 */}
      {vaultOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[130] flex items-center justify-center bg-[#100F0E]/75 p-4 backdrop-blur-sm"
          onClick={() => setVaultOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md border border-[#171513]/20 bg-[#F3EFE7] p-7 text-[#171513] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#171513]/12 pb-4">
              <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.18em] text-[#B84A27] uppercase">
                <Key size={15} />
                <span>
                  {lang === 'zh' ? 'AES-256 招聘加密保险库' : 'ENCRYPTED CONTACT VAULT'}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setVaultOpen(false)}
                className="p-1 text-[#665E55] hover:text-[#171513]"
              >
                <X size={16} />
              </button>
            </div>

            {!unlockedData ? (
              <form onSubmit={handleUnlock} className="mt-6 space-y-4">
                <p className="text-[13px] leading-relaxed text-[#4A433C]">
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
                  className="w-full border border-[#171513]/22 bg-[#FFFFFF] px-4 py-3 font-mono text-sm text-[#171513] focus:border-[#B84A27] focus:outline-none"
                  autoFocus
                />

                {error && (
                  <p className="font-mono text-[11px] text-[#B84A27]">{error}</p>
                )}

                <button
                  type="submit"
                  disabled={unlocking || !passcode.trim()}
                  className="w-full bg-[#171513] py-3 font-mono text-[11px] tracking-[0.2em] text-[#F3EFE7] uppercase transition-colors hover:bg-[#B84A27] disabled:opacity-40"
                >
                  {unlocking
                    ? lang === 'zh'
                      ? '正在解密...'
                      : 'DECRYPTING...'
                    : lang === 'zh'
                      ? '客户端解密查看'
                      : 'UNLOCK CREDENTIALS'}
                </button>
              </form>
            ) : (
              <div className="mt-6 space-y-3">
                <p className="font-mono text-[10px] tracking-[0.18em] text-[#B84A27] uppercase">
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
                      className="flex items-center justify-between border border-[#171513]/14 bg-[#FFFFFF] px-4 py-2.5"
                    >
                      <div>
                        <p className="font-mono text-[9px] tracking-[0.16em] text-[#665E55] uppercase">
                          {field.label}
                        </p>
                        <p className="mt-0.5 font-mono text-xs text-[#171513]">
                          {field.val}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => copyField(field.key, field.val)}
                        className="p-1.5 text-[#665E55] hover:text-[#B84A27]"
                      >
                        {copiedKey === field.key ? (
                          <Check size={14} className="text-[#B84A27]" />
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
                    className="mt-2 flex w-full items-center justify-center gap-2 bg-[#171513] py-3 font-mono text-[11px] tracking-[0.18em] text-[#F3EFE7] uppercase hover:bg-[#B84A27]"
                  >
                    <span>{lang === 'zh' ? '下载完整版简历' : 'Download Full CV'}</span>
                    <ArrowUpRight size={14} />
                  </a>
                )}

                {unlockedData.note && (
                  <p className="pt-2 text-[12px] text-[#5C544B]">{unlockedData.note}</p>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </footer>
  )
}
