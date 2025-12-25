# 部署指南 📦

本文档详细说明如何将圣诞树项目部署到各个平台，并生成分享链接给女朋友。

## 🚀 快速部署（推荐方案）

### 方案一：Vercel 部署（最简单）

Vercel 是最推荐的部署方案，零配置，自动 HTTPS，全球 CDN 加速。

#### 步骤：

1. **注册 Vercel 账号**

   - 访问 [https://vercel.com](https://vercel.com)
   - 使用 GitHub 账号登录（推荐）

2. **导入项目**

   - 点击 "Add New..." → "Project"
   - 选择你的 GitHub 仓库
   - 点击 "Import"

3. **配置项目**

   - Framework Preset: Vite
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Install Command: `npm install`

   （通常 Vercel 会自动检测，无需手动配置）

4. **部署**

   - 点击 "Deploy"
   - 等待 1-2 分钟，部署完成

5. **获取链接**

   - 部署成功后，你会看到类似这样的链接：
   - `https://christmas-tree-xxx.vercel.app`
   - 点击链接测试，确保一切正常

6. **分享给女朋友** 💝
   - 复制链接发送给她
   - 她在手机浏览器中打开即可
   - 首次访问需要允许摄像头权限

#### 自定义域名（可选）

如果你有自己的域名：

1. 在 Vercel 项目设置中点击 "Domains"
2. 添加你的域名
3. 按照提示配置 DNS 记录
4. 等待 DNS 生效（通常几分钟）

---

### 方案二：Netlify 部署

Netlify 也是一个优秀的部署平台，操作类似 Vercel。

#### 步骤：

1. **注册账号**

   - 访问 [https://netlify.com](https://netlify.com)
   - 使用 GitHub 账号登录

2. **导入项目**

   - 点击 "Add new site" → "Import an existing project"
   - 选择 "Deploy with GitHub"
   - 授权并选择你的仓库

3. **配置构建**

   - Build command: `npm run build`
   - Publish directory: `dist`
   - 点击 "Deploy site"

4. **获取链接**
   - 部署成功后获得链接：`https://xxx.netlify.app`
   - 可以在 Site settings → Domain management 中自定义域名

---

### 方案三：GitHub Pages

适合已经有 GitHub 仓库的情况。

#### 步骤：

1. **安装 gh-pages**

   ```bash
   npm install -D gh-pages
   ```

2. **修改 vite.config.ts**

   在配置中添加 base 路径：

   ```typescript
   export default defineConfig({
     base: "/christmas-tree/", // 替换为你的仓库名
     // ... 其他配置
   });
   ```

3. **添加部署脚本**

   在 `package.json` 中添加：

   ```json
   {
     "scripts": {
       "deploy": "npm run build && gh-pages -d dist"
     }
   }
   ```

4. **部署**

   ```bash
   npm run deploy
   ```

5. **配置 GitHub Pages**

   - 进入仓库 Settings → Pages
   - Source 选择 "gh-pages" 分支
   - 保存

6. **访问链接**
   - `https://<your-username>.github.io/<repo-name>/`

---

## 🏠 本地预览 + 临时分享

如果只是想临时分享给女朋友测试，可以使用内网穿透。

### 使用 ngrok

1. **注册并安装 ngrok**

   - 访问 [https://ngrok.com](https://ngrok.com)
   - 下载并安装
   - 注册获取 authtoken

2. **启动本地服务**

   ```bash
   npm run build
   npm run preview
   ```

   记住端口号（通常是 4173）

3. **启动 ngrok**

   ```bash
   ngrok http 4173
   ```

4. **获取临时链接**
   - ngrok 会显示一个公网链接，如：
   - `https://xxxx-xx-xx-xx-xx.ngrok-free.app`
   - 这个链接可以临时分享（免费版有时间限制）

### 使用 localtunnel

```bash
# 安装
npm install -g localtunnel

# 启动本地服务
npm run preview

# 创建隧道
lt --port 4173
```

---

## 📱 手机访问测试清单

部署完成后，在分享给女朋友之前，建议先自己测试：

- [ ] 在手机浏览器中打开链接
- [ ] 允许摄像头权限
- [ ] 测试握拳手势（圣诞树形态）
- [ ] 测试张开手掌（星空形态）
- [ ] 测试捏合手势（选中照片）
- [ ] 测试移动手部（旋转场景）
- [ ] 上传几张照片测试
- [ ] 检查音乐是否播放
- [ ] 测试自定义文字功能

---

## 🎁 分享话术参考

给女朋友发送链接时，可以这样说：

> 宝贝，我给你做了一个圣诞惊喜 🎄✨
>
> 打开这个链接：[你的部署链接]
>
> 记得要：
>
> 1. 用手机浏览器打开（推荐 Chrome）
> 2. 允许使用摄像头
> 3. 找个光线好的地方
> 4. 按照提示用手势控制
>
> 有四个魔法手势：
>
> - ✊ 握拳：变成圣诞树
> - 🖐️ 张开手：变成星空
> - 🤏 捏合：看照片
> - 👋 移动手：旋转视角
>
> 里面有我们的照片哦~ 💝

---

## 🔧 故障排查

### 部署失败

**问题**：构建失败，提示依赖错误
**解决**：

```bash
# 删除 node_modules 和 lock 文件
rm -rf node_modules package-lock.json
# 重新安装
npm install
# 本地测试构建
npm run build
```

### 手势识别不工作

**问题**：部署后手势识别失败
**原因**：MediaPipe 需要从 CDN 加载，可能网络问题
**解决**：

- 确保部署平台支持 HTTPS
- 检查浏览器控制台是否有 CORS 错误
- 尝试使用 VPN 或等待网络恢复

### 照片上传后刷新消失

**问题**：照片没有保存
**原因**：localStorage 可能被清除
**解决**：

- 提醒用户不要清除浏览器数据
- 使用同一浏览器访问
- 定期重新上传照片

---

## 📊 性能优化建议

部署后如果加载较慢，可以考虑：

1. **图片优化**

   - 上传前压缩照片（推荐 500KB 以内）
   - 使用 WebP 格式

2. **CDN 加速**

   - Vercel 和 Netlify 自带全球 CDN
   - 如果使用自己的服务器，考虑接入 Cloudflare

3. **懒加载**
   - 项目已实现 3D 场景懒加载
   - 首屏加载更快

---

## 🎉 完成！

现在你已经成功部署了圣诞树项目，可以分享给女朋友了！

祝你们圣诞快乐，感情甜蜜！🎄💝✨
