# News HTML Generator

一个基于 Electron + Vue 3 + TypeScript 的新闻内容生成和展示应用。使用 OpenAI API 搜索并生成精美的 HTML 格式新闻。

## 🎯 功能特性

- **智能新闻生成**：使用 OpenAI API 搜索最新新闻并生成内容
- **精美的 HTML 展示**：自动生成美观的新闻页面，支持多种设计风格
- **iPhone 样式界面**：模拟 iPhone 设备展示新闻内容
- **多平台支持**：支持 Windows、macOS 和 Linux
- **现代技术栈**：Electron 39 + Vue 3 + TypeScript

## 🚀 快速开始

### 环境要求

- Node.js 18+  
- Yarn
- Git

### 安装

```bash
# 克隆仓库
git clone https://github.com/yourusername/news-html.git
cd news-html

# 安装依赖
yarn
```

### 配置 OpenAI API

1. 复制 `.env.example` 文件为 `.env`
2. 在 `.env` 文件中添加你的 OpenAI API Key：

```env
OPENAI_API_KEY=your_api_key_here
```

### 开发模式

```bash
# 启动开发服务器
yarn dev
```

应用会自动打开，你可以在开发模式下测试和调试。

### 构建发布

```bash
# 构建应用
# Windows
yarn build:win

# macOS
yarn build:mac

# Linux
yarn build:linux
```

构建产物会生成在 `dist` 目录中。

## 📁 项目结构

```
├── src/
│   ├── main/           # 主进程代码
│   │   ├── client.ts    # OpenAI API 客户端
│   │   ├── prompt.ts    # 新闻生成提示词
│   │   ├── parser.ts    # 新闻响应解析器
│   │   └── index.ts     # 主进程入口
│   ├── preload/         # 预加载脚本
│   └── renderer/        # 渲染进程代码
│       ├── src/
│       │   ├── components/  # Vue 组件
│       │   │   └── Iphone.vue  # iPhone 样式组件
│       │   ├── assets/      # 静态资源
│       │   ├── App.vue      # 主应用组件
│       │   └── main.ts      # 渲染进程入口
│       └── index.html    # HTML 模板
├── build/            # 构建配置
├── resources/        # 资源文件
├── electron.vite.config.ts  # Vite 配置
└── package.json      # 项目配置
```

## 🎨 设计特点

### 新闻生成
- 搜索最近10天内的相关新闻
- 自动生成符合 HTML 格式的新闻内容
- 支持多种设计风格：简约卡片、渐变主题、杂志风、新闻简报

### 界面设计
- **iPhone 样式**：模拟 iPhone 设备的视觉效果
- **现代简约**：干净整洁的界面设计
- **响应式布局**：适配不同屏幕尺寸
- **美观的卡片**：精心设计的新闻卡片样式

### 技术实现
- **Electron 主进程**：处理窗口管理和 API 调用
- **Vue 3 渲染进程**：负责 UI 展示
- **OpenAI API**：提供智能新闻生成能力
- **TypeScript**：类型安全的代码

## 📄 使用说明

1. **启动应用**：运行 `yarn dev` 启动开发服务器
2. **输入需求**：在主界面输入你想要的新闻主题
3. **生成新闻**：点击生成按钮，应用会调用 OpenAI API 生成新闻
4. **查看详情**：点击新闻卡片查看详细内容
5. **关闭窗口**：点击 iPhone 界面的关闭按钮

## 🔧 开发指南

### 代码规范
- 使用 Prettier 进行代码格式化
- 使用 ESLint 进行代码检查
- 遵循 TypeScript 类型规范

### 常用命令

```bash
# 格式化代码
yarn format

# 代码检查
yarn lint

# 类型检查
yarn typecheck

# 启动开发服务器
yarn dev

# 构建应用
yarn build
```

## 📦 依赖

- **核心依赖**：
  - `electron` - 跨平台桌面应用框架
  - `vue` - 前端框架
  - `openai` - OpenAI API 客户端
  - `element-plus` - UI 组件库

- **开发依赖**：
  - `electron-vite` - Electron 项目构建工具
  - `typescript` - 类型系统
  - `vite` - 前端构建工具
  - `sass-embedded` - CSS 预处理器

## 🌟 特色功能

1. **智能新闻搜索**：使用 OpenAI API 搜索最新、最相关的新闻
2. **HTML 自动生成**：根据新闻内容自动生成美观的 HTML 页面
3. **多风格设计**：支持多种新闻展示风格，适应不同类型的新闻
4. **iPhone 模拟器**：提供沉浸式的新闻阅读体验
5. **一键分享**：方便分享新闻链接

## 🤝 贡献

欢迎贡献代码、报告问题或提出建议！

1. Fork 本仓库
2. 创建你的特性分支 (`git checkout -b feature/amazing-feature`)
3. 提交你的更改 (`git commit -m 'Add some amazing feature'`)
4. 推送到分支 (`git push origin feature/amazing-feature`)
5. 打开一个 Pull Request

## 📄 许可证

本项目采用 MIT 许可证 - 查看 [LICENSE](LICENSE) 文件了解详情

## 📞 联系方式

- 项目链接：[https://github.com/yourusername/news-html](https://github.com/yourusername/news-html)
- 作者：Your Name
- 邮箱：your.email@example.com

---

**享受智能新闻生成的乐趣！** 📰✨