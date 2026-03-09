import { useState, useEffect, useRef } from 'react'
import './App.css'

/* ───── tiny sparkle canvas ───── */
function SparkleCanvas() {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    let animId
    let particles = []

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    class Particle {
      constructor() {
        this.reset()
      }
      reset() {
        this.x = Math.random() * canvas.width
        this.y = Math.random() * canvas.height
        this.size = Math.random() * 2.5 + 0.5
        this.speedY = Math.random() * 0.3 + 0.1
        this.speedX = (Math.random() - 0.5) * 0.3
        this.opacity = Math.random() * 0.7 + 0.3
        this.flickerSpeed = Math.random() * 0.02 + 0.005
        this.angle = Math.random() * Math.PI * 2
      }
      update() {
        this.y -= this.speedY
        this.x += this.speedX + Math.sin(this.angle) * 0.15
        this.angle += this.flickerSpeed
        this.opacity = 0.3 + Math.abs(Math.sin(this.angle)) * 0.7
        if (this.y < -10) {
          this.y = canvas.height + 10
          this.x = Math.random() * canvas.width
        }
      }
      draw() {
        ctx.save()
        ctx.globalAlpha = this.opacity
        ctx.fillStyle = '#c9a84c'
        ctx.shadowBlur = 8
        ctx.shadowColor = '#c9a84c'
        ctx.beginPath()
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2)
        ctx.fill()
        ctx.restore()
      }
    }

    for (let i = 0; i < 80; i++) particles.push(new Particle())

    const loop = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      particles.forEach(p => { p.update(); p.draw() })
      animId = requestAnimationFrame(loop)
    }
    loop()

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return <canvas ref={ref} className="sparkle-canvas" />
}

/* ───── intersection observer hook ───── */
function useReveal(threshold = 0.15) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold }
    )
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [threshold])

  return [ref, visible]
}

/* ───── hero section ───── */
function Hero({ onOpen }) {
  const [show, setShow] = useState(false)
  useEffect(() => { setTimeout(() => setShow(true), 300) }, [])

  return (
    <section className="hero">
      <div className="hero-overlay" />
      <div className={`hero-content ${show ? 'visible' : ''}`}>
        <div className="hero-ornament top">✦</div>
        <p className="hero-subtitle">Un message spécial pour toi</p>
        <h1 className="hero-title">Sarah</h1>
        <div className="hero-line" />
        <button className="open-btn" onClick={onOpen}>
          <span className="btn-text">Ouvrir ton cadeau</span>
          <span className="btn-glow" />
        </button>
        <div className="hero-ornament bottom">✦</div>
      </div>
    </section>
  )
}

/* ───── counting section 1, 2, 3 ───── */
function CountSection() {
  const [ref, visible] = useReveal(0.3)

  return (
    <section className="count-section" ref={ref}>
      <div className="count-bg-text">ANNIVERSAIRE</div>
      <div className={`count-numbers ${visible ? 'visible' : ''}`}>
        <span className="count-num" style={{ animationDelay: '0s' }}>1</span>
        <span className="count-comma">,</span>
        <span className="count-num" style={{ animationDelay: '0.4s' }}>2</span>
        <span className="count-comma">,</span>
        <span className="count-num" style={{ animationDelay: '0.8s' }}>3</span>
      </div>
      <h2 className={`count-title ${visible ? 'visible' : ''}`}>
        Joyeux Anniversaire
      </h2>
      <p className={`count-subtitle ${visible ? 'visible' : ''}`}>
        Ma femme, Sarah
      </p>
    </section>
  )
}

/* ───── 4th anniversary section ───── */
function AnniversarySection() {
  const [ref, visible] = useReveal(0.2)

  return (
    <section className="anniversary-section" ref={ref}>
      <div className="anni-ornament-left">❖</div>
      <div className="anni-ornament-right">❖</div>
      <div className={`anni-content ${visible ? 'visible' : ''}`}>
        <span className="anni-number">4</span>
        <span className="anni-sup">ème</span>
        <p className="anni-label">Anniversaire Ensemble</p>
        <div className="anni-divider" />
      </div>
    </section>
  )
}

/* ───── love letter section ───── */
function LoveLetter() {
  const [ref, visible] = useReveal(0.15)

  return (
    <section className="letter-section" ref={ref}>
      <div className={`letter-card ${visible ? 'visible' : ''}`}>
        <div className="letter-border" />
        <div className="letter-inner">
          <div className="letter-quote">"</div>
          <p className="letter-text">
            Comme j'étais toujours là à tes côtés,
            <br />
            et comme tu l'étais aussi pour moi...
          </p>
          <p className="letter-text highlight">
            Je serai toujours à tes côtés.
          </p>
          <div className="letter-divider">
            <span className="divider-diamond">◆</span>
          </div>
          <p className="letter-signature">
            Je t'aime, Sarah
          </p>
          <p className="letter-from">
            — Ton mari, pour toujours ♥
          </p>
        </div>
      </div>
    </section>
  )
}

/* ───── hearts floating ───── */
function FloatingHearts() {
  const hearts = Array.from({ length: 15 }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    delay: Math.random() * 8,
    duration: 6 + Math.random() * 6,
    size: 12 + Math.random() * 20,
    opacity: 0.15 + Math.random() * 0.25,
  }))

  return (
    <div className="floating-hearts">
      {hearts.map(h => (
        <span
          key={h.id}
          className="float-heart"
          style={{
            left: `${h.left}%`,
            animationDelay: `${h.delay}s`,
            animationDuration: `${h.duration}s`,
            fontSize: `${h.size}px`,
            opacity: h.opacity,
          }}
        >
          ♥
        </span>
      ))}
    </div>
  )
}

/* ───── final section ───── */
function FinalSection() {
  const [ref, visible] = useReveal(0.2)

  return (
    <section className="final-section" ref={ref}>
      <div className={`final-content ${visible ? 'visible' : ''}`}>
        <p className="final-forever">Pour toujours & à jamais</p>
        <div className="final-heart">♥</div>
        <p className="final-names">Ishak & Sarah</p>
        <p className="final-year">2023 — 2026</p>
      </div>
    </section>
  )
}

/* ───── app ───── */
export default function App() {
  const [opened, setOpened] = useState(false)

  return (
    <div className="app">
      <SparkleCanvas />
      {!opened ? (
        <Hero onOpen={() => setOpened(true)} />
      ) : (
        <main className="gift-content">
          <FloatingHearts />
          <CountSection />
          <AnniversarySection />
          <LoveLetter />
          <FinalSection />
        </main>
      )}
    </div>
  )
}
