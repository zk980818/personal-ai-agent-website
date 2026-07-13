import { useEffect, useState } from 'react'

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })

    const sections = document.querySelectorAll('section[id]')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id)
        })
      },
      { rootMargin: '-40% 0px -40% 0px', threshold: 0 }
    )
    sections.forEach((s) => { if (s.id) observer.observe(s) })

    return () => {
      window.removeEventListener('scroll', onScroll)
      observer.disconnect()
    }
  }, [])

  const navLinks = [
    { href: '#taste', label: '品味' },
    { href: '#echo', label: '回响' },
    { href: '#canvas', label: '无限画布' },
    { href: '#curtain', label: '谢幕' },
  ]

  const handleNavClick = (e: React.MouseEvent, href: string) => {
    if (href === '#') return
    const target = document.querySelector(href)
    if (target) {
      e.preventDefault()
      const top = target.getBoundingClientRect().top + window.scrollY - 60
      window.scrollTo({ top, behavior: 'smooth' })
    }
  }

  return (
    <nav className={`fixed top-0 left-0 right-0 h-16 z-[1000] flex items-center justify-between px-8 transition-all duration-300 ${scrolled ? 'bg-white/95 shadow-[0_1px_12px_rgba(0,0,0,0.04)]' : 'bg-white/80'} backdrop-blur-xl border-b border-black/8`}>
      <a href="#top" className="flex items-center gap-2 group" aria-label="返回顶部">
        <svg width="36" height="24" viewBox="0 0 72 48" fill="none" className="overflow-visible">
          {/* 无限符号路径 —— 两个交叉叶形 */}
          {/* 柔光底层 */}
          <path
            d="M8 24 C8 10 22 10 36 24 C50 38 64 38 64 24 C64 10 50 10 36 24 C22 38 8 38 8 24 Z"
            stroke="currentColor"
            strokeWidth="4"
            strokeLinecap="round"
            fill="none"
            opacity="0.1"
            className="text-ink"
            style={{ filter: 'blur(5px)' }}
          >
            <animate attributeName="opacity" values="0.06;0.16;0.06" dur="4s" repeatCount="indefinite" calcMode="spline" keyTimes="0;0.5;1" keySplines="0.4 0 0.6 1;0.4 0 0.6 1" />
          </path>
          {/* 主线 —— 描边呼吸 */}
          <path
            d="M8 24 C8 10 22 10 36 24 C50 38 64 38 64 24 C64 10 50 10 36 24 C22 38 8 38 8 24 Z"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            fill="none"
            className="text-ink"
            strokeDasharray="100 100"
            style={{ transformOrigin: 'center' }}
          >
            <animate attributeName="stroke-dashoffset" values="0;-200" dur="3.5s" repeatCount="indefinite" calcMode="spline" keyTimes="0;1" keySplines="0.4 0 0.2 1" />
            <animateTransform attributeName="transform" type="scale" values="1;1.07;1" dur="4.5s" repeatCount="indefinite" calcMode="spline" keyTimes="0;0.5;1" keySplines="0.4 0 0.6 1;0.4 0 0.6 1" additive="sum" />
          </path>
          {/* 沿路径滑行的光点 */}
          <circle r="3" fill="currentColor" className="text-ink">
            <animateMotion dur="3.5s" repeatCount="indefinite" calcMode="spline" keyTimes="0;1" keySplines="0.4 0 0.2 1"
              path="M8 24 C8 10 22 10 36 24 C50 38 64 38 64 24 C64 10 50 10 36 24 C22 38 8 38 8 24 Z" />
            <animate attributeName="opacity" values="1;0.5;1" dur="3.5s" repeatCount="indefinite" />
            <animate attributeName="r" values="3;2;3" dur="3.5s" repeatCount="indefinite" />
          </circle>
        </svg>
      </a>
      <div className="flex gap-1 absolute left-1/2 -translate-x-1/2">
        {navLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            onClick={(e) => handleNavClick(e, link.href)}
            className={`px-4 py-2 text-sm font-medium rounded-lg transition-all ripple-container glass-hover ${activeSection === link.href.slice(1) ? 'text-ink font-semibold' : 'text-ink-lighter'}`}
          >
            {link.label}
          </a>
        ))}
      </div>
      <a
        href="#curtain"
        onClick={(e) => handleNavClick(e, '#curtain')}
        className="px-5 py-2 text-sm font-semibold text-white bg-ink rounded-full transition-all hover:scale-105 ripple-container glass-hover"
      >
        联系我
      </a>
    </nav>
  )
}
