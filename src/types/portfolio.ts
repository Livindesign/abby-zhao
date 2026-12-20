export type Lang = 'zh' | 'en'
export type ViewTrack = 'all' | 'design' | 'photo'
export type PhotoCategory = 'jewelry' | 'portrait' | 'event' | 'editorial'

export interface BilingualText {
  zh: string
  en: string
}

export interface MetricItem {
  id: string
  value: string
  label: BilingualText
  accent?: boolean
  track?: ViewTrack
}

export interface BlueprintStep {
  step: string
  title: BilingualText
  brief: BilingualText
  detail: BilingualText
  highlight?: boolean
}

export interface DesignCaseItem {
  id: string
  year: string
  category: BilingualText
  title: BilingualText
  subtitle: BilingualText
  role: BilingualText
  summary: BilingualText
  challenge: BilingualText
  approach: BilingualText
  outcome: BilingualText
  coverImage: string
  galleryImages: string[]
  metrics: { label: BilingualText; value: string }[]
  tags: string[]
  blueprintTitle?: BilingualText
  blueprintSteps?: BlueprintStep[]
}

export interface PhotoWorkItem {
  id: string
  category: PhotoCategory
  title: BilingualText
  client: BilingualText
  caption: BilingualText
  image: string
  aspect: 'portrait' | 'landscape'
  exif: string
  year: string
}

export interface ExperienceItem {
  id: string
  period: string
  yearMark: string
  location: BilingualText
  company: BilingualText
  role: BilingualText
  context: BilingualText
  highlights: BilingualText[]
  badge?: BilingualText
  track?: ViewTrack
}

export interface CapabilityCard {
  id: string
  indexLabel: string
  title: BilingualText
  description: BilingualText
  tools: string[]
  statValue?: string
  statLabel?: BilingualText
}

export interface EducationItem {
  id: string
  period: string
  school: BilingualText
  degree: BilingualText
  note?: BilingualText
}

export interface WalkthroughItem {
  id: string
  code: string
  title: BilingualText
  format: BilingualText
  description: BilingualText
}

export interface EncryptedPrivateVault {
  enabled: boolean
  salt: string
  iv: string
  ciphertext: string
  hint?: BilingualText
}

export interface PrivateContactPayload {
  email: string
  phone: string
  wechat: string
  portfolioPdfUrl: string
  resumeUrl: string
  note: string
}

export interface ProfileData {
  name: BilingualText
  monogram: string
  roleAll: BilingualText
  roleDesign: BilingualText
  rolePhoto: BilingualText
  location: BilingualText
  availability: BilingualText
  heroHeadlineLine1: BilingualText
  heroHeadlineLine2: BilingualText
  heroPhotoLine1: BilingualText
  heroPhotoLine2: BilingualText
  heroSubtextAll: BilingualText
  heroSubtextDesign: BilingualText
  heroSubtextPhoto: BilingualText
  manifesto: BilingualText
  bio: BilingualText
  xiaohongshu?: string
  behance?: string
  linkedin?: string
}

export interface SecurityMeta {
  adminPasswordHash: string
}

export interface PortfolioData {
  version: number
  updatedAt: string
  profile: ProfileData
  security: SecurityMeta
  privateVault: EncryptedPrivateVault
  metrics: MetricItem[]
  designCases: DesignCaseItem[]
  photoWorks: PhotoWorkItem[]
  experiences: ExperienceItem[]
  capabilities: CapabilityCard[]
  education: EducationItem[]
  walkthroughs: WalkthroughItem[]
}

export interface GitHubSyncConfig {
  owner: string
  repo: string
  branch: string
  token: string
}
