import { ArrowUpRight, Download } from "lucide-react";
import { navigation, siteProfile } from "../content/site";

export default function Navigation() {
  return (
    <header className="site-nav">
      <a className="brand" href="/" aria-label="返回首页">
        <span className="brand-mark">A</span>
        <span>{siteProfile.siteName}</span>
      </a>
      <nav aria-label="主导航">
        {navigation.map((item) => (
          <a key={item.href} href={item.href}>
            {item.label}
          </a>
        ))}
      </nav>
      <a className="nav-action" href={siteProfile.resume}>
        <Download size={16} />
        简历
        <ArrowUpRight size={14} />
      </a>
    </header>
  );
}
