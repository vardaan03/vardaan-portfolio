import { motion } from 'framer-motion'
import Icon from './Icon'
import { profile } from '../data/profile'

const tabs = [
  { id: 'overview', label: 'Overview' },
  { id: 'projects', label: 'Projects', plus: true },
  { id: 'lab', label: 'Lab' },
  { id: 'socials', label: 'Socials' },
]

export default function TopBar({ activeNav, onNav, onQuick }) {
  return (
    <header className="topbar">
      <button className="identity" onClick={() => onNav('overview')} aria-label="Back to overview">
        <span className="mark">V</span>
        <span className="flex flex-col items-start leading-tight">
          <span className="font-display text-[15px] font-medium tracking-tight text-white">{profile.name}</span>
          <span className="flex items-center gap-1.5 text-[11px] text-white/60">
            <span className="live-dot" />
            {profile.status}
          </span>
        </span>
      </button>

      <nav className="navpill" aria-label="Views">
        {tabs.map(t => {
          const on = activeNav === t.id
          return (
            <button
              key={t.id}
              onClick={() => onNav(t.id)}
              className={`navbtn ${on ? 'is-on' : ''}`}
              aria-current={on ? 'page' : undefined}
            >
              {on && <motion.span layoutId="navglow" className="navglow" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />}
              <span className="relative">
                {t.label}
                {t.plus && <span className="ml-0.5 opacity-60">+</span>}
              </span>
            </button>
          )
        })}
      </nav>

      <button className={`quick ${activeNav === 'socials' ? 'is-on' : ''}`} onClick={onQuick} aria-label="Socials and credentials">
        <Icon name="at" size={17} />
      </button>
    </header>
  )
}
