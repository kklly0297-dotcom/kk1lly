import { FaGithub, FaInstagram, FaTiktok } from 'react-icons/fa'
import { SplineScene } from './ui/SplineScene'
import { Spotlight } from './ui/Spotlight'
import { Card } from './ui/Card'
import SocialTooltip from './SocialTooltip'

const socialItems = [
  { id: 1, icon: FaGithub, url: 'https://github.com/kklly0297-dotcom', label: 'GitHub' },
  { id: 2, icon: FaInstagram, url: 'https://instagram.com/kk1lly01', label: 'Instagram' },
  { id: 3, icon: FaTiktok, url: 'https://tiktok.com/@tatianagonzales1234_', label: 'TikTok' },
]

export default function ProfileCard() {
  return (
    <Card style={{
      width: '90vw',
      maxWidth: 1100,
      height: '70vh',
      maxHeight: 600,
      position: 'relative',
      overflow: 'hidden',
    }}>
      <Spotlight size={350} />

      <div style={{
        display: 'flex',
        height: '100%',
        position: 'relative',
        zIndex: 1,
      }}>
        <div style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 20,
          padding: '0 2rem',
        }}>
          <div style={{
            width: 150,
            height: 150,
            borderRadius: '50%',
            overflow: 'hidden',
            border: '2px solid var(--accent-20)',
            boxShadow: '0 0 30px var(--accent-15), 0 0 60px var(--accent-08)',
            flexShrink: 0,
          }}>
            <img
              src="/profile.jpg"
              alt="k11lly"
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>

          <h1 style={{
            fontSize: '2.2rem',
            fontWeight: 700,
            letterSpacing: '-0.03em',
            lineHeight: 1.1,
            color: 'var(--text-primary)',
            textAlign: 'center',
          }}>
            k11lly
          </h1>

          <p style={{
            fontSize: '0.85rem',
            color: 'var(--text-secondary)',
            lineHeight: 1.7,
            textAlign: 'center',
            maxWidth: 360,
            whiteSpace: 'pre-line',
          }}>
            {`Fuck society, all that I think
Exist in da forest with sotik and synth
Turn to me and say it can't be true
Social life can disfigure you

Far in the valley, in the old trees
I keep my albums on the CDs
Child waiting 2009
"I was cured all right"`}
          </p>

          <SocialTooltip items={socialItems} />
        </div>

        <div style={{
          flex: 1,
          position: 'relative',
          height: '100%',
        }}>
          <SplineScene
            scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
            style={{ width: '100%', height: '100%' }}
          />
        </div>
      </div>
    </Card>
  )
}
