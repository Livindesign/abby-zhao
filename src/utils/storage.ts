import { defaultPortfolio } from '../data/defaultPortfolio'
import type { PortfolioData } from '../types/portfolio'

const LOCAL_STORAGE_KEY = 'abby_zhao_portfolio_data_v1'

export function loadLocalDraft(): PortfolioData | null {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as PortfolioData
    if (parsed && parsed.profile && Array.isArray(parsed.designCases)) {
      return parsed
    }
    return null
  } catch {
    return null
  }
}

export function saveLocalDraft(data: PortfolioData): void {
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(data))
  } catch (err) {
    console.warn('本地缓存空间不足，建议同步至 GitHub 或导出 JSON：', err)
  }
}

export function clearLocalDraft(): void {
  localStorage.removeItem(LOCAL_STORAGE_KEY)
}

export async function fetchPublishedPortfolio(): Promise<PortfolioData> {
  try {
    const res = await fetch(`./data/portfolio.json?t=${Date.now()}`, {
      cache: 'no-store',
    })
    if (res.ok) {
      const json = (await res.json()) as PortfolioData
      if (json && json.profile && Array.isArray(json.designCases)) {
        return json
      }
    }
  } catch {
    // 离线回退默认数据
  }
  return defaultPortfolio
}

export function downloadPortfolioJson(data: PortfolioData): void {
  const blob = new Blob([JSON.stringify(data, null, 2)], {
    type: 'application/json;charset=utf-8',
  })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `abby-zhao-portfolio-${data.updatedAt || 'backup'}.json`
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}
