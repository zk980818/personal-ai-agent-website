import { useScrollReveal } from '../hooks/useScrollReveal'
import { useRipple } from '../hooks/useRipple'
import ProjectViewer from './ProjectViewer'
import VibeCoding from './VibeCoding'

export default function EchoSection() {
  const { ref: h1Ref, visible: h1Visible } = useScrollReveal<HTMLHeadingElement>()
  const { ref: pRef, visible: pVisible } = useScrollReveal<HTMLParagraphElement>({ delay: 150 })
  const ripple = useRipple()

  return (
    <section id="echo" className="py-[120px] bg-paper">
      <div className="container-width">
        <div className="font-mono text-[13px] text-ink-faint tracking-widest uppercase mb-5">Step 2 — 回响</div>
        <h2 ref={h1Ref} className={`text-[clamp(2rem,5vw,3.5rem)] font-extrabold leading-[1.15] tracking-tight mb-6 text-ink transition-all duration-800 ${h1Visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[30px]'}`}>
          <span data-split-text>接下来，把养分转化为成果。</span>
        </h2>
        <p ref={pRef} className={`text-[clamp(1rem,2vw,1.2rem)] text-ink-light leading-[1.8] mb-10 max-w-[600px] transition-all duration-800 ${pVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[30px]'}`}>
          品味是输入，回响是输出。<br />
          像看电视一样，一个频道一个频道地翻。
        </p>

        <ProjectViewer />

        <div className="mt-6">
          <div className="flex items-center justify-center gap-4 mb-8">
            <span className="flex-1 h-px bg-gradient-to-r from-transparent to-black/8" />
            <span className="text-[11px] text-ink-faint font-mono uppercase tracking-wider">操作指南</span>
            <span className="flex-1 h-px bg-gradient-to-l from-transparent to-black/8" />
          </div>
          <div className="grid grid-cols-3 gap-3">
            {[
              { icon: '←→', title: '左右滑动', desc: '触摸板 / 鼠标拖拽横向滚动' },
              { icon: '⌨', title: '键盘导航', desc: '左右方向键切换频道' },
              { icon: '⬤', title: '点击导航', desc: '底部圆点 / 箭头按钮切换' },
            ].map((tip, i) => (
              <div key={i} className="p-4 bg-paper-3 border border-black/4 rounded-xl text-center ripple-container glass-hover" onMouseDown={ripple}>
                <div className="text-lg mb-1">{tip.icon}</div>
                <div className="text-[11px] font-semibold text-ink mb-0.5">{tip.title}</div>
                <div className="text-[10px] text-ink-faint">{tip.desc}</div>
              </div>
            ))}
          </div>
        </div>

        <VibeCoding />
      </div>
    </section>
  )
}
