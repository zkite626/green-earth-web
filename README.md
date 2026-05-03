<div align="center">
  <h1>🌍 Green Earth (绿色地球) 🌍</h1>
  <p><strong>专注于环保教育的现代化互动网页，通过精美动画和游戏传播低碳生活理念</strong></p>

  <img src="https://img.shields.io/badge/React-18.2.0-61DBFB?style=for-the-badge&logo=react&logoColor=white" alt="React" />
  <img src="https://img.shields.io/badge/Vite-4.4.5-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-3.3.3-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Framer_Motion-10.16.4-0055FF?style=for-the-badge&logo=framer&logoColor=white" alt="Framer Motion" />
</div>

---

## 📖 项目简介

**Green Earth (绿色地球)** 是一个旨在推广低碳生活理念和环保教育的现代化 Web 应用。项目通过流畅的视觉动画（基于 Framer Motion）和有趣的互动小游戏，向用户传递保护地球、节约资源的愿景，让环保知识的获取变得既有趣又生动。

## ✨ 核心特性

- 🎨 **现代化的 UI 设计**：使用 **Tailwind CSS** 构建精美、响应式的界面，适配各种设备屏幕。
- 🪄 **流畅的互动动画**：集成 **Framer Motion**，打造丝滑的滚动加载、悬浮效果和转场动画。
- 🎮 **环保互动小游戏**：内置趣味互动游戏组件 (`Game.jsx`)，寓教于乐。
- 💡 **实用环保贴士**：直观展示日常低碳生活小技巧 (`Tips.jsx`)。
- ⚡ **极速开发体验**：基于 **Vite** 构建，提供极速的冷启动和模块热更新 (HMR)。

## 🛠️ 技术栈

- **核心框架**: [React 18](https://react.dev/)
- **构建工具**: [Vite 4](https://vitejs.dev/)
- **CSS 框架**: [Tailwind CSS 3](https://tailwindcss.com/)
- **动画库**: [Framer Motion](https://www.framer.com/motion/)

## 📂 项目结构

```text
green-earth-web/
├── public/                 # 静态资源 (不会被 Vite 处理)
├── src/
│   ├── components/         # React 组件库
│   │   ├── Navbar.jsx      # 导航栏
│   │   ├── Hero.jsx        # 欢迎首屏模块
│   │   ├── Vision.jsx      # 环保愿景模块
│   │   ├── Tips.jsx        # 环保贴士模块
│   │   ├── Game.jsx        # 互动游戏模块
│   │   └── Footer.jsx      # 页面底部信息
│   ├── App.jsx             # 根组件
│   ├── main.jsx            # React 挂载入口
│   └── index.css           # 全局样式及 Tailwind 引入
├── index.html              # 入口 HTML 文件
├── package.json            # 项目依赖和运行脚本
├── tailwind.config.js      # Tailwind CSS 配置文件
└── vite.config.js          # Vite 构建配置
```

## 🚀 快速开始

### 1. 克隆项目

```bash
git clone https://github.com/zkite626/green-earth-web.git
cd green-earth-web
```

### 2. 安装依赖

建议使用 `npm` 或 `yarn` 或 `pnpm`：

```bash
npm install
# 或者
yarn
```

### 3. 本地开发运行

```bash
npm run dev
# 或者
yarn dev
```
运行后，在浏览器访问控制台输出的本地地址（通常是 `http://localhost:5173/`）。

### 4. 生产环境构建

```bash
npm run build
```
构建后的静态文件将生成在 `dist` 目录中。预览构建产物：
```bash
npm run preview
```

## 🤝 参与贡献

欢迎大家参与贡献，一起让“绿色地球”项目变得更好！
1. Fork 本仓库
2. 创建您的特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交您的更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启一个 Pull Request

## 📄 许可证

该项目基于 **MIT** 许可证开源

---
<div align="center">
  <p>🌱 保护地球，从你我做起 🌱</p>
</div>
