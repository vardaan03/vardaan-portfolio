import { useMemo } from 'react'

export default function Ticks({ seed = 1, count = 34 }) {
  const bars = useMemo(
    () => Array.from({ length: count }, (_, i) => 0.22 + Math.abs(Math.sin(i * 1.37 + seed * 2.1)) * 0.78),
    [seed, count]
  )

  return (
    <div className="ticks" aria-hidden="true">
      {bars.map((h, i) => (
        <span
          key={i}
          className={i % 7 === 3 ? 'hot' : ''}
          style={{ height: `${Math.round(h * 100)}%`, animationDelay: `${(i * 73) % 1400}ms` }}
        />
      ))}
    </div>
  )
}
