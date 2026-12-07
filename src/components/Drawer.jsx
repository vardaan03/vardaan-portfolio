import { useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Icon from './Icon'
import DrawerBlocks from './DrawerBlocks'

export default function Drawer({ scene, origin, tab, setTab, onClose, onGo }) {
  const closeRef = useRef(null)
  const scrollRef = useRef(null)
  const tabs = scene.cards.map((c, i) => ({ c, i })).filter(t => t.c.drawer)
  const d = scene.cards[tab]?.drawer

  useEffect(() => {
    const t = setTimeout(() => closeRef.current?.focus({ preventScroll: true }), 350)
    return () => clearTimeout(t)
  }, [])

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0 })
  }, [tab])

  if (!d) return null

  return (
    <>
      <motion.div
        className="drawer-backdrop"
        onClick={onClose}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      />
      <motion.div
        layoutId={`card-${scene.id}-${origin}`}
        className="drawer"
        role="dialog"
        aria-modal="true"
        aria-label={d.title}
        transition={{ type: 'spring', stiffness: 240, damping: 30 }}
      >
        <motion.div
          className="flex h-full min-h-0 flex-col"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, transition: { delay: 0.18, duration: 0.3 } }}
          exit={{ opacity: 0, transition: { duration: 0.1 } }}
        >
          <div className="drawer-top">
            <div className="flex min-w-0 flex-wrap items-center gap-1.5">
              {tabs.length > 1 &&
                tabs.map(t => (
                  <button key={t.i} className={`dtab ${t.i === tab ? 'is-on' : ''}`} onClick={() => setTab(t.i)}>
                    {t.c.tag}
                  </button>
                ))}
              {tabs.length <= 1 && <span className="tag">{scene.cards[tab].tag}</span>}
            </div>
            <button ref={closeRef} className="quick" onClick={onClose} aria-label="Close details">
              <Icon name="close" size={16} />
            </button>
          </div>

          <div ref={scrollRef} className="drawer-scroll">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={tab}
                className="flex flex-col gap-7"
                initial={{ opacity: 0, x: 18 }}
                animate={{ opacity: 1, x: 0, transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] } }}
                exit={{ opacity: 0, x: -12, transition: { duration: 0.15 } }}
              >
                <header className="max-w-2xl">
                  <div className="text-[11.5px] uppercase tracking-[0.16em] text-[var(--accent)]">{d.eyebrow}</div>
                  <h2 className="mt-2 font-display text-[clamp(1.8rem,3.4vw,2.8rem)] font-medium leading-[1.05] tracking-[-0.03em] text-white">
                    {d.title}
                  </h2>
                  <p className="mt-3 text-[14.5px] leading-relaxed text-white/65">{d.intro}</p>
                  {d.goto && (
                    <button className="pill pill-solid mt-5" onClick={() => onGo(d.goto.to)}>
                      {d.goto.label} <Icon name="right" size={15} />
                    </button>
                  )}
                </header>
                <DrawerBlocks blocks={d.blocks} />
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      </motion.div>
    </>
  )
}
