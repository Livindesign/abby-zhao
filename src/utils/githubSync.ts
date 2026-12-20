import type { GitHubSyncConfig, PortfolioData } from '../types/portfolio'

const GH_CONFIG_KEY = 'abby_zhao_portfolio_gh_v1'

export function loadGitHubConfig(): GitHubSyncConfig {
  try {
    const raw = localStorage.getItem(GH_CONFIG_KEY)
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<GitHubSyncConfig>
      return {
        owner: parsed.owner || 'Livindesign',
        repo: parsed.repo || 'abby-zhao',
        branch: parsed.branch || 'gh-pages',
        token: parsed.token || '',
      }
    }
  } catch {
    // 忽略读取异常
  }
  return {
    owner: 'Livindesign',
    repo: 'abby-zhao',
    branch: 'gh-pages',
    token: '',
  }
}

export function saveGitHubConfig(config: GitHubSyncConfig): void {
  localStorage.setItem(GH_CONFIG_KEY, JSON.stringify(config))
}

function toBase64Utf8(str: string): string {
  const bytes = new TextEncoder().encode(str)
  let binary = ''
  bytes.forEach((b) => {
    binary += String.fromCharCode(b)
  })
  return btoa(binary)
}

async function getFileSha(config: GitHubSyncConfig, path: string): Promise<string | undefined> {
  const url = `https://api.github.com/repos/${config.owner}/${config.repo}/contents/${path}?ref=${encodeURIComponent(config.branch)}`
  const res = await fetch(url, {
    headers: {
      Authorization: `Bearer ${config.token}`,
      Accept: 'application/vnd.github+json',
    },
  })
  if (res.status === 404) return undefined
  if (!res.ok) throw new Error(`查询文件失败 (${res.status})`)
  const json = (await res.json()) as { sha?: string }
  return json.sha
}

async function putGitHubFile(
  config: GitHubSyncConfig,
  path: string,
  base64Content: string,
  message: string
): Promise<void> {
  const sha = await getFileSha(config, path)
  const url = `https://api.github.com/repos/${config.owner}/${config.repo}/contents/${path}`
  const res = await fetch(url, {
    method: 'PUT',
    headers: {
      Authorization: `Bearer ${config.token}`,
      Accept: 'application/vnd.github+json',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      message,
      content: base64Content,
      branch: config.branch,
      ...(sha ? { sha } : {}),
    }),
  })
  if (!res.ok) {
    const errText = await res.text()
    throw new Error(`提交 ${path} 失败 (${res.status}): ${errText.slice(0, 160)}`)
  }
}

export async function publishPortfolioToGitHub(
  data: PortfolioData,
  config: GitHubSyncConfig,
  onProgress?: (msg: string) => void
): Promise<{ publishedData: PortfolioData; uploadedCount: number }> {
  if (!config.token.trim()) {
    throw new Error('请先填写具备当前仓库 Contents 写权限的 GitHub Token')
  }

  const cloned: PortfolioData = JSON.parse(JSON.stringify(data))
  let uploadedCount = 0

  const uploadIfDataUrl = async (imgUrl: string, prefix: string): Promise<string> => {
    if (!imgUrl || !imgUrl.startsWith('data:image/')) return imgUrl
    const match = imgUrl.match(/^data:image\/([a-zA-Z0-9+]+);base64,(.+)$/)
    if (!match) return imgUrl
    const ext = match[1] === 'jpeg' ? 'jpg' : match[1]
    const base64 = match[2]
    const fileName = `${prefix}-${Date.now().toString(36)}-${uploadedCount + 1}.${ext}`
    const repoPath = `uploads/${fileName}`
    onProgress?.(`正在上传高清作品图 ${fileName}...`)
    await putGitHubFile(config, repoPath, base64, `chore(gallery): upload ${fileName}`)
    uploadedCount += 1
    return `./uploads/${fileName}`
  }

  for (let i = 0; i < cloned.designCases.length; i += 1) {
    const c = cloned.designCases[i]
    c.coverImage = await uploadIfDataUrl(c.coverImage, `case-${c.id || i}`)
    for (let j = 0; j < c.galleryImages.length; j += 1) {
      c.galleryImages[j] = await uploadIfDataUrl(c.galleryImages[j], `case-g-${i}-${j}`)
    }
  }

  for (let i = 0; i < cloned.photoWorks.length; i += 1) {
    const p = cloned.photoWorks[i]
    p.image = await uploadIfDataUrl(p.image, `photo-${p.category || 'work'}-${i}`)
  }

  cloned.updatedAt = new Date().toISOString().slice(0, 10)
  onProgress?.('正在推送 data/portfolio.json...')
  await putGitHubFile(
    config,
    'data/portfolio.json',
    toBase64Utf8(JSON.stringify(cloned, null, 2)),
    `content(portfolio): update Abby Zhao portfolio (${cloned.updatedAt})`
  )

  return { publishedData: cloned, uploadedCount }
}
