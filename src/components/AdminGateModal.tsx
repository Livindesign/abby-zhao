import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Key, LockKey, ShieldCheck, WarningCircle, X } from '@phosphor-icons/react'
import {
  DEFAULT_ADMIN_HASH,
  setAdminUnlocked,
  sha256Hex,
  verifyGitHubWriteAccess,
} from '../utils/security'
import { loadGitHubConfig, saveGitHubConfig } from '../utils/githubSync'

interface AdminGateModalProps {
  open: boolean
  expectedPasswordHash: string
  onSuccess: () => void
  onClose: () => void
}

export function AdminGateModal({
  open,
  expectedPasswordHash,
  onSuccess,
  onClose,
}: AdminGateModalProps) {
  const [mode, setMode] = useState<'github' | 'passcode'>('github')
  const [token, setToken] = useState(() => loadGitHubConfig().token)
  const [passcode, setPasscode] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      if (mode === 'github') {
        const cfg = loadGitHubConfig()
        const check = await verifyGitHubWriteAccess(cfg.owner, cfg.repo, token)
        if (!check.ok) {
          setError(check.reason || 'GitHub 仓库写入权限验证未通过')
          return
        }
        saveGitHubConfig({ ...cfg, token: token.trim() })
        setAdminUnlocked(true)
        onSuccess()
      } else {
        const hash = await sha256Hex(passcode.trim())
        const target = expectedPasswordHash || DEFAULT_ADMIN_HASH
        if (hash !== target) {
          setError('管理口令不正确，拒绝进入')
          return
        }
        setAdminUnlocked(true)
        onSuccess()
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[95] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Admin Authentication"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#0C0D10]/55 backdrop-blur-md"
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
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0C0D10] text-white">
                  <LockKey size={18} weight="regular" />
                </span>
                <div>
                  <h2 className="font-display text-base font-semibold text-[#0C0D10]">
                    站点所有者身份认证
                  </h2>
                  <p className="mt-0.5 text-xs text-[#5C626E]">
                    认证通过后可上传商业摄影原片与编辑全案
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="关闭认证弹窗"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#0C0D10]/10 text-[#5C626E] hover:bg-[#F9FAFB]"
              >
                <X size={15} />
              </button>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-1.5 rounded-xl bg-[#F9FAFB] p-1">
              <button
                type="button"
                onClick={() => {
                  setMode('github')
                  setError('')
                }}
                className={`flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-medium transition-colors ${
                  mode === 'github' ? 'bg-white text-[#0C0D10] shadow-xs' : 'text-[#5C626E]'
                }`}
              >
                <ShieldCheck size={14} />
                <span>GitHub Token</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode('passcode')
                  setError('')
                }}
                className={`flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-medium transition-colors ${
                  mode === 'passcode' ? 'bg-white text-[#0C0D10] shadow-xs' : 'text-[#5C626E]'
                }`}
              >
                <Key size={14} />
                <span>管理口令</span>
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              {mode === 'github' ? (
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#2C313C]">
                    GitHub Personal Access Token（校验仓库写入权限）
                  </label>
                  <input
                    type="password"
                    autoFocus
                    value={token}
                    onChange={(e) => setToken(e.target.value)}
                    placeholder="github_pat_... 或 ghp_..."
                    className="w-full rounded-lg border border-[#0C0D10]/16 bg-white px-3.5 py-2.5 text-sm text-[#0C0D10] focus:border-[#0A6B5C] focus:outline-none focus:ring-2 focus:ring-[#0A6B5C]/15"
                  />
                </div>
              ) : (
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#2C313C]">
                    本地管理口令
                  </label>
                  <input
                    type="password"
                    autoFocus
                    value={passcode}
                    onChange={(e) => setPasscode(e.target.value)}
                    placeholder="输入管理口令解锁后台"
                    className="w-full rounded-lg border border-[#0C0D10]/16 bg-white px-3.5 py-2.5 text-sm text-[#0C0D10] focus:border-[#0A6B5C] focus:outline-none focus:ring-2 focus:ring-[#0A6B5C]/15"
                  />
                </div>
              )}

              {error && (
                <div className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-800">
                  <WarningCircle size={15} />
                  <span>{error}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="flex h-11 w-full items-center justify-center rounded-full bg-[#0C0D10] text-sm font-medium text-white transition-colors hover:bg-[#0A6B5C] disabled:opacity-50"
              >
                {loading ? '正在验证身份...' : '验证并进入私有后台'}
              </button>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
