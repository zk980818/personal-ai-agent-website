import { ArrowDown, BriefcaseBusiness, MousePointer2, Sparkles, X } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import { siteProfile } from "../content/site";

export default function Hero() {
  const reduceMotion = useReducedMotion();
  const [sceneClosed, setSceneClosed] = useState(false);
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    const seen = localStorage.getItem("hero-scene-seen");
    if (seen) setCompact(true);
    localStorage.setItem("hero-scene-seen", "true");
  }, []);

  return (
    <section className="hero" id="top">
      <div className="hero-copy">
        <motion.p
          className="eyebrow"
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {siteProfile.status}
        </motion.p>
        <motion.h1
          initial={reduceMotion ? false : { opacity: 0, y: 28 }}
          animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.08 }}
        >
          {siteProfile.name}
          <span>{siteProfile.role}</span>
        </motion.h1>
        <motion.p
          className="hero-lead"
          initial={reduceMotion ? false : { opacity: 0, y: 28 }}
          animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.16 }}
        >
          {siteProfile.oneLiner}
        </motion.p>
        <motion.div
          className="hero-actions"
          initial={reduceMotion ? false : { opacity: 0, y: 22 }}
          animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.24 }}
        >
          <a className="button primary" href="#projects">
            查看项目
            <ArrowDown size={18} />
          </a>
          <a className="button secondary" href="#about">
            了解我
          </a>
        </motion.div>
      </div>

      <div className={`hero-scene ${sceneClosed ? "is-closed" : ""} ${compact ? "is-compact" : ""}`}>
        <button className="scene-close" aria-label="关闭首屏动画" onClick={() => setSceneClosed(true)}>
          <X size={16} />
        </button>
        <div className="scene-grid" />
        <motion.div
          className="water-station"
          animate={reduceMotion || compact ? undefined : { y: [0, -4, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        >
          <Sparkles size={18} />
          Water
        </motion.div>
        <motion.div
          className="character sidekick"
          initial={reduceMotion || compact ? false : { x: -120, opacity: 0 }}
          animate={reduceMotion || compact ? undefined : { x: 0, opacity: 1 }}
          transition={{ duration: 1.1, delay: 0.25 }}
        >
          张小跳
        </motion.div>
        <motion.div
          className="character builder"
          initial={reduceMotion || compact ? false : { x: 120, opacity: 0 }}
          animate={reduceMotion || compact ? undefined : { x: 0, opacity: 1 }}
          transition={{ duration: 1.1, delay: 0.45 }}
        >
          我
        </motion.div>
        <div className="desk">
          <BriefcaseBusiness size={20} />
          <span>Agent Console</span>
        </div>
        <div className="scene-note">
          <MousePointer2 size={15} />
          <span>首屏动画占位：后续替换为 1920x1080 WebM / 静态 WebP</span>
        </div>
      </div>
    </section>
  );
}
