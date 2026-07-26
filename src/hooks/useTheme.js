import { useState, useEffect, useCallback } from 'react'

const KEY = 'k11lly-theme'

function isValid(t) {
  return ['system', 'light', 'dark'].includes(t)
}

function getStored() {
  try {
    const v = localStorage.getItem(KEY)
    return isValid(v) ? v : 'system'
  } catch {
    return 'system'
  }
}

function getSystem() {
  if (typeof window === 'undefined') return 'dark'
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export default function useTheme() {
  const [preference, setPreference] = useState(getStored)
  const [system, setSystem] = useState(getSystem)

  const resolvedTheme = preference === 'system' ? system : preference

  const setTheme = useCallback((t) => {
    if (!isValid(t)) return
    setPreference(t)
    try { localStorage.setItem(KEY, t) } catch {}
  }, [])

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', resolvedTheme)
  }, [resolvedTheme])

  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)')
    const handler = () => setSystem(getSystem())
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [])

  return { theme: preference, setTheme, resolvedTheme }
}
