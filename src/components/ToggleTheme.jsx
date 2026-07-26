import { useState, useEffect } from 'react'
import { MonitorCog, Sun, MoonStar } from 'lucide-react'
import { motion } from 'framer-motion'
import useTheme from '../hooks/useTheme'

const OPTIONS = [
  { icon: MonitorCog, value: 'system' },
  { icon: Sun, value: 'light' },
  { icon: MoonStar, value: 'dark' },
]

export default function ToggleTheme() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => { setMounted(true) }, [])

  if (!mounted) {
    return <div style={{ width: 96, height: 32 }} />
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 2,
        padding: 2,
        borderRadius: 6,
        border: '1px solid var(--border)',
        background: 'var(--surface)',
        backdropFilter: 'blur(8px)',
        WebkitBackdropFilter: 'blur(8px)',
      }}
      role="radiogroup"
    >
      {OPTIONS.map((option) => {
        const Icon = option.icon
        const isActive = theme === option.value
        return (
          <button
            key={option.value}
            onClick={() => setTheme(option.value)}
            role="radio"
            aria-checked={isActive}
            aria-label={`Switch to ${option.value} theme`}
            style={{
              position: 'relative',
              width: 28,
              height: 28,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: 4,
              border: 'none',
              background: 'transparent',
              cursor: 'pointer',
              color: isActive ? 'var(--accent)' : 'var(--text-muted)',
              transition: 'color 0.2s ease',
            }}
          >
            {isActive && (
              <motion.div
                layoutId="theme-option"
                transition={{ type: 'spring', bounce: 0.1, duration: 0.75 }}
                style={{
                  position: 'absolute',
                  inset: 0,
                  borderRadius: 4,
                  border: '1px solid var(--accent-30)',
                }}
              />
            )}
            <Icon size={14} style={{ position: 'relative' }} />
          </button>
        )
      })}
    </motion.div>
  )
}
