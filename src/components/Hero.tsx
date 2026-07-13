import { useEffect, useRef, useState } from 'react'

/* ───── 粒子背景 ───── */
function ParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let w = 0
    let h = 0
    let dpr = window.devicePixelRatio || 1

    type P = { x: number; y: number; vx: number; vy: number; r: number; baseAlpha: number }
    let particles: P[] = []
    const mouse = { x: -9999, y: -9999 }

    const resize = () => {
      dpr = window.devicePixelRatio || 1
      w = canvas.offsetWidth
      h = canvas.offsetHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const count = Math.min(120, Math.floor((w * h) / 9000))
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        r: Math.random() * 1.5 + 0.4,
        baseAlpha: Math.random() * 0.5 + 0.15,
      }))
    }

    resize()
    window.addEventListener('resize', resize)

    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect()
      mouse.x = e.clientX - rect.left
      mouse.y = e.clientY - rect.top
    }
    const onLeave = () => { mouse.x = -9999; mouse.y = -9999 }
    window.addEventListener('mousemove', onMove)
    window.addEventListener('mouseout', onLeave)

    let raf = 0
    const draw = () => {
      ctx.clearRect(0, 0, w, h)

      // 粒子
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]
        p.x += p.vx
        p.y += p.vy

        if (p.x < 0) p.x = w
        if (p.x > w) p.x = 0
        if (p.y < 0) p.y = h
        if (p.y > h) p.y = 0

        // 鼠标引力
        const dx = p.x - mouse.x
        const dy = p.y - mouse.y
        const dist = Math.sqrt(dx * dx + dy * dy)
        if (dist < 140) {
          const force = (140 - dist) / 140
          p.x += (dx / dist) * force * 1.2
          p.y += (dy / dist) * force * 1.2
        }

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(255,255,255,${p.baseAlpha})`
        ctx.fill()
      }

      // 连线
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i]
          const b = particles[j]
          const dx = a.x - b.x
          const dy = a.y - b.y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < 110) {
            const alpha = (1 - dist / 110) * 0.15
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.strokeStyle = `rgba(255,255,255,${alpha})`
            ctx.lineWidth = 0.5
            ctx.stroke()
          }
        }
      }

      // 鼠标附近高亮连线
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]
        const dx = p.x - mouse.x
        const dy = p.y - mouse.y
        const dist = Math.sqrt(dx * dx + dy * dy)
        if (dist < 160) {
          const alpha = (1 - dist / 160) * 0.35
          ctx.beginPath()
          ctx.moveTo(p.x, p.y)
          ctx.lineTo(mouse.x, mouse.y)
          ctx.strokeStyle = `rgba(255,255,255,${alpha})`
          ctx.lineWidth = 0.6
          ctx.stroke()
        }
      }

      raf = requestAnimationFrame(draw)
    }
    draw()

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseout', onLeave)
    }
  }, [])

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
}

/* ───── 打字机 hook ───── */
function useTypewriter(text: string, start: boolean, speed = 45) {
  const [displayed, setDisplayed] = useState('')
  const [done, setDone] = useState(false)

  useEffect(() => {
    if (!start) return
    let i = 0
    const timer = setInterval(() => {
      i++
      setDisplayed(text.slice(0, i))
      if (i >= text.length) {
        clearInterval(timer)
        setDone(true)
      }
    }, speed)
    return () => clearInterval(timer)
  }, [text, start, speed])

  return { displayed, done }
}

export default function Hero() {
  const [started, setStarted] = useState(false)
  const [scrollVisible, setScrollVisible] = useState(false)
  const line1Ref = useRef<HTMLSpanElement>(null)

  const fullText = '一个人与 AI 共生的方式即将永远改变'
  const { displayed, done } = useTypewriter(fullText, started, 38)

  useEffect(() => {
    const t0 = setTimeout(() => setStarted(true), 400)
    const t1 = setTimeout(() => setScrollVisible(true), displayed.length > 0 ? 200 + fullText.length * 38 + 400 : 2500)
    return () => { clearTimeout(t0); clearTimeout(t1) }
  }, [done])

  // 在 "AI" 后面换行
  const renderText = () => {
    if (!started) return '\u200B'
    const breakPoint = displayed.indexOf(' AI ')
    if (breakPoint === -1) return displayed
    const before = displayed.slice(0, breakPoint + 3) // "一个人与 AI"
    const after = displayed.slice(breakPoint + 3) // "共生的方式..."
    return (
      <>
        {before}
        <br />
        {after}
      </>
    )
  }

  return (
    <section id="top" className="hero-sec h-screen min-h-[600px] flex items-center justify-center relative bg-ink overflow-hidden">
      {/* 粒子层 */}
      <ParticleCanvas />

      {/* 径向光晕 */}
      <div className="absolute inset-0 pointer-events-none" style={{
        background: 'radial-gradient(ellipse at 30% 40%, rgba(255,255,255,0.06) 0%, transparent 60%), radial-gradient(ellipse at 70% 60%, rgba(255,255,255,0.03) 0%, transparent 60%)'
      }} />

      {/* 顶部渐变遮罩，让粒子过渡更自然 */}
      <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-ink to-transparent pointer-events-none z-[1]" />
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-ink to-transparent pointer-events-none z-[1]" />

      <div className="text-center z-10 px-8 max-w-[900px]">
        <h1
          className="text-[clamp(2.2rem,6vw,4.5rem)] font-extrabold text-paper leading-[1.15] tracking-tight mb-20"
          style={{ minHeight: '2.4em' }}
        >
          <span ref={line1Ref} className={started ? 'opacity-100' : 'opacity-0'}>
            {renderText()}
          </span>
          <span className={`inline-block w-[3px] h-[0.85em] ml-1 align-baseline bg-paper transition-opacity ${done ? 'animate-pulse' : ''}`} style={{ opacity: started ? (done ? 0.6 : 1) : 0 }} />
        </h1>
        <div className="flex flex-col items-center gap-3 transition-all duration-1000" style={{ opacity: scrollVisible ? 1 : 0, transform: scrollVisible ? 'translateY(0)' : 'translateY(10px)' }}>
          <span className="text-xs text-ink-lighter font-mono tracking-widest uppercase">向下滚动</span>
          <span className="w-px h-10 bg-gradient-to-b from-ink-lighter to-transparent animate-scroll-pulse" />
        </div>
      </div>
    </section>
  )
}
