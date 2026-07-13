import { ArrowUpRight, Cpu } from "lucide-react";
import { navigation, siteProfile } from "../content/site";

export default function Navigation() {
  return (
    <header className="site-nav">
      <a className="brand" href="/" aria-label="返回 Zachary OS 首页">
        <span className="brand-mark">
          <Cpu size={16} />
        </span>
        <span>{siteProfile.siteName}</span>
      </a>
      <nav aria-label="主导航">
        {navigation.map((item) => (
          <a key={item.href} href={item.href}>
            {item.label}
          </a>
        ))}
      </nav>
      <a className="nav-action" href="#contact">
        联系
        <ArrowUpRight size={14} />
      </a>
    </header>
  );
}
