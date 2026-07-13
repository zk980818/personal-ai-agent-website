import { useEffect, useRef } from 'react'

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null)
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // 触屏设备不启用自定义光标
    if ('ontouchstart' in window || navigator.maxTouchPoints > 0) return

    const cursor = cursorRef.current
    const dot = dotRef.current
    const ring = ringRef.current
    if (!cursor || !dot || !ring) return

    document.body.classList.add('has-custom-cursor')
    // 确保初始可见
    cursor.style.opacity = '1'

    let mouseX = 0, mouseY = 0
    let ringX = 0, ringY = 0
    let hasMoved = false

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX
      mouseY = e.clientY
      dot.style.transform = `translate(${mouseX}px, ${mouseY}px)`

      if (!hasMoved) {
        hasMoved = true
        ringX = mouseX
        ringY = mouseY
        cursor.style.opacity = '1'
      }

      // 检测是否在深色区域
      const el = document.elementFromPoint(mouseX, mouseY)
      if (el) {
        let inDark = false
        let node: Element | null = el
        while (node && node !== document.documentElement) {
          if (node.classList?.contains('step-dark') || node.classList?.contains('hero-sec')) {
            inDark = true
            break
          }
          if (node.tagName === 'SECTION' || node.tagName === 'FOOTER') {
            const bg = window.getComputedStyle(node).backgroundColor
            if (bg === 'rgb(10, 10, 15)' || bg === 'rgb(18, 18, 26)' || bg === 'rgb(26, 26, 37)') {
              inDark = true
              break
            }
          }
          node = node.parentNode as Element
        }
        cursor.classList.toggle('cursor-light', inDark)
      }
    }

    // 圆环延迟跟随
    const animateRing = () => {
      ringX += (mouseX - ringX) * 0.18
      ringY += (mouseY - ringY) * 0.18
      ring.style.transform = `translate(${ringX}px, ${ringY}px)`
      requestAnimationFrame(animateRing)
    }
    animateRing()

    // 用事件委托检测 hover（而不是一次性查询所有元素）
    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      if (!target) return
      if (target.closest('a, button, .ripple-container, .vc-card, .water-egg, .scratch-reveal-overlay, input, textarea, [role="button"]')) {
        cursor.classList.add('cursor-hover')
      }
    }
    const onMouseOut = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      if (!target) return
      if (target.closest('a, button, .ripple-container, .vc-card, .water-egg, .scratch-reveal-overlay, input, textarea, [role="button"]')) {
        cursor.classList.remove('cursor-hover')
      }
    }

    const onDown = () => cursor.classList.add('cursor-down')
    const onUp = () => cursor.classList.remove('cursor-down')
    document.addEventListener('mousedown', onDown)
    document.addEventListener('mouseup', onUp)

    // 只在鼠标真正离开浏览器窗口时隐藏
    const onWindowBlur = () => { cursor.style.opacity = '0' }
    const onWindowFocus = () => { cursor.style.opacity = '1' }
    window.addEventListener('blur', onWindowBlur)
    window.addEventListener('focus', onWindowFocus)

    document.addEventListener('mousemove', onMouseMove)
    document.addEventListener('mouseover', onMouseOver)
    document.addEventListener('mouseout', onMouseOut)

    return () => {
      document.body.classList.remove('has-custom-cursor')
      document.removeEventListener('mousemove', onMouseMove)
      document.removeEventListener('mouseover', onMouseOver)
      document.removeEventListener('mouseout', onMouseOut)
      document.removeEventListener('mousedown', onDown)
      document.removeEventListener('mouseup', onUp)
      window.removeEventListener('blur', onWindowBlur)
      window.removeEventListener('focus', onWindowFocus)
    }
  }, [])

  return (
    <div ref={cursorRef} className="custom-cursor" style={{ opacity: 1 }}>
      <div ref={dotRef} className="cursor-dot" />
      <div ref={ringRef} className="cursor-ring" />
    </div>
  )
}
