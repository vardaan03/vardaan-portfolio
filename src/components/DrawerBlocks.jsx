export default function DrawerBlocks({ blocks }) {
  return blocks.map((b, i) => {
    if (b.type === 'stats') {
      return (
        <div key={i} className="grid grid-cols-2 gap-2.5 md:grid-cols-4">
          {b.items.map(s => (
            <div key={s.k} className="stat">
              <div className="font-display text-[26px] font-medium tracking-tight text-white">{s.k}</div>
              <div className="mt-1 text-[12px] leading-snug text-white/55">{s.v}</div>
            </div>
          ))}
        </div>
      )
    }

    if (b.type === 'pipeline') {
      return (
        <section key={i}>
          <h4 className="block-h">{b.heading}</h4>
          <ol className="pipeline">
            {b.items.map(([k, v], n) => (
              <li key={k}>
                <span className="step">{String(n + 1).padStart(2, '0')}</span>
                <span className="text-[13.5px] font-medium text-white">{k}</span>
                <span className="text-[12.5px] leading-snug text-white/55">{v}</span>
              </li>
            ))}
          </ol>
        </section>
      )
    }

    if (b.type === 'list') {
      return (
        <section key={i}>
          <h4 className="block-h">{b.heading}</h4>
          <div className="grid gap-2.5 md:grid-cols-2">
            {b.items.map(([k, v]) => (
              <div key={k} className="li">
                <div className="text-[14px] font-medium text-white">{k}</div>
                <div className="mt-1 text-[13px] leading-relaxed text-white/60">{v}</div>
              </div>
            ))}
          </div>
        </section>
      )
    }

    if (b.type === 'table') {
      return (
        <section key={i}>
          <h4 className="block-h">{b.heading}</h4>
          <div className="tbl">
            <div className="tbl-row tbl-head">
              {b.cols.map(c => <span key={c}>{c}</span>)}
            </div>
            {b.rows.map(r => (
              <div key={r[0]} className="tbl-row">
                <span className="text-white">{r[0]}</span>
                <span className="text-white/60">{r[1]}</span>
                <span className="font-display text-[15px] text-[var(--accent)]">{r[2]}</span>
              </div>
            ))}
          </div>
        </section>
      )
    }

    if (b.type === 'chips') {
      return (
        <section key={i}>
          <h4 className="block-h">{b.heading}</h4>
          <div className="flex flex-wrap gap-2">
            {b.items.map(c => <span key={c} className="chip chip-lg">{c}</span>)}
          </div>
        </section>
      )
    }

    if (b.type === 'note') {
      return (
        <p key={i} className="note">
          {b.text}
        </p>
      )
    }

    return null
  })
}
