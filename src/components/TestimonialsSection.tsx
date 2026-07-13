import { testimonials } from '../data/siteData'

export default function TestimonialsSection() {
  const doubled = [...testimonials, ...testimonials]

  return (
    <section className="py-20 bg-paper overflow-hidden">
      <div className="text-center mb-10">
        <div className="font-mono text-[13px] text-ink-faint tracking-widest uppercase mb-3">语录</div>
        <h2 className="text-[clamp(1.8rem,4vw,2.8rem)] font-extrabold text-ink tracking-tight"><span data-split-text>这些年说过的话</span></h2>
      </div>
      <div className="overflow-hidden py-5 mask-fade-x-tight">
        <div className="flex gap-4 animate-testimonials w-max">
          {doubled.map((t, i) => (
            <div key={i} className="flex-[0_0_320px] p-6 bg-paper-2 border border-black/8 rounded-2xl ripple-container glass-hover">
              <div className="text-lg text-ink leading-relaxed mb-3 font-medium text-balance">"{t.text}"</div>
              <div className="text-[11px] text-ink-faint font-mono">{t.author}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
