# 素材清单

| 素材 | 推荐内容 | 比例 | 尺寸 | 格式 |
| --- | --- | --- | --- | --- |
| Hero 角色动画 | 张小跳、人物、饮水机、电脑桌场景；提供静态首帧兜底 | 16:9 | 1920x1080 | WebM / MP4 + WebP |
| 个人头像 | 自然光或工作场景肖像，避免证件照质感 | 4:5 | 1200x1500 | WebP |
| 项目封面 | 每个项目一张能说明问题场景的真实截图或设计图 | 16:9 | 1600x900 | WebP / AVIF |
| 项目演示视频 | 录制关键流程，控制在 10 至 30 秒 | 16:9 | 1920x1080 | WebM / MP4 |
| 微信二维码 | 单独图片，部署前确认是否公开展示 | 1:1 | 800x800 | PNG / WebP |
| 简历 PDF | 脱敏版中文或英文简历 | A4 | 小于 3MB | PDF |
| Open Graph 封面 | 网站分享图，目前使用 SVG 占位 | 1.91:1 | 1200x630 | PNG / WebP / SVG |

## 命名建议

- `hero-scene-poster.webp`
- `hero-scene.webm`
- `avatar.webp`
- `project-agent-workbench-cover.webp`
- `project-agent-workbench-demo.webm`
- `wechat-qr.webp`
- `resume.pdf`

## 放置位置

静态公开素材可放在 `public/`。如果后续需要组件内按需加载，可放在 `src/assets/` 并由 Vite 打包。
