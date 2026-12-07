import { useCallback, useEffect, useRef, useState } from 'react'

export default function useCopy() {
  const [copied, setCopied] = useState(null)
  const t = useRef()

  useEffect(() => () => clearTimeout(t.current), [])

  const copy = useCallback(async text => {
    let ok = false
    try {
      await navigator.clipboard.writeText(text)
      ok = true
    } catch (e) {
      try {
        const ta = document.createElement('textarea')
        ta.value = text
        ta.style.position = 'fixed'
        ta.style.opacity = '0'
        document.body.appendChild(ta)
        ta.select()
        ok = document.execCommand('copy')
        ta.remove()
      } catch (err) {}
    }
    setCopied(ok ? text : 'fail:' + text)
    clearTimeout(t.current)
    t.current = setTimeout(() => setCopied(null), 2200)
  }, [])

  return [copied, copy]
}
