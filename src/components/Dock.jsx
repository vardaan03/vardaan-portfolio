import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import Icon from './Icon'
import { projects } from '../data/scenes'

export default function Dock({ active, onPick }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current?.querySelector('[data-on="true"]')
    if (el && window.innerWidth < 1024) el.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' })
  }, [active])

  return (
    <nav className="dock" ref={ref} aria-label="Projects">
      {projects.map(p => {
        const on = active === p.id
        return (
          <button key={p.id} className={`dock-item ${on ? 'is-on' : ''}`} data-on={on} onClick={() => onPick(p.id)} aria-pressed={on}>
            {on && <motion.span layoutId="dockline" className="dock-line" transition={{ type: 'spring', stiffness: 380, damping: 34 }} />}
            <span className="dock-icon">
              <Icon name={p.icon} size={15} />
            </span>
            <span className="flex min-w-0 flex-col items-start">
              <span className="text-[13px] text-white">
                <span className="mr-1.5 tabular-nums text-white/45">{p.num}</span>
                {p.name}
              </span>
              <span className="truncate text-[11.5px] text-white/50">{p.dockTag}</span>
            </span>
          </button>
        )
      })}
    </nav>
  )
}
