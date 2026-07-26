export default function Taskbar() {
  return (
    <footer style={{
      position: 'fixed', bottom: 0, left: 0, width: '100%', height: 36,
      background: 'var(--surface-translucent)',
      backdropFilter: 'blur(8px)', WebkitBackdropFilter: 'blur(8px)',
      borderTop: '1px solid var(--border)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      zIndex: 10,
    }}>
      <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', letterSpacing: '0.03em' }}>
        <span style={{
          display: 'inline-block', width: 6, height: 6,
          background: 'var(--accent)', borderRadius: '50%',
          marginRight: '0.4rem', verticalAlign: 'middle',
          animation: 'haloPulse 2s ease-in-out infinite',
        }} />
        k11lly <span style={{ color: 'var(--accent-40)' }}>&copy;</span> {new Date().getFullYear()}
      </p>
    </footer>
  )
}
