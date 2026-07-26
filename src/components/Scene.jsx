export default function Scene({ children }) {
  return (
    <div style={{
      position: 'relative', zIndex: 1,
      width: '100%', height: '100vh',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
    }}>
      {children}
    </div>
  )
}
