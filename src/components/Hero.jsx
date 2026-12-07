import { AnimatePresence, motion } from 'framer-motion'

const wrap = {
  hide: {},
  show: { transition: { staggerChildren: 0.06 } },
  out: { transition: { staggerChildren: 0.03, staggerDirection: -1 } },
}

const rise = {
  hide: { y: '105%', opacity: 0, filter: 'blur(8px)' },
  show: { y: '0%', opacity: 1, filter: 'blur(0px)', transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
  out: { y: '-40%', opacity: 0, filter: 'blur(6px)', transition: { duration: 0.22, ease: 'easeIn' } },
}

const fade = {
  hide: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
  out: { opacity: 0, y: -6, transition: { duration: 0.18 } },
}

export default function Hero({ scene }) {
  return (
    <section className="hero" aria-live="polite">
      <AnimatePresence mode="wait" initial={false}>
        <motion.div key={scene.id} variants={wrap} initial="hide" animate="show" exit="out">
          <motion.div variants={fade} className="kicker">
            {scene.num && <span className="text-white/90">{scene.num}</span>}
            {scene.num && <span className="kicker-sep" />}
            <span>{scene.name || scene.kicker}</span>
            {scene.num && <span className="text-white/50">· {scene.kicker}</span>}
          </motion.div>

          <h1 className="hero-title">
            {scene.title.map((line, i) => (
              <span className="line" key={i}>
                <motion.span className="block" variants={rise}>
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p variants={fade} className="hero-sub">
            {scene.sub}
          </motion.p>
        </motion.div>
      </AnimatePresence>
    </section>
  )
}
