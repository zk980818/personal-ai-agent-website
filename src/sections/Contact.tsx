import { ArrowUp, Github, Mail, MessageCircle } from "lucide-react";
import Reveal from "../components/Reveal";
import { siteProfile } from "../content/site";

export default function Contact() {
  return (
    <footer className="section contact-section" id="contact">
      <Reveal className="contact-grid">
        <div>
          <p className="eyebrow">Contact</p>
          <h2>如果你也在做 AI-native 的工作，我想和你聊聊。</h2>
        </div>
        <div className="contact-actions">
          <a className="button primary" href={`mailto:${siteProfile.email}`}>
            <Mail size={18} />
            {siteProfile.email}
          </a>
          <a className="button secondary" href={siteProfile.github}>
            <Github size={18} />
            GitHub / zk980818
          </a>
          <div className="qr-placeholder">
            <MessageCircle size={26} />
            <span>WeChat：{siteProfile.wechat}</span>
          </div>
        </div>
      </Reveal>
      <div className="footer-line">
        <span>© 2026 {siteProfile.siteName}</span>
        <span>第一次发现需求，第二次就该自动完成。</span>
        <a href="#top" aria-label="回到顶部">
          <ArrowUp size={18} />
        </a>
      </div>
    </footer>
  );
}
