import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, MotionConfig } from 'framer-motion'
import Aura from './components/Aura'
import Fluted from './components/Fluted'
import TopBar from './components/TopBar'
import Hero from './components/Hero'
import Ctas from './components/Ctas'
import Hud from './components/Hud'
import Dock from './components/Dock'
import Drawer from './components/Drawer'
import { scenes, projectIds } from './data/scenes'
import { useHashScene } from './hooks/useHashScene'
import useKeys from './hooks/useKeys'

export default function App() {
  const [sceneId, setSceneId] = useHashScene('overview')
  const [drawer, setDrawer] = useState(null)
  const scene = scenes[sceneId] || scenes.overview
  const t = scene.theme

  const go = useCallback(
    id => {
      setDrawer(null)
      setSceneId(id)
    },
    [setSceneId]
  )

  const open = useCallback(i => {
    if (!scene.cards[i]?.drawer) return
    setDrawer({ origin: i, tab: i })
  }, [scene])

  useEffect(() => setDrawer(null), [sceneId])

  useEffect(() => {
    document.body.style.overflow = drawer ? 'hidden' : ''
  }, [drawer])

  const onKey = useCallback(
    e => {
      if (e.key === 'Escape') return setDrawer(null)
      if (drawer) return
      const n = Number(e.key)
      if (n >= 1 && n <= projectIds.length) return go(projectIds[n - 1])
      const at = projectIds.indexOf(sceneId)
      if (at < 0) return
      if (e.key === 'ArrowRight') go(projectIds[(at + 1) % projectIds.length])
      if (e.key === 'ArrowLeft') go(projectIds[(at - 1 + projectIds.length) % projectIds.length])
    },
    [drawer, go, sceneId]
  )
  useKeys(onKey)

  const vars = {
    '--base1': t.base1,
    '--base2': t.base2,
    '--a1': t.a1,
    '--a2': t.a2,
    '--accent': t.accent,
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="app" style={vars}>
        <Aura theme={t} />
        <Fluted />

        <div className="shell">
          <TopBar
            activeNav={scene.nav}
            onNav={go}
            onQuick={() => go(sceneId === 'socials' ? 'overview' : 'socials')}
          />

          <main className="stage">
            <Hero scene={scene} />
            <Hud scene={scene} openIdx={drawer?.origin} onOpen={open} onGo={go} />
            <Ctas scene={scene} onGo={go} onOpen={open} />
          </main>

          <Dock active={sceneId} onPick={go} />
        </div>

        <AnimatePresence>
          {drawer && (
            <Drawer
              key={`${sceneId}-${drawer.origin}`}
              scene={scene}
              origin={drawer.origin}
              tab={drawer.tab}
              setTab={tab => setDrawer(d => ({ ...d, tab }))}
              onClose={() => setDrawer(null)}
              onGo={go}
            />
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  )
}
