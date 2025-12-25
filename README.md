# Christmas Tree Space 🎄

这是一个 3D 交互式圣诞树网页项目，使用手势控制实现魔法般的交互体验。

**在线预览**: [https://christmas-tree.space/]

<img width="1552" height="1121" alt="image" src="https://github.com/user-attachments/assets/c96f5f14-d837-43d1-a26a-3c06edfe198d" />

## ✨ 功能特性

- 🎄 **手势控制**：通过摄像头识别手势，控制圣诞树的形态变化
- 📸 **照片上传**：上传最多 12 张照片，在 3D 空间中展示
- 💾 **本地存储**：照片自动保存在浏览器本地，刷新不丢失
- 🎵 **背景音乐**：圣诞主题音乐营造节日氛围
- ⭐ **自定义文字**：在星星上添加专属祝福语

## 🎮 手势控制说明

本项目支持以下手势操作：

| 手势            | 效果                 | 说明                           |
| --------------- | -------------------- | ------------------------------ |
| ✊ **握拳**     | 粒子聚合成圣诞树     | 将手握成拳头，保持手势稳定     |
| 🖐️ **张开手掌** | 圣诞树爆炸成粒子星空 | 完全张开手掌，五指分开         |
| 🤏 **捏合手势** | 选中并放大照片       | 拇指和食指捏合（在星空模式下） |
| 👋 **移动手部** | 环绕旋转场景         | 在星空模式下移动手部位置       |

**重要提示**：只需保持手势稳定即可触发，无需点击或移动鼠标！

## 🛠 本地开发

### 前提条件

- Node.js (推荐 v18 或更高版本)
- npm 或 yarn

### 安装步骤

```bash
# 克隆仓库
git clone <YOUR_GIT_URL>

# 进入项目目录
cd christmas-tree

# 安装依赖
npm install

# 启动开发服务器
npm run dev
```

开发服务器启动后，在浏览器中访问 `http://localhost:5173`

## 📦 构建和部署

### 构建生产版本

```bash
# 构建项目
npm run build
```

构建完成后，生成的文件将在 `dist` 目录中。

### 部署方式

#### 方式一：使用 Vercel（推荐）

1. 在 [Vercel](https://vercel.com) 注册账号
2. 点击 "New Project"
3. 导入你的 GitHub 仓库
4. Vercel 会自动检测配置并部署
5. 部署完成后，你会获得一个 `.vercel.app` 域名

**分享给女朋友**：将 Vercel 提供的链接发送给她，她在手机浏览器中打开即可使用！

#### 方式二：使用 Netlify

1. 在 [Netlify](https://netlify.com) 注册账号
2. 点击 "Add new site" → "Import an existing project"
3. 连接你的 GitHub 仓库
4. 构建命令：`npm run build`
5. 发布目录：`dist`
6. 点击 "Deploy site"

#### 方式三：使用 GitHub Pages

```bash
# 安装 gh-pages
npm install -D gh-pages

# 在 package.json 中添加部署脚本
# "deploy": "npm run build && gh-pages -d dist"

# 部署
npm run deploy
```

部署后访问：`https://<your-username>.github.io/<repo-name>/`

#### 方式四：本地预览（临时分享）

```bash
# 构建并预览
npm run build
npm run preview
```

然后使用内网穿透工具（如 [ngrok](https://ngrok.com/)）：

```bash
# 安装 ngrok
npm install -g ngrok

# 启动内网穿透（假设预览端口是 4173）
ngrok http 4173
```

ngrok 会提供一个临时的公网链接，可以分享给女朋友。

### 📱 手机访问注意事项

1. **HTTPS 要求**：摄像头权限需要 HTTPS 或 localhost，部署到 Vercel/Netlify 会自动提供 HTTPS
2. **浏览器兼容性**：推荐使用 Chrome、Safari 或 Edge 浏览器
3. **权限授予**：首次访问时需要允许摄像头权限
4. **网络要求**：需要加载 MediaPipe 手势识别库，确保网络连接稳定

## 🎁 使用场景

- 🎄 圣诞节送给女朋友的浪漫礼物
- 📸 展示两人的美好回忆照片
- ✨ 通过手势交互增加趣味性
- 💝 自定义祝福语表达心意

## 💻 技术栈

- **Vite** - 极速的前端构建工具
- **TypeScript** - 类型安全的 JavaScript 超集
- **React** - 用于构建用户界面的库
- **Three.js** - 3D 图形渲染库
- **@react-three/fiber** - React 的 Three.js 渲染器
- **MediaPipe Hands** - Google 的手势识别库
- **shadcn-ui** - 高质量的 UI 组件集合
- **Tailwind CSS** - 原子化 CSS 框架

## 🐛 常见问题

### 手势识别不工作？

1. 确保浏览器已授予摄像头权限
2. 检查网络连接，MediaPipe 需要从 CDN 加载
3. 尝试刷新页面重新初始化
4. 确保光线充足，手部清晰可见

### 照片上传后消失？

照片存储在浏览器的 localStorage 中，如果清除浏览器数据会导致照片丢失。建议：

- 不要清除浏览器缓存
- 定期备份照片
- 使用同一浏览器访问

### 手机上无法使用？

1. 确保使用 HTTPS 访问（部署到 Vercel/Netlify）
2. 使用支持的浏览器（Chrome、Safari、Edge）
3. 检查摄像头权限是否被阻止
4. 确保手机系统版本不要太旧

## 📄 许可证

MIT License

---

Made with ❤️ for Christmas 🎄
