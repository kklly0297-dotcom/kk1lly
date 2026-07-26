export function Card({ className, style, children, ...props }) {
  return (
    <div
      className={className}
      style={{
        borderRadius: 16,
        border: '1px solid var(--border)',
        background: 'var(--surface)',
        color: 'var(--text-primary)',
        boxShadow: '0 4px 24px rgba(0,0,0,0.4)',
        ...style,
      }}
      {...props}
    >
      {children}
    </div>
  )
}

export function CardHeader({ className, style, children, ...props }) {
  return (
    <div
      className={className}
      style={{ display: 'flex', flexDirection: 'column', gap: 6, padding: '1.5rem 1.5rem 0', ...style }}
      {...props}
    >
      {children}
    </div>
  )
}

export function CardTitle({ className, style, children, ...props }) {
  return (
    <h3
      className={className}
      style={{ fontSize: '1.5rem', fontWeight: 600, lineHeight: 1.2, letterSpacing: '-0.02em', ...style }}
      {...props}
    >
      {children}
    </h3>
  )
}

export function CardDescription({ className, style, children, ...props }) {
  return (
    <p
      className={className}
      style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', ...style }}
      {...props}
    >
      {children}
    </p>
  )
}

export function CardContent({ className, style, children, ...props }) {
  return (
    <div
      className={className}
      style={{ padding: '0 1.5rem 1.5rem', ...style }}
      {...props}
    >
      {children}
    </div>
  )
}

export function CardFooter({ className, style, children, ...props }) {
  return (
    <div
      className={className}
      style={{ display: 'flex', alignItems: 'center', padding: '0 1.5rem 1.5rem', ...style }}
      {...props}
    >
      {children}
    </div>
  )
}
