import { useCallback, useEffect, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { defaultPortfolio } from './data/defaultPortfolio'
import type {
  DesignCaseItem,
  Lang,
  PhotoWorkItem,
  PortfolioData,
  ViewTrack,
} from './types/portfolio'
import {
  clearLocalDraft,
  fetchPublishedPortfolio,
  loadLocalDraft,
  saveLocalDraft,
} from './utils/storage'
import { isAdminUnlocked, setAdminUnlocked } from './utils/security'
import { ShutterPreloader } from './components/ShutterPreloader'
import { PrecisionCursor } from './components/PrecisionCursor'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { EditorialManifesto } from './components/EditorialManifesto'
import { DesignCasesCinema } from './components/DesignCasesCinema'
import { PhotographyGallery } from './components/PhotographyGallery'
import { LightboxViewer } from './components/LightboxViewer'
import { TrajectoryList } from './components/TrajectoryList'
import { CraftAccordion } from './components/CraftAccordion'
import { SecureFooter } from './components/SecureFooter'
import { CaseDrawer } from './components/CaseDrawer'
import { AdminGateModal } from './components/AdminGateModal'
import { StudioDrawer } from './components/StudioDrawer'

gsap.registerPlugin(ScrollTrigger)
ScrollTrigger.config({ ignoreMobileResize: true })

function getInitialTrack(): ViewTrack {
  const mode = new URLSearchParams(window.location.search).get('mode')
  if (mode === 'design' || mode === 'photo') return mode
  return 'all'
}

export function App() {
  const [lang, setLang] = useState<Lang>('zh')
  const [track, setTrack] = useState<ViewTrack>(getInitialTrack)
  const [stageReady, setStageReady] = useState(false)
  const [data, setData] = useState<PortfolioData>(() => loadLocalDraft() || defaultPortfolio)
  const [selectedCase, setSelectedCase] = useState<DesignCaseItem | null>(null)
  const [lightboxState, setLightboxState] = useState<{
    list: PhotoWorkItem[]
    index: number | null
  }>({ list: [], index: null })
  const [gateOpen, setGateOpen] = useState(false)
  const [studioOpen, setStudioOpen] = useState(false)

  useEffect(() => {
    if (loadLocalDraft()) return
    fetchPublishedPortfolio().then((remote) => setData(remote))
  }, [])

  useEffect(() => {
    const id = window.requestAnimationFrame(() => ScrollTrigger.refresh())
    return () => window.cancelAnimationFrame(id)
  }, [lang, track, data.designCases.length, data.photoWorks.length])

  const triggerAdminEntry = useCallback(() => {
    if (isAdminUnlocked()) setStudioOpen(true)
    else setGateOpen(true)
  }, [])

  useEffect(() => {
    const checkHash = () => {
      if (window.location.hash === '#studio') {
        triggerAdminEntry()
        window.history.replaceState(null, '', window.location.pathname + window.location.search)
      }
    }
    checkHash()
    window.addEventListener('hashchange', checkHash)

    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'l') {
        e.preventDefault()
        triggerAdminEntry()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('hashchange', checkHash)
      window.removeEventListener('keydown', onKey)
    }
  }, [triggerAdminEntry])

  const handleDataChange = (next: PortfolioData) => {
    setData(next)
    saveLocalDraft(next)
  }

  return (
    <div className="min-h-screen bg-[#F3EFE7] text-[#171513]">
      <ShutterPreloader onDone={() => setStageReady(true)} />
      <PrecisionCursor />

      <Navbar
        profile={data.profile}
        lang={lang}
        track={track}
        onChangeTrack={setTrack}
        onToggleLang={() => setLang((prev) => (prev === 'zh' ? 'en' : 'zh'))}
        onSecretTrigger={triggerAdminEntry}
      />

      <main className="w-full max-w-full overflow-x-clip">
        <Hero
          profile={data.profile}
          metrics={data.metrics}
          photos={data.photoWorks}
          lang={lang}
          track={track}
          onChangeTrack={setTrack}
          onOpenPhoto={(index) =>
            setLightboxState({ list: data.photoWorks, index })
          }
          ready={stageReady}
        />

        <EditorialManifesto profile={data.profile} lang={lang} />

        {/* 全览/商业摄影模式：先步入深黑摄影暗房大展，再切换回暖宣纸设计卷宗，空间反差极具画册感 */}
        {track === 'design' ? (
          <DesignCasesCinema
            cases={data.designCases}
            lang={lang}
            onSelectCase={(item) => setSelectedCase(item)}
          />
        ) : (
          <>
            <PhotographyGallery
              photos={data.photoWorks}
              lang={lang}
              onOpenLightbox={(list, index) => setLightboxState({ list, index })}
            />
            {track === 'all' && (
              <DesignCasesCinema
                cases={data.designCases}
                lang={lang}
                onSelectCase={(item) => setSelectedCase(item)}
              />
            )}
          </>
        )}

        <TrajectoryList experiences={data.experiences} lang={lang} />
        <CraftAccordion capabilities={data.capabilities} lang={lang} />
        <SecureFooter
          profile={data.profile}
          education={data.education}
          walkthroughs={data.walkthroughs}
          privateVault={data.privateVault}
          lang={lang}
          updatedAt={data.updatedAt}
        />
      </main>

      <CaseDrawer
        item={selectedCase}
        lang={lang}
        onClose={() => setSelectedCase(null)}
      />

      <LightboxViewer
        photos={lightboxState.list}
        activeIndex={lightboxState.index}
        lang={lang}
        onChangeIndex={(next) => setLightboxState((s) => ({ ...s, index: next }))}
        onClose={() => setLightboxState({ list: [], index: null })}
      />

      <AdminGateModal
        open={gateOpen}
        expectedPasswordHash={data.security?.adminPasswordHash || ''}
        onSuccess={() => {
          setGateOpen(false)
          setStudioOpen(true)
        }}
        onClose={() => setGateOpen(false)}
      />

      <StudioDrawer
        open={studioOpen}
        data={data}
        onChange={handleDataChange}
        onResetDefault={() => {
          clearLocalDraft()
          fetchPublishedPortfolio().then((remote) => setData(remote))
        }}
        onLogout={() => {
          setAdminUnlocked(false)
          setStudioOpen(false)
        }}
        onClose={() => setStudioOpen(false)}
      />
    </div>
  )
}

export default App
