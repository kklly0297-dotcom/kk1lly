import { useEffect, useRef } from 'react'

const SILHOUETTE_SVG = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" width="800" height="600">
  <rect fill="black" width="800" height="600"/>
  <g fill="white">
    <path d="M350 580 L350 350 L320 350 L320 280 L340 280 L340 200 L360 180 L380 160 L400 140 L420 160 L440 180 L460 200 L460 280 L480 280 L480 350 L450 350 L450 580 Z"/>
    <path d="M380 580 L380 480 L390 470 L400 460 L410 470 L420 480 L420 580 Z" fill="black"/>
    <path d="M370 320 L370 280 L380 270 L390 260 L400 250 L410 260 L420 270 L430 280 L430 320 Z" fill="black"/>
    <path d="M395 140 L400 100 L405 140 Z"/>
    <path d="M390 110 L410 110 Z" stroke="white" stroke-width="3"/>
    <path d="M120 580 L120 400 C100 380 80 350 90 320 C95 300 110 290 120 300 C130 290 145 300 150 320 C160 350 140 380 120 400 Z"/>
    <path d="M100 350 C80 340 60 310 70 280 C75 260 90 250 100 260 C110 250 125 260 130 280 C140 310 120 340 100 350 Z"/>
    <path d="M140 370 C120 360 100 330 110 300 C115 280 130 270 140 280 C150 270 165 280 170 300 C180 330 160 360 140 370 Z"/>
    <path d="M110 400 L105 350 L115 350 Z"/><path d="M130 410 L125 360 L135 360 Z"/>
    <path d="M680 580 L680 420 C660 400 640 370 650 340 C655 320 670 310 680 320 C690 310 705 320 710 340 C720 370 700 400 680 420 Z"/>
    <path d="M660 370 C640 360 620 330 630 300 C635 280 650 270 660 280 C670 270 685 280 690 300 C700 330 680 360 660 370 Z"/>
    <path d="M700 390 C680 380 660 350 670 320 C675 300 690 290 700 300 C710 290 725 300 730 320 C740 350 720 380 700 390 Z"/>
    <path d="M670 420 L665 370 L675 370 Z"/><path d="M690 430 L685 380 L695 380 Z"/>
    <path d="M200 580 L200 450 C185 435 170 410 178 385 C182 370 195 362 200 370 C205 362 218 370 222 385 C230 410 215 435 200 450 Z"/>
    <path d="M185 410 C170 402 155 380 162 358 C165 345 177 338 185 345 C193 338 205 345 208 358 C215 380 200 402 185 410 Z"/>
    <path d="M600 580 L600 460 C585 445 570 420 578 395 C582 380 595 372 600 380 C605 372 618 380 622 395 C630 420 615 445 600 460 Z"/>
    <path d="M615 420 C600 412 585 390 592 368 C595 355 607 348 615 355 C623 348 635 355 638 368 C645 390 630 412 615 420 Z"/>
    <path d="M50 580 L50 500 C40 490 30 470 35 450 C38 440 48 435 50 440 C52 435 62 440 65 450 C70 470 60 490 50 500 Z"/>
    <path d="M750 580 L750 510 C740 500 730 480 735 460 C738 450 748 445 750 450 C752 445 762 450 765 460 C770 480 760 500 750 510 Z"/>
    <rect x="0" y="560" width="800" height="40" opacity="0.3"/>
  </g>
</svg>`

export default function Particles() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let w, h, particles = []
    let mouseX = -9999, mouseY = -9999
    let animId

    function resize() {
      w = canvas.width = window.innerWidth
      h = canvas.height = window.innerHeight
    }

    function generateParticles() {
      particles = []
      const img = new Image()
      const blob = new Blob([SILHOUETTE_SVG], { type: 'image/svg+xml' })
      const url = URL.createObjectURL(blob)

      img.onload = () => {
        const offscreen = document.createElement('canvas')
        const offCtx = offscreen.getContext('2d')
        offscreen.width = w
        offscreen.height = h

        const scale = Math.min(w / 800, h / 600) * 0.85
        const drawW = 800 * scale, drawH = 600 * scale
        const ox = (w - drawW) / 2, oy = (h - drawH) / 2

        offCtx.drawImage(img, ox, oy, drawW, drawH)
        const imageData = offCtx.getImageData(0, 0, w, h)
        const data = imageData.data
        const spacing = 6

        for (let y = 0; y < h; y += spacing) {
          for (let x = 0; x < w; x += spacing) {
            const idx = (y * w + x) * 4
            if (data[idx] > 128 && data[idx + 3] > 128) {
              const b = data[idx] / 255
              if (Math.random() < b * 0.7) {
                particles.push({
                  baseX: x + (Math.random() - 0.5) * 2,
                  baseY: y + (Math.random() - 0.5) * 2,
                  driftPhase: Math.random() * Math.PI * 2,
                  driftSpeed: Math.random() * 0.003 + 0.001,
                  driftAmp: Math.random() * 1.5 + 0.5,
                  r: 2.5,
                  baseOpacity: Math.random() * 0.1 + 0.08,
                  flickerPhase: Math.random() * Math.PI * 2,
                  flickerSpeed: Math.random() * 0.02 + 0.005
                })
              }
            }
          }
        }
        URL.revokeObjectURL(url)
      }
      img.src = url
    }

    function draw() {
      ctx.clearRect(0, 0, w, h)
      for (const p of particles) {
        p.driftPhase += p.driftSpeed
        const dx = Math.sin(p.driftPhase) * p.driftAmp
        const dy = Math.cos(p.driftPhase * 0.7) * p.driftAmp * 0.6
        p.flickerPhase += p.flickerSpeed
        const flicker = 0.85 + 0.15 * Math.sin(p.flickerPhase)

        const px = p.baseX + dx, py = p.baseY + dy
        const mx = mouseX - px, my = mouseY - py
        const dist = Math.sqrt(mx * mx + my * my)
        const opacity = dist < 70
          ? 0.6 * (1 - dist / 70)
          : p.baseOpacity * flicker
        const radius = dist < 70
          ? 2.5 + 1.5 * (1 - dist / 70)
          : p.r

        ctx.beginPath()
        ctx.arc(px, py, radius, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(72, 78, 84, ${opacity})`
        ctx.fill()
      }
      animId = requestAnimationFrame(draw)
    }

    const handleMouse = (e) => { mouseX = e.clientX; mouseY = e.clientY }
    const handleLeave = () => { mouseX = -9999; mouseY = -9999 }

    resize()
    if (!prefersReduced) {
      generateParticles()
      draw()
    }

    window.addEventListener('resize', resize)
    document.addEventListener('mousemove', handleMouse)
    document.addEventListener('mouseleave', handleLeave)

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
      document.removeEventListener('mousemove', handleMouse)
      document.removeEventListener('mouseleave', handleLeave)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: -2
      }}
    />
  )
}
