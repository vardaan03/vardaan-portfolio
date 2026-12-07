export default function Aura({ theme }) {
  const [ox, oy] = theme.orb || [62, 34]

  return (
    <div className="aura" aria-hidden="true">
      <div className="aura-base" />
      <div className="orb-wrap" style={{ left: `${ox}%`, top: `${oy}%` }}>
        <div className="orb orb-a" />
      </div>
      <div className="orb-wrap" style={{ left: `${ox - 22}%`, top: `${oy + 30}%` }}>
        <div className="orb orb-b" />
      </div>
      <div className="orb-wrap" style={{ left: `${ox + 18}%`, top: `${oy - 24}%` }}>
        <div className="orb orb-c" />
      </div>
      <div className="figure-wrap" style={{ left: `${ox - 4}%` }}>
        <div className="figure figure-ghost l" />
        <div className="figure figure-ghost r" />
        <div className="figure" />
      </div>
      <div className="vignette" />
    </div>
  )
}
