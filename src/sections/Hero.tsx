import {
  ArrowDown,
  BookOpen,
  Bot,
  Brain,
  Coffee,
  FileCode2,
  Network,
  Plus,
  Search
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useRef, useState } from "react";
import { easterEggs } from "../content/site";

type Point = { x: number; y: number };

const stackItems = [
  { label: "GEO", icon: Search, className: "item-geo" },
  { label: "AdFlow", icon: Network, className: "item-adflow" },
  { label: "Aha Wiki", icon: BookOpen, className: "item-wiki" },
  { label: "Codex", icon: FileCode2, className: "item-codex" },
  { label: "Loop", icon: Bot, className: "item-loop" },
  { label: "Taste", icon: Brain, className: "item-harness" }
];

export default function Hero() {
  const reduceMotion = useReducedMotion();
  const [cup, setCup] = useState<Point>({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const [pouring, setPouring] = useState(false);
  const [egg, setEgg] = useState("");
  const stationRef = useRef<HTMLDivElement>(null);

  const finishDrag = () => {
    setDragging(false);
    const station = stationRef.current?.getBoundingClientRect();
    const screen = stationRef.current?.closest(".hero-scene")?.getBoundingClientRect();
    const cupViewport = screen ? { x: screen.left + cup.x, y: screen.top + cup.y } : cup;

    if (
      station &&
      cupViewport.x > station.left - 80 &&
      cupViewport.x < station.right + 80 &&
      cupViewport.y > station.top - 20 &&
      cupViewport.y < station.bottom + 120
    ) {
      setPouring(true);
      setEgg(easterEggs[Math.floor(Math.random() * easterEggs.length)]);
      window.setTimeout(() => setPouring(false), 2300);
      window.setTimeout(() => {
        setCup({ x: 0, y: 0 });
        setEgg("");
      }, 5200);
      return;
    }

    setCup({ x: 0, y: 0 });
  };

  return (
    <section className="hero stack-hero" id="top">
      <motion.div
        className="stack-device"
        initial={reduceMotion ? false : { opacity: 0, scale: 0.98, y: 18 }}
        animate={reduceMotion ? undefined : { opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="device-notch" aria-hidden="true" />
        <div className="hero-scene stack-canvas premium-showroom" aria-label="Zachary personal AI stack">
          <div className="stack-copy">
            <p className="eyebrow">Zachary OS / AI-native studio</p>
            <h1>
              Systems
              <span>with taste.</span>
            </h1>
            <p>Personal AI work, edited down to its essentials.</p>
          </div>

          <div className="stack-person" aria-label="Zachary">
            <div className="person-head" />
            <div className="person-body" />
            <div className="person-leg left" />
            <div className="person-leg right" />
            <div className="person-shadow" />
            <div className="person-label">
              <span>Zachary</span>
              <Plus size={16} />
            </div>
          </div>

          {stackItems.map(({ label, icon: Icon, className }) => (
            <div className={`stack-object ${className}`} key={label}>
              <div className="object-visual">
                <Icon size={34} strokeWidth={1.8} />
              </div>
              <div className="object-label">{label}</div>
            </div>
          ))}

          <div ref={stationRef} className={`stack-object water-station os-water item-water ${pouring ? "is-pouring" : ""}`}>
            <div className="object-visual">
              <Coffee size={32} />
            </div>
            <div className="object-label">AI Water</div>
          </div>

          <button
            className={`paper-cup ${dragging ? "is-dragging" : ""}`}
            type="button"
            aria-label="拖动水杯到 AI Water 下方接水"
            style={cup.x || cup.y ? { left: cup.x, top: cup.y, right: "auto", bottom: "auto" } : undefined}
            onPointerDown={(event) => {
              setDragging(true);
              event.currentTarget.setPointerCapture(event.pointerId);
            }}
            onPointerMove={(event) => {
              if (!dragging) return;
              const screen = event.currentTarget.closest(".hero-scene")?.getBoundingClientRect();
              setCup({
                x: event.clientX - (screen?.left ?? 0) - 28,
                y: event.clientY - (screen?.top ?? 0) - 28
              });
            }}
            onPointerUp={finishDrag}
          >
            cup
          </button>

          <a className="stack-cta magnetic-link" href="#taste">
            Enter the system
            <ArrowDown size={18} />
          </a>

          {egg && <div className="egg-bubble">{egg}</div>}
        </div>
      </motion.div>
    </section>
  );
}
