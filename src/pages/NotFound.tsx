import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <main className="detail-page">
      <Link className="back-link" to="/">
        <ArrowLeft size={18} />
        返回首页
      </Link>
      <p className="eyebrow">404</p>
      <h1>这个页面暂时不存在。</h1>
      <p className="detail-lead">可能是链接还没接上，也可能是内容还在准备。</p>
    </main>
  );
}
