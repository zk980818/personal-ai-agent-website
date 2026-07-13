import { useState, useCallback } from 'react'

export default function WaterEgg() {
  const [expanded, setExpanded] = useState(false)
  const [filling, setFilling] = useState(false)
  const [fillLevel, setFillLevel] = useState(0)
  const [btnText, setBtnText] = useState('接 水')
  const [drinkText, setDrinkText] = useState('饮 用')
  const [dropVisible, setDropVisible] = useState(false)

  const handleFill = useCallback(() => {
    if (filling) return
    setFilling(true)
    setBtnText('接水中...')
    setDropVisible(true)

    setTimeout(() => setDropVisible(false), 500)
    setTimeout(() => {
      setFillLevel((prev) => Math.min(prev + 25, 100))
    }, 300)
    setTimeout(() => {
      setFilling(false)
      setFillLevel((prev) => {
        if (prev >= 100) {
          setBtnText('已满')
        } else {
          setBtnText(prev >= 75 ? '快满了' : prev >= 50 ? '继续接' : '接 水')
        }
        return prev
      })
    }, 1000)
  }, [filling])

  const handleDrink = useCallback(() => {
    if (fillLevel <= 0) {
      setDrinkText('杯子空了')
      setTimeout(() => setDrinkText('饮 用'), 1500)
      return
    }
    setDrinkText('喝完了')
    setFillLevel(0)
    setBtnText('接 水')
    setTimeout(() => setDrinkText('饮 用'), 2000)
  }, [fillLevel])

  return (
    <div
      className={`water-egg fixed bottom-7 right-7 z-[999] flex items-center justify-center transition-all duration-400 ${expanded ? 'w-[240px] h-[340px]' : 'w-14 h-14'}`}
      onClick={(e) => {
        const target = e.target as HTMLElement
        if (target.closest('button')) return
        if (!expanded) setExpanded(true)
      }}
      title="点我接杯水 →"
    >
      {!expanded && (
        <svg className="w-full h-full transition-all duration-300 hover:scale-105" style={{ filter: 'drop-shadow(0 2px 8px rgba(0,0,0,0.1))' }} viewBox="0 0 56 56" fill="none">
          <rect x="16" y="10" width="24" height="30" rx="3" stroke="#3f3f46" strokeWidth="1.5" fill="rgba(255,255,255,0.8)" />
          <path d="M20 10 L20 6 Q20 4 22 4 L34 4 Q36 4 36 6 L36 10" stroke="#3f3f46" strokeWidth="1.5" fill="none" />
          <rect x="22" y="14" width="12" height="5" rx="1" fill="#0a0a0f" />
          <text x="28" y="18" textAnchor="middle" fontSize="4" fill="#60a5fa" fontFamily="monospace" fontWeight="bold">99°C</text>
          <circle cx="22" cy="26" r="2" fill="#ef4444" opacity="0.8" />
          <circle cx="34" cy="26" r="2" fill="#3b82f6" opacity="0.8" />
          <rect x="25" y="34" width="6" height="4" rx="1" fill="#3f3f46" />
          <path d="M21 40 L21 50 Q21 53 24 53 L32 53 Q35 53 35 50 L35 40" stroke="#3f3f46" strokeWidth="1.5" fill="rgba(255,255,255,0.6)" />
          <line x1="21" y1="40" x2="35" y2="40" stroke="#3f3f46" strokeWidth="1.5" />
        </svg>
      )}

      {expanded && (
        <div className="absolute bottom-0 right-0 w-[240px] h-[340px] bg-white/95 flex flex-col items-center rounded-[20px] gap-1.5 opacity-100 scale-100 transition-all duration-400" style={{ backdropFilter: 'blur(24px)', border: '1px solid rgba(0,0,0,0.08)', boxShadow: '0 16px 64px rgba(0,0,0,0.12), 0 0 0 1px rgba(0,0,0,0.03)', padding: '24px 20px 20px' }}>
          <button className="absolute top-2.5 right-2.5 w-[22px] h-[22px] rounded-full bg-paper-3 text-ink-lighter text-xs flex items-center justify-center hover:bg-ink hover:text-white transition-all leading-none" onClick={(e) => { e.stopPropagation(); setExpanded(false) }}>✕</button>

          <div className="text-[11px] font-semibold text-ink-lighter font-mono tracking-wider uppercase mb-0.5">开 水 机</div>

          <div className="w-[120px] h-[160px] relative flex flex-col items-center my-1">
            <svg className="w-20 h-[100px]" viewBox="0 0 80 100" fill="none">
              <rect x="16" y="4" width="48" height="68" rx="5" stroke="#3f3f46" strokeWidth="1.5" fill="rgba(255,255,255,0.9)" />
              <ellipse cx="40" cy="0" rx="16" ry="3" fill="rgba(228,228,231,0.6)" stroke="#3f3f46" strokeWidth="1" />
              <rect x="26" y="10" width="28" height="10" rx="2" fill="#0a0a0f" />
              <text x="40" y="18" textAnchor="middle" fontSize="7" fill="#60a5fa" fontFamily="monospace" fontWeight="bold">99°C</text>
              <circle cx="28" cy="32" r="3" fill="#ef4444" opacity="0.85" />
              <circle cx="52" cy="32" r="3" fill="#3b82f6" opacity="0.85" />
              <rect x="26" y="36" width="4" height="6" rx="1" fill="#71717a" />
              <rect x="50" y="36" width="4" height="6" rx="1" fill="#71717a" />
              <rect x="14" y="64" width="52" height="4" rx="1" fill="rgba(63,63,70,0.1)" stroke="#3f3f46" strokeWidth="1" />
              {dropVisible && <circle cx="40" cy="72" r="2" fill="#60a5fa" opacity="0.8" />}
            </svg>

            <div className="w-20 h-14 relative flex justify-center items-end -mt-1">
              <div className="w-11 h-[52px] relative">
                <svg className="w-full h-full" viewBox="0 0 44 52" fill="none">
                  <path d="M4 2 L4 46 Q4 50 8 50 L36 50 Q40 50 40 46 L40 2 Z" stroke="#3f3f46" strokeWidth="1.5" fill="rgba(255,255,255,0.7)" />
                  <line x1="4" y1="2" x2="40" y2="2" stroke="#3f3f46" strokeWidth="1.5" />
                  <path d="M40 12 Q46 12 46 20 Q46 28 40 28" stroke="#3f3f46" strokeWidth="1.5" fill="none" />
                </svg>
                <div
                  className="absolute bottom-[3px] left-[5px] right-[5px] transition-all duration-800 rounded-b-lg overflow-hidden"
                  style={{ height: `${fillLevel}%`, background: 'linear-gradient(180deg, rgba(100,180,255,0.4), rgba(60,140,220,0.65))' }}
                >
                  <div className="absolute top-0 left-0 right-0 h-[3px] bg-blue-300/50 rounded-full animate-water-wave" />
                </div>
                {filling && (
                  <>
                    <div className="water-egg-steam s1 absolute -top-3 w-[3px] h-3 rounded-full opacity-0 animate-steam-rise" style={{ left: '35%', background: 'linear-gradient(180deg, transparent, rgba(200,200,210,0.5))', animationDelay: '0s' }} />
                    <div className="water-egg-steam s2 absolute -top-3 w-[3px] h-3 rounded-full opacity-0 animate-steam-rise" style={{ left: '50%', background: 'linear-gradient(180deg, transparent, rgba(200,200,210,0.5))', animationDelay: '0.4s' }} />
                    <div className="water-egg-steam s3 absolute -top-3 w-[3px] h-3 rounded-full opacity-0 animate-steam-rise" style={{ left: '65%', background: 'linear-gradient(180deg, transparent, rgba(200,200,210,0.5))', animationDelay: '0.8s' }} />
                  </>
                )}
              </div>
            </div>
          </div>

          <div className="flex gap-2 mt-1">
            <button
              className={`px-[18px] py-[7px] text-[11px] font-semibold text-white rounded-full transition-all font-mono tracking-wide hover:scale-105 active:scale-95 ${filling ? 'bg-blue-500 pointer-events-none' : 'bg-ink'}`}
              onClick={handleFill}
            >
              {btnText}
            </button>
            <button
              className="px-[18px] py-[7px] text-[11px] font-semibold text-ink-light bg-paper-3 border border-black/8 rounded-full transition-all font-mono tracking-wide hover:scale-105 active:scale-95"
              onClick={handleDrink}
            >
              {drinkText}
            </button>
          </div>

          <div className="text-[10px] text-ink-faint text-center leading-relaxed mt-0.5">
            按下接水，看水慢慢满上来<br />休息一下，再继续看 🌊
          </div>
        </div>
      )}
    </div>
  )
}
