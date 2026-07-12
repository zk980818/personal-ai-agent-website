# AI Agent Product Builder Website

一个从零搭建的个人网站，用于展示职业经历、AI 与 Agent 实践、代表项目、个人方法论、文章和生活输入。

## 技术栈

- React
- Vite
- TypeScript
- Tailwind CSS
- Motion
- GSAP
- Lenis
- Lucide Icons
- React Router

## 本地开发

```bash
npm install
npm run dev
```

## 构建

```bash
npm run build
```

构建产物输出到 `dist/`。

## 内容修改指南

主要文案和数据集中在：

- `src/content/site.ts`：姓名、定位、导航、关于、AI 框架、Build 框架、项目、经历、文章、生活。
- `src/data/assets.ts`：素材清单数据。

补充真实资料时，优先替换 `siteProfile`、`projects`、`timeline` 和 `writings`。

## 新增项目指南

在 `src/content/site.ts` 的 `projects` 数组中新增对象，至少填写：

- `slug`
- `name`
- `intro`
- `background`
- `problem`
- `role`
- `solution`
- `process`
- `result`
- `metric`
- `reflection`
- `cover`
- `video`

项目详情页会自动通过 `/projects/:slug` 生成。

## 新增文章指南

在 `src/content/site.ts` 的 `writings` 数组中新增对象：

- `slug`
- `title`
- `tag`
- `excerpt`

当前文章正文为占位组件，后续可迁移到 Markdown / MDX。

## 部署到 Vercel

Vercel 配置已写入 `vercel.json`：

- Build Command: `npm run build`
- Output Directory: `dist`
- Framework: Vite

连接 GitHub 仓库后，Vercel 应能自动识别并部署。

## SEO 与基础配置

已包含：

- 页面标题与 Meta Description
- Open Graph / Twitter Card
- Favicon
- `robots.txt`
- `sitemap.xml`
- JSON-LD 结构化数据
- 404 页面
- React Router 刷新兜底配置

部署后请把 `https://example.com` 替换为真实域名。

## 当前已知问题

- 个人姓名、头像、项目数据、联系方式和真实经历尚未提供。
- Hero 角色动画目前为 DOM/CSS 占位，待替换为真实 WebM/MP4 或插画动效。
- GitHub 与 Vercel 部署需要账号授权或现有远程仓库。

## 下一阶段优化建议

- 补齐真实项目与量化结果。
- 加入真实项目截图、视频和头像。
- 将文章迁移到 Markdown / MDX。
- 用 Lighthouse 检查线上性能和无障碍。
- 根据真实个人资料重新微调 Hero 文案与视觉重心。
