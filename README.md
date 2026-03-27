# AI背景移除工具 (Cloudflare Pages版)

基于 Cloudflare Pages + Remove.bg API 的在线图片背景移除工具。

## 技术栈

- **前端**: HTML + Tailwind CSS + JavaScript
- **后端**: Cloudflare Pages Functions
- **API**: Remove.bg

## 部署到 Cloudflare Pages

### 方法1: GitHub 集成（推荐）

1. 推送代码到 GitHub
2. 访问 [Cloudflare Dashboard](https://dash.cloudflare.com/)
3. Pages → Create a project → Connect to Git
4. 选择你的仓库
5. 构建设置：
   - **Build command**: 留空
   - **Build output directory**: `/`
6. 环境变量：
   - `REMOVEBG_API_KEY` = 你的 API Key
7. 点击 Save and Deploy

### 方法2: 直接上传

1. 访问 [Cloudflare Dashboard](https://dash.cloudflare.com/)
2. Pages → Create a project → Upload assets
3. 上传整个项目文件夹
4. 配置环境变量

## 项目结构

```
bg-remover-cloudflare/
├── index.html              # 主页面
├── app.js                  # 前端逻辑
└── functions/
    └── api/
        └── remove-bg.js    # API 处理
```

## 功能特点

- ✅ 拖拽上传图片
- ✅ AI 背景移除
- ✅ 原图对比预览
- ✅ 下载透明背景图
- ✅ 响应式设计

## License

MIT
