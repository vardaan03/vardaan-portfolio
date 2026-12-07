import { AnimatePresence, motion } from 'framer-motion'
import Icon from './Icon'
import useCopy from '../hooks/useCopy'

export default function Ctas({ scene, onGo, onOpen }) {
  const [copied, copy] = useCopy()
  return (
    <div className="ctas">
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={scene.id}
          className="flex flex-wrap items-center gap-2.5 lg:justify-end"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0, transition: { delay: 0.15, duration: 0.4 } }}
          exit={{ opacity: 0, transition: { duration: 0.15 } }}
        >
          {scene.ctas.map(c => {
            const cls = `pill ${c.primary ? 'pill-solid' : 'pill-glass'}`
            if (c.copy) {
              const done = copied === c.copy
              const fail = copied === 'fail:' + c.copy
              return (
                <button key={c.label} className={cls} onClick={() => copy(c.copy)} title={c.copy}>
                  {done ? 'Copied ✓' : fail ? c.copy : c.label}
                  {!done && !fail && <Icon name="mail" size={15} />}
                </button>
              )
            }
            if (c.href) {
              const ext = c.href.startsWith('http')
              return (
                <a key={c.label} className={cls} href={c.href} target={ext ? '_blank' : undefined} rel={ext ? 'noreferrer' : undefined}>
                  {c.label}
                  <Icon name="arrow" size={15} />
                </a>
              )
            }
            return (
              <button key={c.label} className={cls} onClick={() => (c.open !== undefined ? onOpen(c.open) : onGo(c.to))}>
                {c.label}
                <Icon name={c.open !== undefined ? 'arrow' : 'right'} size={15} />
              </button>
            )
          })}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
