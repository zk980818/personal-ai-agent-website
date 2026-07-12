import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import AssetPlaceholder from "../components/AssetPlaceholder";
import { projects } from "../content/site";
import { setPageTitle } from "../utils/seo";

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = projects.find((item) => item.slug === slug);

  useEffect(() => {
    setPageTitle(project?.name ?? "项目未找到");
  }, [project?.name]);

  if (!project) {
    return (
      <main className="detail-page">
        <Link className="back-link" to="/">
          <ArrowLeft size={18} />
          返回首页
        </Link>
        <h1>项目未找到</h1>
      </main>
    );
  }

  const fields = [
    ["项目背景", project.background],
    ["核心问题", project.problem],
    ["我的角色", project.role],
    ["解决方案", project.solution],
    ["推进过程", project.process],
    ["项目结果", project.result],
    ["量化数据", project.metric],
    ["复盘思考", project.reflection]
  ];

  return (
    <main className="detail-page">
      <Link className="back-link" to="/">
        <ArrowLeft size={18} />
        返回首页
      </Link>
      <p className="eyebrow">Project Detail</p>
      <h1>{project.name}</h1>
      <p className="detail-lead">{project.intro}</p>
      <div className="detail-media">
        <AssetPlaceholder label={project.cover} />
        <AssetPlaceholder label={project.video} kind="video" />
      </div>
      <div className="detail-fields">
        {fields.map(([label, value]) => (
          <section key={label}>
            <CheckCircle2 size={18} />
            <h2>{label}</h2>
            <p>{value}</p>
          </section>
        ))}
      </div>
    </main>
  );
}
