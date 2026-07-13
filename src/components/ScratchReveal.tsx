import { useEffect, useRef, useState } from 'react'

interface Props {
  children: React.ReactNode
  hintText?: string
}

export default function ScratchReveal({ children, hintText = '🔒 撕开查看' }: Props) {
  const containerRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [revealed, setRevealed] = useState(false)
  const isDrawing = useRef(false)

  useEffect(() => {
    const canvas = canvasRef.current
    const container = containerRef.current
    if (!canvas || !container) return

    const ctx = canvas.getContext('2d')!
    let revealedFlag = false

    const setupCanvas = () => {
      const rect = container.getBoundingClientRect()
      canvas.width = rect.width
      canvas.height = rect.height
      ctx.fillStyle = '#d4d4d8'
      ctx.fillRect(0, 0, canvas.width, canvas.height)
      ctx.fillStyle = '#a1a1aa'
      for (let i = 0; i < canvas.width; i += 8) {
        for (let j = 0; j < canvas.height; j += 8) {
          if (Math.random() > 0.5) ctx.fillRect(i, j, 4, 4)
        }
      }
      ctx.fillStyle = '#71717a'
      ctx.font = '600 12px JetBrains Mono, monospace'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillText(hintText, canvas.width / 2, canvas.height / 2)
    }

    const timer = setTimeout(setupCanvas, 200)

    const getPos = (e: MouseEvent | TouchEvent) => {
      const rect = canvas.getBoundingClientRect()
      if ('touches' in e && e.touches[0]) {
        return { x: e.touches[0].clientX - rect.left, y: e.touches[0].clientY - rect.top }
      }
      return { x: (e as MouseEvent).clientX - rect.left, y: (e as MouseEvent).clientY - rect.top }
    }

    const scratch = (x: number, y: number) => {
      ctx.globalCompositeOperation = 'destination-out'
      ctx.beginPath()
      ctx.arc(x, y, 20, 0, Math.PI * 2)
      ctx.fill()
    }

    const checkReveal = () => {
      if (revealedFlag) return
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height)
      const pixels = imageData.data
      let transparent = 0
      const total = pixels.length / 4
      for (let i = 3; i < pixels.length; i += 40) {
        if (pixels[i] < 128) transparent++
      }
      const ratio = transparent / (total / 10)
      if (ratio > 0.35) {
        revealedFlag = true
        setRevealed(true)
        canvas.style.transition = 'opacity 0.5s'
        canvas.style.opacity = '0'
        setTimeout(() => { canvas.style.display = 'none' }, 500)
      }
    }

    const onStart = (e: MouseEvent | TouchEvent) => {
      e.preventDefault()
      isDrawing.current = true
      const pos = getPos(e)
      scratch(pos.x, pos.y)
    }
    const onMove = (e: MouseEvent | TouchEvent) => {
      if (!isDrawing.current) return
      e.preventDefault()
      const pos = getPos(e)
      scratch(pos.x, pos.y)
    }
    const onEnd = () => {
      if (!isDrawing.current) return
      isDrawing.current = false
      checkReveal()
    }

    canvas.addEventListener('mousedown', onStart as EventListener)
    canvas.addEventListener('mousemove', onMove as EventListener)
    canvas.addEventListener('mouseup', onEnd)
    canvas.addEventListener('mouseleave', onEnd)
    canvas.addEventListener('touchstart', onStart as EventListener, { passive: false })
    canvas.addEventListener('touchmove', onMove as EventListener, { passive: false })
    canvas.addEventListener('touchend', onEnd)

    const onResize = () => { if (!revealedFlag) setTimeout(setupCanvas, 100) }
    window.addEventListener('resize', onResize)

    return () => {
      clearTimeout(timer)
      canvas.removeEventListener('mousedown', onStart as EventListener)
      canvas.removeEventListener('mousemove', onMove as EventListener)
      canvas.removeEventListener('mouseup', onEnd)
      canvas.removeEventListener('mouseleave', onEnd)
      canvas.removeEventListener('touchstart', onStart as EventListener)
      canvas.removeEventListener('touchmove', onMove as EventListener)
      canvas.removeEventListener('touchend', onEnd)
      window.removeEventListener('resize', onResize)
    }
  }, [hintText])

  return (
    <div ref={containerRef} className={`scratch-reveal ${revealed ? 'revealed' : ''}`}>
      <div className="scratch-reveal-content">{children}</div>
      {!revealed && (
        <>
          <div className="scratch-reveal-hint">{hintText}</div>
          <canvas ref={canvasRef} className="scratch-reveal-overlay" />
        </>
      )}
    </div>
  )
}
