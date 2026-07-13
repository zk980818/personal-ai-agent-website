import { ArrowUp, Github, Mail, QrCode } from "lucide-react";
import Reveal from "../components/Reveal";
import { siteProfile } from "../content/site";

export default function Contact() {
  return (
    <footer className="section contact-section" id="contact">
      <Reveal className="contact-grid">
        <div>
          <p className="eyebrow">08 / Contact</p>
          <h2>如果你在做 AI、产品、Agent 或新的商业实验，我们可以聊聊。</h2>
        </div>
        <div className="contact-actions">
          <a className="button primary" href={`mailto:${siteProfile.email}`}>
            <Mail size={18} />
            {siteProfile.email}
          </a>
          <a className="button secondary" href={siteProfile.github}>
            <Github size={18} />
            GitHub
          </a>
          <div className="qr-placeholder">
            <QrCode size={26} />
            <span>微信二维码占位，800x800 PNG/WebP</span>
          </div>
        </div>
      </Reveal>
      <div className="footer-line">
        <span>© 2026 {siteProfile.siteName}</span>
        <span>React · Vite · TypeScript · Tailwind · Motion · GSAP · Lenis</span>
        <a href="#top" aria-label="回到顶部">
          <ArrowUp size={18} />
        </a>
      </div>
    </footer>
  );
}
