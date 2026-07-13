import { useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * 全站滚动驱动动效：
 * 1. 视差 — section 内 [data-parallax] 元素随滚动产生 y 位移
 * 2. 逐字揭示 — [data-split-text] 标题按字拆分，逐字上浮 + 模糊→清晰
 * 3. 缩放揭示 — [data-scale-in] 从 0.92 缩放到 1 + 透明度
 * 4. 水平揭示 — [data-x-in] 从左/右滑入
 * 5. 数字递增 — [data-count] 从 0 递增到目标值
 */
export function useScrollEffects() {
  useEffect(() => {
    const ctx = gsap.context(() => {
      /* ── 1. 视差 ── */
      gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((el) => {
        const speed = parseFloat(el.dataset.parallax || '0.3')
        gsap.to(el, {
          y: () => (1 - speed) * 100 * -1,
          ease: 'none',
          scrollTrigger: {
            trigger: el.closest('section') || el,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1,
          },
        })
      })

      /* ── 2. 逐字揭示 ── */
      gsap.utils.toArray<HTMLElement>('[data-split-text]').forEach((el) => {
        const text = el.textContent || ''
        el.textContent = ''
        const chars = text.split('').map((ch) => {
          const span = document.createElement('span')
          span.textContent = ch === ' ' ? '\u00A0' : ch
          span.style.display = 'inline-block'
          span.style.opacity = '0'
          span.style.transform = 'translateY(30px) rotateX(-40deg)'
          span.style.filter = 'blur(6px)'
          span.style.transformOrigin = 'bottom'
          el.appendChild(span)
          return span
        })

        gsap.to(chars, {
          opacity: 1,
          y: 0,
          rotateX: 0,
          filter: 'blur(0px)',
          duration: 0.6,
          stagger: 0.03,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 80%',
            once: true,
          },
        })
      })

      /* ── 3. 缩放揭示 ── */
      gsap.utils.toArray<HTMLElement>('[data-scale-in]').forEach((el) => {
        gsap.from(el, {
          scale: 0.92,
          opacity: 0,
          duration: 0.9,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            once: true,
          },
        })
      })

      /* ── 4. 水平滑入 ── */
      gsap.utils.toArray<HTMLElement>('[data-x-in]').forEach((el) => {
        const dir = el.dataset.xIn || 'left'
        const xStart = dir === 'left' ? -60 : 60
        gsap.from(el, {
          x: xStart,
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            once: true,
          },
        })
      })

      /* ── 5. 数字递增 ── */
      gsap.utils.toArray<HTMLElement>('[data-count]').forEach((el) => {
        const target = parseFloat(el.dataset.count || '0')
        const suffix = el.dataset.suffix || ''
        const obj = { val: 0 }
        gsap.to(obj, {
          val: target,
          duration: 1.5,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            once: true,
          },
          onUpdate: () => {
            el.textContent = Math.round(obj.val) + suffix
          },
        })
      })

      /* ── 6. pin 视差背景 ── */
      gsap.utils.toArray<HTMLElement>('[data-bg-shift]').forEach((el) => {
        gsap.fromTo(el, 
          { backgroundColor: gsap.getProperty(el, 'backgroundColor') as string },
          {
            scrollTrigger: {
              trigger: el,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1,
            },
          }
        )
      })
    })

    return () => ctx.revert()
  }, [])
}
