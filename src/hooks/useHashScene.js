import { useCallback, useEffect, useState } from 'react'
import { scenes } from '../data/scenes'

const readHash = fallback => {
  const h = window.location.hash.replace('#', '')
  return scenes[h] ? h : fallback
}

export function useHashScene(fallback = 'overview') {
  const [id, setId] = useState(() => readHash(fallback))

  useEffect(() => {
    const sync = () => setId(readHash(fallback))
    window.addEventListener('hashchange', sync)
    return () => window.removeEventListener('hashchange', sync)
  }, [fallback])

  const go = useCallback(next => {
    if (!scenes[next]) return
    setId(next)
    if (window.location.hash.replace('#', '') !== next) {
      try {
        window.location.hash = next
      } catch (e) {}
    }
  }, [])

  return [id, go]
}
