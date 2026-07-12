import { ArrowLeft } from "lucide-react";
import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { writings } from "../content/site";
import { setPageTitle } from "../utils/seo";

export default function WritingDetail() {
  const { slug } = useParams();
  const writing = writings.find((item) => item.slug === slug);

  useEffect(() => {
    setPageTitle(writing?.title ?? "文章未找到");
  }, [writing?.title]);

  if (!writing) {
    return (
      <main className="detail-page">
        <Link className="back-link" to="/">
          <ArrowLeft size={18} />
          返回首页
        </Link>
        <h1>文章未找到</h1>
      </main>
    );
  }

  return (
    <main className="detail-page article-page">
      <Link className="back-link" to="/">
        <ArrowLeft size={18} />
        返回首页
      </Link>
      <p className="eyebrow">{writing.tag}</p>
      <h1>{writing.title}</h1>
      <p className="detail-lead">{writing.excerpt}</p>
      <article>
        <p>
          这里是文章正文占位。补充真实文章后，可以继续沿用当前数据结构，或迁移到 Markdown / MDX 内容目录。
        </p>
        <p>
          推荐每篇文章围绕一个明确问题展开：问题是什么，旧答案是什么，你的判断是什么，项目证据是什么，最后落到什么行动。
        </p>
      </article>
    </main>
  );
}
