import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import {
  Check,
  Copy,
  DownloadSimple,
  GraduationCap,
  LockSimple,
  ShieldCheck,
  WarningCircle,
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
import { MagneticButton } from './MagneticButton'

interface SecureFooterProps {
  profile: ProfileData
  education: EducationItem[]
  walkthroughs: WalkthroughItem[]
  privateVault: EncryptedPrivateVault
  lang: Lang
  updatedAt: string
}

/**
 * 零隐私泄露页脚：
 * - 演示清单说明置于标题正下方垂直堆叠；
 * - 教育背景专业置于学校正下方，右侧年限不折行；
 * - 私人手机/邮箱/完整简历 PDF 仅通过 AES-256 面试码加密保险箱定向解密。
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
  const [vaultError, setVaultError] = useState('')
  const [decrypted, setDecrypted] = useState<PrivateContactPayload | null>(null)
  const [copiedKey, setCopiedKey] = useState<string | null>(null)

  const handleDecrypt = async (e: React.FormEvent) => {
    e.preventDefault()
    setVaultError('')
    setUnlocking(true)
    try {
      const data = await decryptPrivateVault(privateVault, passcode)
      setDecrypted(data)
    } catch {
      setVaultError(
        lang === 'zh'
          ? '访问码无效，请向赵镜确认最新面试口令'
          : 'Invalid passcode. Please confirm with Abby Zhao.'
      )
    } finally {
      setUnlocking(false)
    }
  }

  const copyText = async (val: string, key: string) => {
    try {
      await navigator.clipboard.writeText(val)
      setCopiedKey(key)
      setTimeout(() => setCopiedKey(null), 1800)
    } catch {
      // 忽略剪贴板异常
    }
  }

  return (
    <footer
      id="contact"
      className="relative border-t border-[#0C0D10]/10 bg-[#F9FAFB] pt-20 pb-12 sm:pt-28"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        {/* 面试与合作现场 1:1 可审阅素材清单（副文稳落于标题下方） */}
        {walkthroughs.length > 0 && (
          <div className="mb-20 border-b border-[#0C0D10]/10 pb-16">
            <div className="mb-8 max-w-2xl">
              <div className="font-mono text-xs text-[#0A6B5C]">
                PRIVATE WALKTHROUGH &amp; LOOKBOOK
              </div>
              <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#0C0D10] sm:text-3xl">
                {lang === 'zh' ? '面试与合作现场 1:1 可演示清单' : 'Available for Live Walkthrough'}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#5C626E]">
                {lang === 'zh'
                  ? '因尊重企业合规与客户肖像版权，未脱敏内部项目及客片原图不在公网裸放；交流面试时可现场展示以下 4 份完整实录。'
                  : 'To respect client privacy and enterprise NDAs, full decks and raw lookbooks are shared live during interviews.'}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {walkthroughs.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col justify-between rounded-2xl border border-[#0C0D10]/10 bg-white p-5 transition-colors hover:border-[#0A6B5C]/40"
                >
                  <div>
                    <div className="flex items-center justify-between font-mono text-[11px]">
                      <span className="font-semibold text-[#0A6B5C]">{item.code}</span>
                      <span className="rounded-md bg-[#F9FAFB] px-2 py-0.5 text-[#5C626E] ring-1 ring-[#0C0D10]/8">
                        {lang === 'zh' ? item.format.zh : item.format.en}
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-[15px] font-semibold leading-snug text-[#0C0D10]">
                      {lang === 'zh' ? item.title.zh : item.title.en}
                    </h3>
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-[#5C626E]">
                    {lang === 'zh' ? item.description.zh : item.description.en}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 教育背景（专业在学校正下方，右侧年限不折行） */}
        <div className="mb-20 grid grid-cols-1 gap-8 border-b border-[#0C0D10]/10 pb-14 lg:grid-cols-12">
          <div className="flex items-center gap-2.5 lg:col-span-4 lg:items-start">
            <GraduationCap size={20} weight="regular" className="text-[#0A6B5C]" />
            <h2 className="font-display text-lg font-semibold text-[#0C0D10]">
              {lang === 'zh' ? '教育背景' : 'Education'}
            </h2>
          </div>

          <div className="divide-y divide-[#0C0D10]/8 lg:col-span-8">
            {education.map((edu) => (
              <div
                key={edu.id}
                className="flex flex-col justify-between gap-2 py-5 first:pt-0 last:pb-0 sm:flex-row sm:items-start sm:gap-6"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-display text-base font-semibold text-[#0C0D10]">
                      {lang === 'zh' ? edu.school.zh : edu.school.en}
                    </span>
                    {edu.note && (
                      <span className="inline-block rounded-md bg-[#0A6B5C]/10 px-2 py-0.5 font-mono text-[11px] font-medium text-[#0A6B5C]">
                        {lang === 'zh' ? edu.note.zh : edu.note.en}
                      </span>
                    )}
                  </div>
                  <div className="mt-1.5 text-sm text-[#5C626E]">
                    {lang === 'zh' ? edu.degree.zh : edu.degree.en}
                  </div>
                </div>
                <span className="shrink-0 whitespace-nowrap font-mono text-xs text-[#5C626E] tabular-nums sm:pt-1">
                  {edu.period}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* 超大高对比度邀约收尾 */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h2
              className="font-display font-semibold tracking-[-0.042em] text-[#0C0D10]"
              style={{ fontSize: 'clamp(2.3rem, 5vw, 4.6rem)', lineHeight: 1.04 }}
            >
              {lang === 'zh'
                ? '期待与你共创高辨识度的品牌与影像。'
                : 'Let’s craft enduring brands & imagery.'}
            </h2>
            <p className="mt-5 max-w-[54ch] text-[15px] leading-relaxed text-[#5C626E]">
              {lang === 'zh'
                ? '支持设计管理全远程（UTC+8）与杭州本地深度合作，同时开放杭州珠宝静物、人物 IP 与品牌活动商业摄影邀约。私人联系方式与完整作品集 PDF 仅凭面试访问码定向解密。'
                : 'Available for remote design leadership (UTC+8), Hangzhou onsite roles, and commercial photography commissions. Direct contact & full PDF portfolio are protected behind an interview passcode.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3.5 lg:col-span-5 lg:justify-end">
            <MagneticButton
              onClick={() => {
                setVaultOpen(true)
                setVaultError('')
              }}
              className="inline-flex h-12 items-center gap-2.5 whitespace-nowrap rounded-full bg-[#0C0D10] px-7 text-sm font-medium text-white transition-colors hover:bg-[#0A6B5C]"
            >
              <LockSimple size={16} weight="regular" />
              <span>{lang === 'zh' ? '面试码解锁直联与作品集' : 'Unlock Direct Contact'}</span>
            </MagneticButton>
          </div>
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-[#0C0D10]/8 pt-6 font-mono text-xs text-[#5C626E]">
          <span>
            © {new Date().getFullYear()} {profile.name.en} · Hangzhou / UTC+8
          </span>
          <span>Atelier Rev. {updatedAt}</span>
        </div>
      </div>

      {/* AES-256 面试官私密资料保险箱弹窗 */}
      <AnimatePresence>
        {vaultOpen && (
          <div
            className="fixed inset-0 z-[90] flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label="Private Recruiter Vault"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setVaultOpen(false)}
              className="absolute inset-0 bg-[#0C0D10]/50 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.25 }}
              className="relative z-10 w-full max-w-md rounded-2xl border border-[#0C0D10]/12 bg-white p-6 shadow-2xl sm:p-7"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0A6B5C]/10 text-[#0A6B5C]">
                    <ShieldCheck size={20} weight="regular" />
                  </span>
                  <div>
                    <h3 className="font-display text-base font-semibold text-[#0C0D10]">
                      {lang === 'zh' ? '加密联系与完整作品集保险箱' : 'Encrypted Contact Vault'}
                    </h3>
                    <p className="mt-0.5 text-xs text-[#5C626E]">
                      AES-256 端到端隐私保护
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setVaultOpen(false)}
                  aria-label="关闭弹窗"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-[#0C0D10]/10 text-[#5C626E] hover:bg-[#F9FAFB]"
                >
                  <X size={15} />
                </button>
              </div>

              {!privateVault.enabled ? (
                <div className="mt-6 rounded-xl bg-[#F9FAFB] p-5 text-sm leading-relaxed text-[#5C626E]">
                  <p>
                    {lang === 'zh'
                      ? '当前站点处于严格隐私保护模式，未公开手机号、微信或免验证简历附件。请在招聘平台或约定渠道向赵镜本人索取最新完整版作品集与联系方式。'
                      : 'Strict privacy mode is active. Direct phone, email, and full PDF files are shared exclusively with verified hiring teams upon request.'}
                  </p>
                </div>
              ) : decrypted ? (
                <div className="mt-6 space-y-3">
                  {[
                    { k: 'email', label: 'Email', val: decrypted.email },
                    { k: 'wechat', label: 'WeChat', val: decrypted.wechat },
                    { k: 'phone', label: 'Phone', val: decrypted.phone },
                  ]
                    .filter((x) => x.val)
                    .map((item) => (
                      <div
                        key={item.k}
                        className="flex items-center justify-between rounded-xl border border-[#0C0D10]/10 bg-[#F9FAFB] px-4 py-3"
                      >
                        <div>
                          <div className="font-mono text-[11px] text-[#5C626E]">{item.label}</div>
                          <div className="font-mono text-sm font-medium text-[#0C0D10]">
                            {item.val}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => copyText(item.val, item.k)}
                          className="rounded-lg p-1.5 text-[#5C626E] hover:bg-white hover:text-[#0A6B5C]"
                        >
                          {copiedKey === item.k ? <Check size={16} /> : <Copy size={16} />}
                        </button>
                      </div>
                    ))}

                  {(decrypted.resumeUrl || decrypted.portfolioPdfUrl) && (
                    <div className="flex flex-wrap gap-2.5 pt-2">
                      {decrypted.resumeUrl && (
                        <a
                          href={decrypted.resumeUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex h-10 items-center gap-1.5 rounded-full bg-[#0C0D10] px-4 text-xs font-medium text-white hover:bg-[#0A6B5C]"
                        >
                          <DownloadSimple size={14} />
                          <span>完整简历</span>
                        </a>
                      )}
                      {decrypted.portfolioPdfUrl && (
                        <a
                          href={decrypted.portfolioPdfUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex h-10 items-center gap-1.5 rounded-full border border-[#0C0D10]/16 bg-white px-4 text-xs font-medium text-[#0C0D10] hover:border-[#0A6B5C]"
                        >
                          <DownloadSimple size={14} />
                          <span>作品集 PDF</span>
                        </a>
                      )}
                    </div>
                  )}

                  {decrypted.note && (
                    <p className="pt-2 text-xs leading-relaxed text-[#5C626E]">{decrypted.note}</p>
                  )}
                </div>
              ) : (
                <form onSubmit={handleDecrypt} className="mt-6 space-y-4">
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-[#2C313C]">
                      {lang === 'zh' ? '输入面试邀请访问码' : 'Enter Interview Passcode'}
                    </label>
                    <input
                      type="password"
                      autoFocus
                      value={passcode}
                      onChange={(e) => setPasscode(e.target.value)}
                      placeholder={lang === 'zh' ? '请输入赵镜提供的访问码' : 'Passcode from Abby Zhao'}
                      className="w-full rounded-lg border border-[#0C0D10]/16 bg-white px-3.5 py-2.5 text-sm text-[#0C0D10] focus:border-[#0A6B5C] focus:outline-none focus:ring-2 focus:ring-[#0A6B5C]/15"
                    />
                  </div>
                  {vaultError && (
                    <div className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-800">
                      <WarningCircle size={15} />
                      <span>{vaultError}</span>
                    </div>
                  )}
                  <button
                    type="submit"
                    disabled={unlocking || !passcode.trim()}
                    className="flex h-11 w-full items-center justify-center rounded-full bg-[#0C0D10] text-sm font-medium text-white hover:bg-[#0A6B5C] disabled:opacity-50"
                  >
                    {unlocking ? '正在解密...' : '解密查看'}
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </footer>
  )
}
