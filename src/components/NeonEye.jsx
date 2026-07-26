import { useEffect, useRef } from 'react'

const TOP_LID = 'M 28 82 C 55 42, 105 34, 148 54 C 160 60, 172 64, 184 58'
const BOTTOM_LID = 'M 28 82 C 55 100, 115 104, 168 76'
const HOOK = 'M 92 96 C 84 112, 86 126, 76 134 C 68 140, 58 136, 60 127 C 61 121, 67 120, 70 124'

function NeonLine({ d }) {
  return (
    <>
      <path d={d} fill="none" stroke="var(--accent)" strokeWidth={6} strokeLinecap="round" opacity={0.12} />
      <path d={d} fill="none" stroke="var(--accent)" strokeWidth={3} strokeLinecap="round" opacity={0.35} />
      <path d={d} fill="none" stroke="var(--accent)" strokeWidth={1.4} strokeLinecap="round" opacity={0.95} />
    </>
  )
}

export default function NeonEye({ size = 110 }) {
  const irisRef = useRef(null)
  const eyeRef = useRef(null)

  useEffect(() => {
    const iris = irisRef.current
    const eye = eyeRef.current
    if (!iris || !eye) return
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    const handleMouse = (e) => {
      const rect = eye.getBoundingClientRect()
      const cx = rect.left + rect.width / 2
      const cy = rect.top + rect.height / 2
      const dx = e.clientX - cx
      const dy = e.clientY - cy
      const dist = Math.sqrt(dx * dx + dy * dy)
      const ratio = Math.min(dist, 200) / 200
      const maxMove = 6
      const moveX = (dx / (dist || 1)) * maxMove * ratio
      const moveY = (dy / (dist || 1)) * maxMove * ratio
      iris.style.transform = `translate(${moveX}px, ${moveY}px)`
    }

    const handleLeave = () => {
      iris.style.transform = 'translate(0px, 0px)'
    }

    document.addEventListener('mousemove', handleMouse)
    document.addEventListener('mouseleave', handleLeave)
    return () => {
      document.removeEventListener('mousemove', handleMouse)
      document.removeEventListener('mouseleave', handleLeave)
    }
  }, [])

  return (
    <div ref={eyeRef} style={{
      width: size,
      height: size * 0.75,
      position: 'relative',
      filter: 'drop-shadow(0 0 6px var(--accent-40)) drop-shadow(0 0 16px var(--accent-20))',
      animation: 'neonFlicker 4s linear infinite',
    }}>
      <svg viewBox="0 0 200 150" width="100%" height="100%">
        <defs>
          <radialGradient id="irisGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="var(--accent)" stopOpacity={1} />
            <stop offset="55%" stopColor="var(--accent)" stopOpacity={0.8} />
            <stop offset="100%" stopColor="var(--accent)" stopOpacity={0} />
          </radialGradient>
        </defs>

        <NeonLine d={TOP_LID} />
        <NeonLine d={BOTTOM_LID} />
        <NeonLine d={HOOK} />

        <g ref={irisRef} style={{ transition: 'transform 0.12s cubic-bezier(0.16,1,0.3,1)' }}>
          <circle cx={105} cy={72} r={24} fill="url(#irisGlow)" opacity={0.5} />
          <circle cx={105} cy={72} r={15} fill="var(--accent)" />
        </g>
      </svg>
    </div>
  )
}
