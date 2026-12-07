import { AnimatePresence, motion } from 'framer-motion'
import HudCard from './HudCard'
import { projects } from '../data/scenes'

export default function Hud({ scene, openIdx, onOpen, onGo }) {
  const idx = projects.findIndex(p => p.id === scene.id)
  const label = idx >= 0 ? `${scene.num} / ${String(projects.length).padStart(2, '0')}` : scene.kicker

  return (
    <aside className="hud" aria-label="Details">
      <div className="hud-head">
        <span className="flex items-center gap-2">
          <span className="pulse" />
          Now viewing
        </span>
        <span className="tabular-nums text-white/70">{label}</span>
      </div>

      <AnimatePresence mode="popLayout" initial={false}>
        <motion.div
          key={scene.id}
          className="flex flex-col gap-3"
          initial={{ opacity: 0, x: 28, filter: 'blur(6px)' }}
          animate={{ opacity: 1, x: 0, filter: 'blur(0px)', transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: 0.05 } }}
          exit={{ opacity: 0, x: -16, filter: 'blur(4px)', transition: { duration: 0.2 } }}
        >
          {scene.cards.map((card, i) =>
            openIdx === i ? (
              <div key={i} className="hud-card is-ghost" aria-hidden="true" />
            ) : (
              <HudCard
                key={i}
                card={card}
                seed={i + 1 + (idx + 1) * 3}
                layoutId={card.drawer ? `card-${scene.id}-${i}` : undefined}
                onOpen={() => onOpen(i)}
                onGo={onGo}
                placeholder={scene.placeholder}
              />
            )
          )}
        </motion.div>
      </AnimatePresence>
    </aside>
  )
}
