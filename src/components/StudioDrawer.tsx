import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import {
  ArrowCounterClockwise,
  ArrowDown,
  ArrowUp,
  Briefcase,
  Camera,
  CheckCircle,
  CloudArrowUp,
  DownloadSimple,
  FolderOpen,
  LockSimple,
  Plus,
  SignOut,
  SquaresFour,
  Trash,
  UploadSimple,
  WarningCircle,
  X,
} from '@phosphor-icons/react'
import type {
  DesignCaseItem,
  GitHubSyncConfig,
  PhotoCategory,
  PhotoWorkItem,
  PortfolioData,
  PrivateContactPayload,
} from '../types/portfolio'
import { processUploadedImage } from '../utils/imageUpload'
import {
  loadGitHubConfig,
  publishPortfolioToGitHub,
  saveGitHubConfig,
} from '../utils/githubSync'
import { encryptPrivateVault, sha256Hex } from '../utils/security'
import { downloadPortfolioJson } from '../utils/storage'

export type StudioTab = 'photos' | 'cases' | 'experience' | 'security' | 'publish'

interface StudioDrawerProps {
  open: boolean
  data: PortfolioData
  onChange: (next: PortfolioData) => void
  onResetDefault: () => void
  onLogout: () => void
  onClose: () => void
}

const inputCls =
  'w-full rounded-lg border border-[#0C0D10]/16 bg-white px-3 py-2 text-sm text-[#0C0D10] placeholder:text-[#5C626E]/60 focus:border-[#0A6B5C] focus:outline-none focus:ring-2 focus:ring-[#0A6B5C]/15'
const labelCls = 'mb-1.5 block text-xs font-medium text-[#2C313C]'

/**
 * 赵镜专属私有管理工作台：
 * 核心强化「商业摄影画廊一键批量上传（自动识别横竖构图与高清压缩）」+ 设计案例编辑 + AES-256 保险箱 + GitHub 秒级发布。
 */
export function StudioDrawer({
  open,
  data,
  onChange,
  onResetDefault,
  onLogout,
  onClose,
}: StudioDrawerProps) {
  const [tab, setTab] = useState<StudioTab>('photos')
  const [selectedPhotoIdx, setSelectedPhotoIdx] = useState(0)
  const [selectedCaseIdx, setSelectedCaseIdx] = useState(0)
  const [selectedExpIdx, setSelectedExpIdx] = useState(0)
  const [ghConfig, setGhConfig] = useState<GitHubSyncConfig>(() => loadGitHubConfig())
  const [statusMsg, setStatusMsg] = useState<{ type: 'ok' | 'err' | 'info'; text: string } | null>(null)
  const [publishing, setPublishing] = useState(false)

  const [newAdminPass, setNewAdminPass] = useState('')
  const [vaultPasscode, setVaultPasscode] = useState('')
  const [vaultForm, setVaultForm] = useState<PrivateContactPayload>({
    email: '',
    phone: '',
    wechat: '',
    portfolioPdfUrl: '',
    resumeUrl: '',
    note: '仅限本次面试与商业合作评估使用，请勿二次传播。',
  })

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])

  const updateData = (mutator: (draft: PortfolioData) => void) => {
    const draft: PortfolioData = JSON.parse(JSON.stringify(data))
    mutator(draft)
    draft.updatedAt = new Date().toISOString().slice(0, 10)
    onChange(draft)
  }

  // 一键批量上传商业摄影原片（自动识别横/竖构图）
  const handleBatchPhotoUpload = async (files: FileList | null) => {
    if (!files || files.length === 0) return
    const list = Array.from(files)
    setStatusMsg({ type: 'info', text: `正在处理 ${list.length} 张摄影作品...` })
    try {
      const added: PhotoWorkItem[] = []
      for (const file of list) {
        const processed = await processUploadedImage(file, 2000, 0.88)
        const cleanTitle = file.name.replace(/\.[^.]+$/, '')
        added.push({
          id: `ph-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
          category: 'jewelry',
          title: { zh: cleanTitle || '新商业摄影作品', en: cleanTitle || 'Commercial Frame' },
          client: { zh: '商业拍摄精选', en: 'Commercial Commission' },
          caption: { zh: '点击此处补充布光思路或项目说明。', en: 'Lighting and shoot notes.' },
          image: processed.dataUrl,
          aspect: processed.aspect,
          exif: '85mm · f/2.8 · Studio Lighting',
          year: String(new Date().getFullYear()),
        })
      }
      updateData((d) => {
        d.photoWorks = [...added, ...d.photoWorks]
      })
      setSelectedPhotoIdx(0)
      setStatusMsg({
        type: 'ok',
        text: `已批量导入 ${added.length} 张作品（自动识别横/竖构图），可在右侧调整分类与文字说明`,
      })
    } catch (err) {
      setStatusMsg({
        type: 'err',
        text: err instanceof Error ? err.message : '批量上传失败',
      })
    }
  }

  const addNewCase = () => {
    const item: DesignCaseItem = {
      id: `case-${Date.now().toString(36)}`,
      year: String(new Date().getFullYear()),
      category: { zh: '设计管理 / 品牌视觉', en: 'Design Leadership' },
      title: { zh: '新设计管理与品牌全案', en: 'New Design Case Study' },
      subtitle: { zh: '一句话核心商业与体验价值', en: 'One-line value summary' },
      role: { zh: '设计负责人 / 总监', en: 'Design Lead / Director' },
      summary: { zh: '项目摘要描述。', en: 'Executive summary.' },
      challenge: { zh: '业务背景与设计痛点。', en: 'Context and friction.' },
      approach: { zh: '设计系统、流程与视觉解法。', en: 'Systems and creative execution.' },
      outcome: { zh: '量化成效与组织沉淀。', en: 'Verified business impact.' },
      coverImage: './images/work-designops.jpg',
      galleryImages: [],
      metrics: [
        { label: { zh: '核心指标 1', en: 'Metric 1' }, value: '0 → 1' },
        { label: { zh: '核心指标 2', en: 'Metric 2' }, value: '10+ 人' },
      ],
      tags: ['Design System', 'Brand VI'],
    }
    updateData((d) => {
      d.designCases.unshift(item)
    })
    setSelectedCaseIdx(0)
  }

  const handleSaveAdminPass = async () => {
    if (newAdminPass.trim().length < 6) {
      setStatusMsg({ type: 'err', text: '管理口令至少 6 位字符' })
      return
    }
    const hash = await sha256Hex(newAdminPass.trim())
    updateData((d) => {
      d.security = { adminPasswordHash: hash }
    })
    setNewAdminPass('')
    setStatusMsg({ type: 'ok', text: '已更新管理口令哈希，推送同步即可全网生效' })
  }

  const handleEncryptVault = async () => {
    if (vaultPasscode.trim().length < 4) {
      setStatusMsg({ type: 'err', text: '面试访问码至少 4 位字符' })
      return
    }
    const encrypted = await encryptPrivateVault(vaultForm, vaultPasscode.trim(), {
      zh: '请向赵镜本人索取本次沟通/面试访问码',
      en: 'Request passcode from Abby Zhao',
    })
    updateData((d) => {
      d.privateVault = encrypted
    })
    setVaultPasscode('')
    setStatusMsg({ type: 'ok', text: '已使用 AES-256 加密封存私密联系方式与作品集链接' })
  }

  const handleGitHubPublish = async () => {
    setPublishing(true)
    setStatusMsg({ type: 'info', text: '正在连接 GitHub 仓库...' })
    saveGitHubConfig(ghConfig)
    try {
      const { publishedData, uploadedCount } = await publishPortfolioToGitHub(
        data,
        ghConfig,
        (msg) => setStatusMsg({ type: 'info', text: msg })
      )
      onChange(publishedData)
      setStatusMsg({
        type: 'ok',
        text: `发布成功！共上传 ${uploadedCount} 张新作品图并更新 data/portfolio.json，几秒后全网生效。`,
      })
    } catch (err) {
      setStatusMsg({
        type: 'err',
        text: err instanceof Error ? err.message : 'GitHub 推送失败',
      })
    } finally {
      setPublishing(false)
    }
  }

  const currentPhoto = data.photoWorks[selectedPhotoIdx] || data.photoWorks[0]
  const currentCase = data.designCases[selectedCaseIdx] || data.designCases[0]
  const currentExp = data.experiences[selectedExpIdx] || data.experiences[0]

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[88] flex items-center justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Portfolio Studio Editor"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#0C0D10]/50 backdrop-blur-sm"
          />

          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 34 }}
            className="relative z-10 flex h-full w-full max-w-5xl flex-col bg-[#F9FAFB] shadow-2xl"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#0C0D10]/10 bg-white px-5 py-4 sm:px-7">
              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0A6B5C] font-mono text-xs font-semibold text-white">
                  AZ
                </span>
                <div>
                  <h2 className="font-display text-base font-semibold text-[#0C0D10]">
                    已认证 · 赵镜作品展馆私有管理后台
                  </h2>
                  <p className="text-xs text-[#5C626E]">
                    支持一键批量上传真实商业摄影作品、编辑设计全案并同步推送至线上
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={onLogout}
                  className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#0C0D10]/12 bg-white px-3.5 text-xs font-medium text-[#5C626E] hover:border-red-200 hover:bg-red-50 hover:text-red-700"
                >
                  <SignOut size={14} />
                  <span>锁定退出</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="关闭后台"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#0C0D10]/12 bg-white text-[#0C0D10] hover:bg-[#0C0D10] hover:text-white"
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto border-b border-[#0C0D10]/10 bg-white px-5 py-2.5 sm:px-7">
              {[
                { id: 'photos', label: '商业摄影画廊（批量上传）', icon: Camera },
                { id: 'cases', label: '设计管理全案', icon: SquaresFour },
                { id: 'experience', label: '16 年工作履历', icon: Briefcase },
                { id: 'security', label: '隐私保险箱与密码', icon: LockSimple },
                { id: 'publish', label: '同步全网发布', icon: CloudArrowUp },
              ].map((item) => {
                const Icon = item.icon
                const active = tab === item.id
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setTab(item.id as StudioTab)}
                    className={`inline-flex items-center gap-2 whitespace-nowrap rounded-full px-4 py-2 text-xs font-medium transition-colors ${
                      active
                        ? 'bg-[#0C0D10] text-white'
                        : 'text-[#5C626E] hover:bg-[#F9FAFB] hover:text-[#0C0D10]'
                    }`}
                  >
                    <Icon size={14} weight="regular" />
                    <span>{item.label}</span>
                  </button>
                )
              })}
            </div>

            {statusMsg && (
              <div
                className={`flex items-center justify-between gap-3 border-b px-6 py-2.5 text-xs ${
                  statusMsg.type === 'ok'
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                    : statusMsg.type === 'err'
                      ? 'border-red-200 bg-red-50 text-red-900'
                      : 'border-teal-200 bg-teal-50 text-teal-900'
                }`}
              >
                <div className="flex items-center gap-2">
                  {statusMsg.type === 'err' ? <WarningCircle size={15} /> : <CheckCircle size={15} />}
                  <span>{statusMsg.text}</span>
                </div>
                <button type="button" onClick={() => setStatusMsg(null)}>
                  <X size={13} />
                </button>
              </div>
            )}

            <div className="flex-1 overflow-y-auto p-5 sm:p-7">
              {/* TAB 1: 商业摄影批量上传与画廊管理 */}
              {tab === 'photos' && (
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                  <div className="space-y-3 lg:col-span-4">
                    <label className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#0A6B5C] px-4 py-3 text-xs font-medium text-white hover:opacity-90">
                      <UploadSimple size={16} />
                      <span>一键批量上传摄影原片（支持多选）</span>
                      <input
                        type="file"
                        accept="image/*"
                        multiple
                        className="hidden"
                        onChange={(e) => handleBatchPhotoUpload(e.target.files)}
                      />
                    </label>

                    <div className="space-y-2">
                      {data.photoWorks.map((ph, idx) => (
                        <div
                          key={ph.id}
                          onClick={() => setSelectedPhotoIdx(idx)}
                          className={`cursor-pointer rounded-xl border p-2.5 transition-all ${
                            idx === selectedPhotoIdx
                              ? 'border-[#0A6B5C] bg-white ring-2 ring-[#0A6B5C]/15'
                              : 'border-[#0C0D10]/10 bg-white/75 hover:bg-white'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <img
                              src={ph.image}
                              alt=""
                              className="h-12 w-14 shrink-0 rounded-lg bg-[#EEF2F1] object-cover"
                            />
                            <div className="min-w-0 flex-1">
                              <div className="truncate text-xs font-semibold text-[#0C0D10]">
                                {ph.title.zh}
                              </div>
                              <div className="mt-0.5 font-mono text-[10.5px] text-[#5C626E]">
                                {ph.category} · {ph.aspect}
                              </div>
                            </div>
                          </div>

                          <div className="mt-2 flex items-center justify-end gap-1 border-t border-[#0C0D10]/6 pt-1.5">
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation()
                                if (idx === 0) return
                                updateData((d) => {
                                  const [it] = d.photoWorks.splice(idx, 1)
                                  d.photoWorks.splice(idx - 1, 0, it)
                                })
                                setSelectedPhotoIdx(idx - 1)
                              }}
                              className="rounded p-1 text-[#5C626E] hover:bg-[#F9FAFB]"
                            >
                              <ArrowUp size={13} />
                            </button>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation()
                                if (idx >= data.photoWorks.length - 1) return
                                updateData((d) => {
                                  const [it] = d.photoWorks.splice(idx, 1)
                                  d.photoWorks.splice(idx + 1, 0, it)
                                })
                                setSelectedPhotoIdx(idx + 1)
                              }}
                              className="rounded p-1 text-[#5C626E] hover:bg-[#F9FAFB]"
                            >
                              <ArrowDown size={13} />
                            </button>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation()
                                if (data.photoWorks.length <= 1) return
                                updateData((d) => {
                                  d.photoWorks.splice(idx, 1)
                                })
                                setSelectedPhotoIdx(Math.max(0, idx - 1))
                              }}
                              className="rounded p-1 text-red-600 hover:bg-red-50"
                            >
                              <Trash size={13} />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {currentPhoto && (
                    <div className="space-y-4 rounded-2xl border border-[#0C0D10]/10 bg-white p-6 lg:col-span-8">
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-12 sm:items-center">
                        <div className="overflow-hidden rounded-xl border border-[#0C0D10]/10 bg-[#F4F6F6] sm:col-span-5">
                          <img src={currentPhoto.image} alt="" className="max-h-52 w-full object-contain" />
                        </div>
                        <div className="space-y-2.5 sm:col-span-7">
                          <label className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#0C0D10] px-4 py-2 text-xs font-medium text-white hover:bg-[#0A6B5C]">
                            <UploadSimple size={14} />
                            <span>替换此张摄影作品图</span>
                            <input
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={async (e) => {
                                const f = e.target.files?.[0]
                                if (!f) return
                                const processed = await processUploadedImage(f)
                                updateData((d) => {
                                  d.photoWorks[selectedPhotoIdx].image = processed.dataUrl
                                  d.photoWorks[selectedPhotoIdx].aspect = processed.aspect
                                })
                                setStatusMsg({ type: 'ok', text: `已替换原片（${processed.width}×${processed.height}）` })
                              }}
                            />
                          </label>
                          <div className="grid grid-cols-2 gap-3 pt-1">
                            <div>
                              <label className={labelCls}>分类</label>
                              <select
                                className={inputCls}
                                value={currentPhoto.category}
                                onChange={(e) =>
                                  updateData((d) => {
                                    d.photoWorks[selectedPhotoIdx].category = e.target.value as PhotoCategory
                                  })
                                }
                              >
                                <option value="jewelry">珠宝水晶静物</option>
                                <option value="portrait">人物 IP 肖像</option>
                                <option value="event">大型活动纪实</option>
                                <option value="editorial">品牌与空间美学</option>
                              </select>
                            </div>
                            <div>
                              <label className={labelCls}>画幅比例</label>
                              <select
                                className={inputCls}
                                value={currentPhoto.aspect}
                                onChange={(e) =>
                                  updateData((d) => {
                                    d.photoWorks[selectedPhotoIdx].aspect = e.target.value as 'portrait' | 'landscape'
                                  })
                                }
                              >
                                <option value="landscape">横构图 (16:10)</option>
                                <option value="portrait">竖构图 (4:5)</option>
                              </select>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <label className={labelCls}>作品标题（中文）</label>
                          <input
                            className={inputCls}
                            value={currentPhoto.title.zh}
                            onChange={(e) =>
                              updateData((d) => {
                                d.photoWorks[selectedPhotoIdx].title.zh = e.target.value
                              })
                            }
                          />
                        </div>
                        <div>
                          <label className={labelCls}>拍摄项目 / 品牌</label>
                          <input
                            className={inputCls}
                            value={currentPhoto.client.zh}
                            onChange={(e) =>
                              updateData((d) => {
                                d.photoWorks[selectedPhotoIdx].client.zh = e.target.value
                              })
                            }
                          />
                        </div>
                        <div>
                          <label className={labelCls}>镜头与布光参数（EXIF）</label>
                          <input
                            className={inputCls}
                            value={currentPhoto.exif}
                            onChange={(e) =>
                              updateData((d) => {
                                d.photoWorks[selectedPhotoIdx].exif = e.target.value
                              })
                            }
                          />
                        </div>
                        <div>
                          <label className={labelCls}>年份</label>
                          <input
                            className={inputCls}
                            value={currentPhoto.year}
                            onChange={(e) =>
                              updateData((d) => {
                                d.photoWorks[selectedPhotoIdx].year = e.target.value
                              })
                            }
                          />
                        </div>
                      </div>

                      <div>
                        <label className={labelCls}>灯箱拍摄说明（布光与创作思路）</label>
                        <textarea
                          rows={2}
                          className={inputCls}
                          value={currentPhoto.caption.zh}
                          onChange={(e) =>
                            updateData((d) => {
                              d.photoWorks[selectedPhotoIdx].caption.zh = e.target.value
                            })
                          }
                        />
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* TAB 2: 设计管理全案 */}
              {tab === 'cases' && currentCase && (
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                  <div className="space-y-3 lg:col-span-4">
                    <button
                      type="button"
                      onClick={addNewCase}
                      className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#0A6B5C] px-4 py-2.5 text-xs font-medium text-white hover:opacity-90"
                    >
                      <Plus size={15} />
                      <span>新增设计管理全案</span>
                    </button>
                    <div className="space-y-2">
                      {data.designCases.map((c, idx) => (
                        <div
                          key={c.id}
                          onClick={() => setSelectedCaseIdx(idx)}
                          className={`cursor-pointer rounded-xl border p-3 ${
                            idx === selectedCaseIdx
                              ? 'border-[#0A6B5C] bg-white ring-2 ring-[#0A6B5C]/15'
                              : 'border-[#0C0D10]/10 bg-white/75 hover:bg-white'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="truncate text-xs font-semibold text-[#0C0D10]">
                              {c.title.zh}
                            </span>
                            {data.designCases.length > 1 && (
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation()
                                  updateData((d) => {
                                    d.designCases.splice(idx, 1)
                                  })
                                  setSelectedCaseIdx(Math.max(0, idx - 1))
                                }}
                                className="text-red-600"
                              >
                                <Trash size={13} />
                              </button>
                            )}
                          </div>
                          <div className="mt-1 font-mono text-[11px] text-[#5C626E]">{c.year}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-4 rounded-2xl border border-[#0C0D10]/10 bg-white p-6 lg:col-span-8">
                    <div className="flex flex-wrap items-center gap-4">
                      <img
                        src={currentCase.coverImage}
                        alt=""
                        className="h-20 w-32 rounded-xl border border-[#0C0D10]/10 object-cover"
                      />
                      <label className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#0C0D10] px-4 py-2 text-xs font-medium text-white hover:bg-[#0A6B5C]">
                        <UploadSimple size={14} />
                        <span>上传更换案例封面</span>
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={async (e) => {
                            const f = e.target.files?.[0]
                            if (!f) return
                            const p = await processUploadedImage(f)
                            updateData((d) => {
                              d.designCases[selectedCaseIdx].coverImage = p.dataUrl
                            })
                          }}
                        />
                      </label>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label className={labelCls}>案例标题（中文）</label>
                        <input
                          className={inputCls}
                          value={currentCase.title.zh}
                          onChange={(e) =>
                            updateData((d) => {
                              d.designCases[selectedCaseIdx].title.zh = e.target.value
                            })
                          }
                        />
                      </div>
                      <div>
                        <label className={labelCls}>时间周期</label>
                        <input
                          className={inputCls}
                          value={currentCase.year}
                          onChange={(e) =>
                            updateData((d) => {
                              d.designCases[selectedCaseIdx].year = e.target.value
                            })
                          }
                        />
                      </div>
                    </div>

                    <div>
                      <label className={labelCls}>核心摘要</label>
                      <textarea
                        rows={2}
                        className={inputCls}
                        value={currentCase.summary.zh}
                        onChange={(e) =>
                          updateData((d) => {
                            d.designCases[selectedCaseIdx].summary.zh = e.target.value
                          })
                        }
                      />
                    </div>
                    <div>
                      <label className={labelCls}>01 / 背景与痛点</label>
                      <textarea
                        rows={2}
                        className={inputCls}
                        value={currentCase.challenge.zh}
                        onChange={(e) =>
                          updateData((d) => {
                            d.designCases[selectedCaseIdx].challenge.zh = e.target.value
                          })
                        }
                      />
                    </div>
                    <div>
                      <label className={labelCls}>02 / 体系方案</label>
                      <textarea
                        rows={2}
                        className={inputCls}
                        value={currentCase.approach.zh}
                        onChange={(e) =>
                          updateData((d) => {
                            d.designCases[selectedCaseIdx].approach.zh = e.target.value
                          })
                        }
                      />
                    </div>
                    <div>
                      <label className={labelCls}>03 / 商业成效</label>
                      <textarea
                        rows={2}
                        className={inputCls}
                        value={currentCase.outcome.zh}
                        onChange={(e) =>
                          updateData((d) => {
                            d.designCases[selectedCaseIdx].outcome.zh = e.target.value
                          })
                        }
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 3: 工作履历 */}
              {tab === 'experience' && currentExp && (
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                  <div className="space-y-2 lg:col-span-4">
                    {data.experiences.map((exp, idx) => (
                      <div
                        key={exp.id}
                        onClick={() => setSelectedExpIdx(idx)}
                        className={`cursor-pointer rounded-xl border p-3.5 ${
                          idx === selectedExpIdx
                            ? 'border-[#0A6B5C] bg-white ring-2 ring-[#0A6B5C]/15'
                            : 'border-[#0C0D10]/10 bg-white/75'
                        }`}
                      >
                        <div className="text-xs font-semibold text-[#0C0D10]">{exp.company.zh}</div>
                        <div className="mt-1 font-mono text-[11px] text-[#5C626E]">{exp.period}</div>
                      </div>
                    ))}
                  </div>
                  <div className="space-y-4 rounded-2xl border border-[#0C0D10]/10 bg-white p-6 lg:col-span-8">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label className={labelCls}>公司名称</label>
                        <input
                          className={inputCls}
                          value={currentExp.company.zh}
                          onChange={(e) =>
                            updateData((d) => {
                              d.experiences[selectedExpIdx].company.zh = e.target.value
                            })
                          }
                        />
                      </div>
                      <div>
                        <label className={labelCls}>时间段</label>
                        <input
                          className={inputCls}
                          value={currentExp.period}
                          onChange={(e) =>
                            updateData((d) => {
                              d.experiences[selectedExpIdx].period = e.target.value
                            })
                          }
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label className={labelCls}>职位角色</label>
                        <input
                          className={inputCls}
                          value={currentExp.role.zh}
                          onChange={(e) =>
                            updateData((d) => {
                              d.experiences[selectedExpIdx].role.zh = e.target.value
                            })
                          }
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 4: 隐私保险箱与管理密码 */}
              {tab === 'security' && (
                <div className="space-y-6">
                  <div className="rounded-2xl border border-[#0A6B5C]/20 bg-white p-6">
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <h3 className="font-display text-base font-semibold text-[#0C0D10]">
                          AES-256 面试官私密资料保险箱
                        </h3>
                        <p className="mt-1 text-xs text-[#5C626E]">
                          将私人手机号、微信、邮箱与完整作品集/简历链接加密为密文，仅凭面试访问码解密查看。
                        </p>
                      </div>
                      <span className="rounded-full bg-[#F9FAFB] px-3 py-1 font-mono text-[11px] text-[#0A6B5C]">
                        {data.privateVault.enabled ? '已加密开启' : '未开启（完全隐藏）'}
                      </span>
                    </div>

                    <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
                      <div>
                        <label className={labelCls}>私人邮箱（加密）</label>
                        <input
                          className={inputCls}
                          value={vaultForm.email}
                          onChange={(e) => setVaultForm({ ...vaultForm, email: e.target.value })}
                        />
                      </div>
                      <div>
                        <label className={labelCls}>微信号（加密）</label>
                        <input
                          className={inputCls}
                          value={vaultForm.wechat}
                          onChange={(e) => setVaultForm({ ...vaultForm, wechat: e.target.value })}
                        />
                      </div>
                      <div>
                        <label className={labelCls}>手机号（加密）</label>
                        <input
                          className={inputCls}
                          value={vaultForm.phone}
                          onChange={(e) => setVaultForm({ ...vaultForm, phone: e.target.value })}
                        />
                      </div>
                      <div>
                        <label className={labelCls}>完整简历私密链接</label>
                        <input
                          className={inputCls}
                          placeholder="https://..."
                          value={vaultForm.resumeUrl}
                          onChange={(e) => setVaultForm({ ...vaultForm, resumeUrl: e.target.value })}
                        />
                      </div>
                      <div>
                        <label className={labelCls}>作品集 PDF 私密链接</label>
                        <input
                          className={inputCls}
                          placeholder="https://..."
                          value={vaultForm.portfolioPdfUrl}
                          onChange={(e) =>
                            setVaultForm({ ...vaultForm, portfolioPdfUrl: e.target.value })
                          }
                        />
                      </div>
                      <div>
                        <label className={labelCls}>设置面试官访问码（至少 4 位）</label>
                        <input
                          type="password"
                          className={inputCls}
                          placeholder="例如：az2026"
                          value={vaultPasscode}
                          onChange={(e) => setVaultPasscode(e.target.value)}
                        />
                      </div>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-3">
                      <button
                        type="button"
                        onClick={handleEncryptVault}
                        className="inline-flex h-10 items-center gap-2 rounded-full bg-[#0A6B5C] px-5 text-xs font-medium text-white hover:opacity-90"
                      >
                        <LockSimple size={15} />
                        <span>AES-256 加密封存</span>
                      </button>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-[#0C0D10]/10 bg-white p-6">
                    <h3 className="font-display text-sm font-semibold text-[#0C0D10]">
                      修改本地管理口令（SHA-256）
                    </h3>
                    <div className="mt-4 flex flex-wrap items-center gap-3">
                      <input
                        type="password"
                        value={newAdminPass}
                        onChange={(e) => setNewAdminPass(e.target.value)}
                        placeholder="输入新管理口令（至少 6 位）"
                        className="w-full max-w-xs rounded-lg border border-[#0C0D10]/16 bg-white px-3 py-2 text-sm text-[#0C0D10]"
                      />
                      <button
                        type="button"
                        onClick={handleSaveAdminPass}
                        className="inline-flex h-10 items-center rounded-full bg-[#0C0D10] px-5 text-xs font-medium text-white hover:bg-[#0A6B5C]"
                      >
                        更新口令哈希
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 5: 同步发布与备份 */}
              {tab === 'publish' && (
                <div className="space-y-6">
                  <div className="rounded-2xl border border-[#0A6B5C]/20 bg-white p-6">
                    <h3 className="font-display text-base font-semibold text-[#0C0D10]">
                      一键同步推送至 GitHub 线上展馆
                    </h3>
                    <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
                      <div>
                        <label className={labelCls}>GitHub 用户名</label>
                        <input
                          className={inputCls}
                          value={ghConfig.owner}
                          onChange={(e) => setGhConfig({ ...ghConfig, owner: e.target.value })}
                        />
                      </div>
                      <div>
                        <label className={labelCls}>仓库名</label>
                        <input
                          className={inputCls}
                          value={ghConfig.repo}
                          onChange={(e) => setGhConfig({ ...ghConfig, repo: e.target.value })}
                        />
                      </div>
                      <div>
                        <label className={labelCls}>静态发布分支</label>
                        <input
                          className={inputCls}
                          value={ghConfig.branch}
                          onChange={(e) => setGhConfig({ ...ghConfig, branch: e.target.value })}
                        />
                      </div>
                      <div className="sm:col-span-3">
                        <label className={labelCls}>GitHub Personal Access Token</label>
                        <input
                          type="password"
                          className={inputCls}
                          value={ghConfig.token}
                          onChange={(e) => setGhConfig({ ...ghConfig, token: e.target.value })}
                        />
                      </div>
                    </div>

                    <div className="mt-5">
                      <button
                        type="button"
                        disabled={publishing}
                        onClick={handleGitHubPublish}
                        className="inline-flex h-11 items-center gap-2 rounded-full bg-[#0A6B5C] px-6 text-xs font-medium text-white hover:opacity-90 disabled:opacity-50"
                      >
                        <CloudArrowUp size={16} />
                        <span>{publishing ? '正在上传并推送...' : '立即同步并全网发布'}</span>
                      </button>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-[#0C0D10]/10 bg-white p-6">
                    <h3 className="font-display text-sm font-semibold text-[#0C0D10]">
                      离线备份与还原
                    </h3>
                    <div className="mt-4 flex flex-wrap gap-3">
                      <button
                        type="button"
                        onClick={() => downloadPortfolioJson(data)}
                        className="inline-flex h-10 items-center gap-2 rounded-full bg-[#0C0D10] px-5 text-xs font-medium text-white hover:bg-[#0A6B5C]"
                      >
                        <DownloadSimple size={15} />
                        <span>导出 JSON</span>
                      </button>
                      <label className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-full border border-[#0C0D10]/16 bg-white px-5 text-xs font-medium text-[#0C0D10]">
                        <FolderOpen size={15} />
                        <span>导入 JSON</span>
                        <input
                          type="file"
                          accept="application/json"
                          className="hidden"
                          onChange={(e) => {
                            const f = e.target.files?.[0]
                            if (!f) return
                            const r = new FileReader()
                            r.onload = () => {
                              try {
                                const parsed = JSON.parse(String(r.result)) as PortfolioData
                                if (parsed.profile && Array.isArray(parsed.designCases)) {
                                  onChange(parsed)
                                  setStatusMsg({ type: 'ok', text: '导入成功' })
                                }
                              } catch {
                                setStatusMsg({ type: 'err', text: 'JSON 解析失败' })
                              }
                            }
                            r.readAsText(f)
                          }}
                        />
                      </label>
                      <button
                        type="button"
                        onClick={onResetDefault}
                        className="inline-flex h-10 items-center gap-2 rounded-full border border-red-200 bg-red-50 px-5 text-xs font-medium text-red-700"
                      >
                        <ArrowCounterClockwise size={15} />
                        <span>还原线上默认</span>
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
