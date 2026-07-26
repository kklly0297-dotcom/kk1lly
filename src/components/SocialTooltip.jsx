import { useState } from 'react'

const FILL_COLOR = 'var(--accent)'

export default function SocialTooltip({ items = [] }) {
  const [hovered, setHovered] = useState(null)

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 16,
    }}>
      {items.map((item, index) => {
        const isHovered = hovered === index
        const Icon = item.icon
        return (
          <div
            key={item.id || index}
            style={{ position: 'relative' }}
            onMouseEnter={() => setHovered(index)}
            onMouseLeave={() => setHovered(null)}
          >
            <a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={item.label}
              style={{
                position: 'relative',
                width: 48,
                height: 48,
                borderRadius: '50%',
                background: 'var(--surface)',
                border: '1px solid var(--border)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                overflow: 'hidden',
                transition: 'all 0.3s var(--ease-out)',
                cursor: 'pointer',
                textDecoration: 'none',
                boxShadow: isHovered ? '0 0 20px var(--accent-15)' : 'none',
              }}
            >
              <div style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                width: '100%',
                height: isHovered ? '100%' : '0%',
                background: FILL_COLOR,
                transition: 'height 0.3s var(--ease-out)',
              }} />
              <Icon
                size={22}
                style={{
                  position: 'relative',
                  zIndex: 1,
                  color: isHovered ? 'var(--bg)' : 'var(--accent-70)',
                  transition: 'color 0.3s var(--ease-out)',
                }}
              />
            </a>

            <div style={{
              position: 'absolute',
              bottom: -36,
              left: '50%',
              transform: 'translateX(-50%)',
              padding: '4px 10px',
              fontSize: '0.75rem',
              color: 'var(--bg)',
              background: FILL_COLOR,
              borderRadius: 4,
              whiteSpace: 'nowrap',
              opacity: isHovered ? 1 : 0,
              visibility: isHovered ? 'visible' : 'hidden',
              transition: 'all 0.3s var(--ease-out)',
              pointerEvents: 'none',
            }}>
              {item.label}
            </div>
          </div>
        )
      })}
    </div>
  )
}
