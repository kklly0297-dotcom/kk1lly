import Particles from './components/Particles'
import Scene from './components/Scene'
import ProfileCard from './components/ProfileCard'
import NeonEye from './components/NeonEye'
import ToggleTheme from './components/ToggleTheme'
import Taskbar from './components/Taskbar'
import useTheme from './hooks/useTheme'
import './App.css'

export default function App() {
  useTheme()

  return (
    <>
      <div className="portal-overlay" />
      <Particles />
      <div style={{
        position: 'fixed', pointerEvents: 'none', zIndex: -1,
        bottom: '-20%', left: '-10%', width: '120%', height: '50%',
        background: 'linear-gradient(to top, var(--accent-03) 0%, transparent 60%)',
        animation: 'fogRight 18s ease-in-out infinite alternate',
        opacity: 0.6,
      }} />
      <div style={{
        position: 'fixed', pointerEvents: 'none', zIndex: -1,
        top: '20%', left: '-20%', width: '140%', height: '40%',
        background: 'radial-gradient(ellipse at center, var(--accent-04) 0%, transparent 70%)',
        animation: 'fogLeft 22s ease-in-out infinite alternate',
        opacity: 0.5,
      }} />
      <div style={{
        position: 'fixed', pointerEvents: 'none', zIndex: -1,
        top: '-15%', left: '-5%', width: '110%', height: '40%',
        background: 'linear-gradient(to bottom, var(--accent-04) 0%, transparent 70%)',
        animation: 'fogRight 25s ease-in-out infinite alternate',
        opacity: 0.4,
      }} />
      <div style={{
        position: 'fixed', inset: 0,
        background: 'radial-gradient(ellipse at center, transparent 30%, var(--accent-06) 100%)',
        pointerEvents: 'none', zIndex: -1,
      }} />
      <div style={{
        position: 'fixed', top: '-30%', left: '50%',
        transform: 'translateX(-50%)', width: 600, height: 600,
        background: 'radial-gradient(circle, var(--accent-04) 0%, transparent 70%)',
        borderRadius: '50%', pointerEvents: 'none', zIndex: -1,
      }} />
      <div style={{
        position: 'fixed', bottom: '-40%', left: '50%',
        transform: 'translateX(-50%)', width: 500, height: 500,
        background: 'radial-gradient(circle, var(--accent-03) 0%, transparent 70%)',
        borderRadius: '50%', pointerEvents: 'none', zIndex: -1,
      }} />

      <div style={{
        position: 'fixed',
        top: 20,
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 20,
        pointerEvents: 'auto',
      }}>
        <NeonEye size={110} />
      </div>

      <div style={{
        position: 'fixed',
        top: 16,
        right: 20,
        zIndex: 20,
        pointerEvents: 'auto',
      }}>
        <ToggleTheme />
      </div>

      <Scene>
        <ProfileCard />
      </Scene>
      <Taskbar />
    </>
  )
}
