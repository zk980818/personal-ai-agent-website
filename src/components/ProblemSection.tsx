import { marqueeItems } from '../data/siteData'
import { useScrollReveal } from '../hooks/useScrollReveal'

export default function ProblemSection() {
  const { ref: h1Ref, visible: h1Visible } = useScrollReveal<HTMLHeadingElement>()
  const { ref: h2Ref, visible: h2Visible } = useScrollReveal<HTMLHeadingElement>({ delay: 200 })
  const { ref: pRef, visible: pVisible } = useScrollReveal<HTMLParagraphElement>({ delay: 400 })

  const doubled = [...marqueeItems, ...marqueeItems]

  return (
    <section className="py-[120px] pb-[100px] bg-paper text-center">
      <div className="container-width">
        <h2 ref={h1Ref} className={`text-[clamp(2.5rem,7vw,5rem)] font-extrabold leading-[1.1] tracking-tight text-ink mb-10 transition-all duration-800 ${h1Visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[30px]'}`}>
          <span data-split-text>用 AI 做事很简单。</span>
        </h2>
        <h2 ref={h2Ref} className={`text-[clamp(2.5rem,7vw,5rem)] font-extrabold leading-[1.1] tracking-tight text-ink-lighter mb-15 transition-all duration-800 ${h2Visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[30px]'}`}>
          <span data-split-text>知道用 AI 做什么很难。</span>
        </h2>
        <p ref={pRef} className={`text-[clamp(1rem,2vw,1.3rem)] text-ink-light leading-[1.8] mb-5 transition-all duration-800 ${pVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[30px]'}`}>
          好的想法不会凭空出现。<br />
          它们来自 <span className="text-ink font-semibold">分析你的每一次 AI 觉醒</span>。<br />
          这叫做 AI-native 工作哲学。
        </p>
        <p className={`text-[clamp(1rem,2vw,1.3rem)] text-ink-lighter italic transition-all duration-800 ${pVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[30px]'}`}>
          而这需要时间。
        </p>
      </div>

      <div className="mt-20 overflow-hidden py-5 mask-fade-x" data-parallax data-parallax-speed="0.15">
        <div className="flex gap-8 animate-marquee w-max">
          {doubled.map((item, i) => (
            <span key={i} className="text-lg font-semibold text-ink-lighter font-mono whitespace-nowrap px-5 py-2 border border-black/8 rounded-full bg-paper-2 ripple-container glass-hover">
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
