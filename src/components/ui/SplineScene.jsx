import { Suspense, lazy } from 'react'

const Spline = lazy(() => import('@splinetool/react-spline'))

export function SplineScene({ scene, className, style }) {
  return (
    <Suspense
      fallback={
        <div style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}>
          <span style={{
            width: 24,
            height: 24,
            border: '2px solid rgba(0,255,136,0.2)',
            borderTopColor: '#00ff88',
            borderRadius: '50%',
            animation: 'spin 0.8s linear infinite',
          }} />
        </div>
      }
    >
      <Spline
        scene={scene}
        className={className}
        style={style}
      />
    </Suspense>
  )
}
