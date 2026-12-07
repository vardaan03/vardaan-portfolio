import { motion } from 'framer-motion'
import Icon from './Icon'
import Ticks from './Ticks'
import useCopy from '../hooks/useCopy'
import { projects } from '../data/scenes'

const stop = e => e.stopPropagation()

function Body({ card, onGo }) {
  const [copied, copy] = useCopy()
  if (card.kind === 'index') {
    return (
      <ul className="mt-3 flex flex-col">
        {projects.map(p => (
          <li key={p.id}>
            <button className="row" onClick={e => { stop(e); onGo(p.id) }}>
              <span className="text-[11px] tabular-nums text-white/45">{p.num}</span>
              <span className="flex-1 text-left text-[13.5px] text-white/90">{p.name}</span>
              <span className="hidden text-[11.5px] text-white/45 sm:inline">{p.dockTag}</span>
              <Icon name="right" size={13} className="text-white/40" />
            </button>
          </li>
        ))}
      </ul>
    )
  }

  if (card.kind === 'chips') {
    return (
      <div className="mt-3.5 flex flex-wrap gap-1.5">
        {card.items.map(x => (
          <span key={x} className="chip">{x}</span>
        ))}
      </div>
    )
  }

  if (card.kind === 'rows') {
    return (
      <ul className="mt-3 flex flex-col">
        {card.items.map(r => (
          <li key={r.k}>
            <button className="row" onClick={e => { stop(e); onGo(r.to) }}>
              <span className="flex flex-1 flex-col text-left">
                <span className="text-[13.5px] text-white/90">{r.k}</span>
                <span className="text-[11.5px] text-white/50">{r.v}</span>
              </span>
              <Icon name="right" size={13} className="text-white/40" />
            </button>
          </li>
        ))}
      </ul>
    )
  }

  if (card.kind === 'socials') {
    const wide = card.items.filter(x => x.wide)
    const rest = card.items.filter(x => !x.wide)
    return (
      <div className="mt-3.5 flex flex-col gap-2">
        {wide.map(s => (
          <button key={s.label} onClick={e => { stop(e); copy(s.copy) }} className="social text-left">
            <Icon name={s.icon} size={16} />
            <span className="flex min-w-0 flex-col items-start">
              <span className="text-[13px] text-white">{copied === s.copy ? 'Copied ✓' : s.label}</span>
              <span className="break-all text-[11.5px] text-white/60 select-all">{s.handle}</span>
            </span>
          </button>
        ))}
        <div className="grid grid-cols-3 gap-2">
          {rest.map(s => (
            <a key={s.label} href={s.href} target="_blank" rel="noreferrer" onClick={stop} className="social social-col">
              <Icon name={s.icon} size={16} />
              <span className="mt-2 text-[12.5px] text-white">{s.label}</span>
              <span className="w-full truncate text-[10.5px] text-white/50">{s.handle}</span>
            </a>
          ))}
        </div>
      </div>
    )
  }

  if (card.kind === 'badges') {
    return (
      <div className="mt-3.5 grid grid-cols-2 gap-2">
        {card.items.map(b => (
          <div key={b.k} className="badge">
            <span className="badge-dot" />
            <span className="text-[12.5px] text-white">{b.k}</span>
            <span className="text-[11px] leading-snug text-white/50">{b.v}</span>
          </div>
        ))}
      </div>
    )
  }

  return (
    <>
      <h3 className="mt-3 font-display text-[19px] font-medium leading-tight tracking-tight text-white">{card.title}</h3>
      <p className="mt-1.5 text-[13px] leading-relaxed text-white/65">{card.body}</p>
      {card.stack && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {card.stack.map(s => (
            <span key={s} className="chip">{s}</span>
          ))}
        </div>
      )}
      {(card.links || card.goto) && (
        <div className="mt-3.5 flex flex-wrap gap-2">
          {card.links?.map(l => (
            <a key={l.label} href={l.href} target="_blank" rel="noreferrer" onClick={stop} className="pill pill-mini">
              {l.label} <Icon name="arrow" size={13} />
            </a>
          ))}
          {card.goto && (
            <button onClick={e => { stop(e); onGo(card.goto.to) }} className="pill pill-mini">
              {card.goto.label} <Icon name="right" size={13} />
            </button>
          )}
        </div>
      )}
    </>
  )
}

export default function HudCard({ card, layoutId, seed, onOpen, onGo, placeholder }) {
  const openable = !!card.drawer

  return (
    <motion.article
      layoutId={layoutId}
      className={`hud-card ${openable ? 'is-openable' : ''}`}
      onClick={openable ? onOpen : undefined}
      onKeyDown={openable ? e => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), onOpen()) : undefined}
      role={openable ? 'button' : undefined}
      tabIndex={openable ? 0 : undefined}
      aria-label={openable ? `${card.tag}: ${card.title}. Open details` : undefined}
      transition={{ type: 'spring', stiffness: 260, damping: 32 }}
    >
      <div className="flex items-center justify-between gap-3">
        <span className="tag">{card.tag}</span>
        <span className="flex items-center gap-2">
          <span className={`chip-sm ${placeholder ? 'is-dim' : ''}`}>{card.chip}</span>
          {openable && (
            <span className="expand">
              <Icon name="expand" size={12} />
            </span>
          )}
        </span>
      </div>
      <Body card={card} onGo={onGo} />
      <Ticks seed={seed} />
    </motion.article>
  )
}
