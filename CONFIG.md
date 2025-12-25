# 配置指南 ⚙️

本文档说明如何配置预设照片和祝福语，以及如何隐藏上传和编辑功能。

## 📸 配置预设照片

### 第一步：准备照片

1. 将你的照片放在 `public/photos` 目录下
2. 照片已经在这个目录中了，包括：
   - mmexport1763192902490.jpg
   - mmexport1763104949422.jpg
   - mmexport1763104929138.jpg
   - 等等...

### 第二步：配置照片路径

打开 `src/config/presets.ts` 文件，找到 `PRESET_PHOTOS` 数组：

```typescript
export const PRESET_PHOTOS = [
  '/photos/mmexport1763192902490.jpg',
  '/photos/mmexport1763104949422.jpg',
  '/photos/mmexport1763104929138.jpg',
  // ... 更多照片
];
```

**说明**：
- 路径以 `/photos/` 开头
- 最多可以添加 12 张照片
- 照片会按照数组顺序显示
- 如果想删除某张照片，直接删除对应的行即可
- 如果想添加新照片，先放到 `public/photos` 目录，然后在数组中添加路径

### 照片顺序调整

只需要调整数组中的顺序即可：

```typescript
export const PRESET_PHOTOS = [
  '/photos/最喜欢的照片.jpg',  // 这张会最先显示
  '/photos/第二喜欢的.jpg',
  '/photos/第三张.jpg',
  // ...
];
```

---

## 💝 配置祝福语

打开 `src/config/presets.ts` 文件，找到 `PRESET_BLESSING`：

```typescript
export const PRESET_BLESSING = '圣诞快乐，我最爱的宝贝 💝';
```

**修改示例**：

```typescript
// 简短版
export const PRESET_BLESSING = 'Merry Christmas 🎄';

// 浪漫版
export const PRESET_BLESSING = '愿我们永远在一起 ✨';

// 表情版
export const PRESET_BLESSING = '🎄 圣诞快乐 💝 我爱你 ✨';

// 英文版
export const PRESET_BLESSING = 'Merry Christmas, My Love 💖';

// 长文版（建议不超过30字）
export const PRESET_BLESSING = '这个圣诞节，想和你一起度过每一个温暖的时刻';
```

**注意事项**：
- 建议不超过 30 个字符（包括空格和 emoji）
- 可以使用 emoji 表情
- 文字会显示在圣诞树顶部的星星上
- 支持中英文混合

---

## 🎛️ 功能开关配置

在 `src/config/presets.ts` 文件中，找到 `FEATURES` 对象：

```typescript
export const FEATURES = {
  // 是否显示照片上传按钮
  showPhotoUpload: false,
  
  // 是否显示祝福语编辑按钮
  showTextEdit: false,
  
  // 是否使用预设照片
  usePresetPhotos: true,
  
  // 是否使用预设祝福语
  usePresetBlessing: true,
};
```

### 配置说明

#### `showPhotoUpload`
- `true`: 显示右下角的"添加照片"按钮
- `false`: 隐藏照片上传功能（推荐）

**使用场景**：
- 如果你已经在 `public/photos` 中准备好了照片，设置为 `false`
- 如果想让用户自己上传照片，设置为 `true`

#### `showTextEdit`
- `true`: 显示右下角的编辑按钮（铅笔图标）
- `false`: 隐藏祝福语编辑功能（推荐）

**使用场景**：
- 如果你已经设置好了祝福语，设置为 `false`
- 如果想让用户自己编辑祝福语，设置为 `true`

#### `usePresetPhotos`
- `true`: 使用 `PRESET_PHOTOS` 中配置的照片
- `false`: 使用浏览器 localStorage 中存储的照片

**使用场景**：
- 通常设置为 `true`，使用预设照片
- 只有在需要用户自己上传照片时才设置为 `false`

#### `usePresetBlessing`
- `true`: 使用 `PRESET_BLESSING` 中配置的祝福语
- `false`: 使用浏览器 localStorage 中存储的祝福语

**使用场景**：
- 通常设置为 `true`，使用预设祝福语
- 只有在需要用户自己编辑祝福语时才设置为 `false`

---

## 🎯 推荐配置方案

### 方案一：完全预设（推荐给女朋友）

```typescript
export const FEATURES = {
  showPhotoUpload: false,    // 隐藏上传按钮
  showTextEdit: false,       // 隐藏编辑按钮
  usePresetPhotos: true,     // 使用预设照片
  usePresetBlessing: true,   // 使用预设祝福语
};
```

**适用场景**：
- 你已经准备好了照片和祝福语
- 想给女朋友一个完整的惊喜
- 不希望她修改内容

**优点**：
- 界面简洁，没有多余按钮
- 照片和祝福语都是你精心准备的
- 她只需要体验手势交互

---

### 方案二：允许自定义

```typescript
export const FEATURES = {
  showPhotoUpload: true,     // 显示上传按钮
  showTextEdit: true,        // 显示编辑按钮
  usePresetPhotos: true,     // 初始使用预设照片
  usePresetBlessing: true,   // 初始使用预设祝福语
};
```

**适用场景**：
- 你想提供默认内容，但允许她修改
- 想让她参与互动，上传自己喜欢的照片
- 让她也可以写祝福语

**优点**：
- 更有互动性
- 她可以个性化定制
- 你们可以一起添加内容

---

### 方案三：完全自定义

```typescript
export const FEATURES = {
  showPhotoUpload: true,     // 显示上传按钮
  showTextEdit: true,        // 显示编辑按钮
  usePresetPhotos: false,    // 不使用预设照片
  usePresetBlessing: false,  // 不使用预设祝福语
};
```

**适用场景**：
- 你想让她完全自己配置
- 作为一个空白画布让她创作
- 你们一起在线上操作

---

## 📝 完整配置示例

### 示例一：给女朋友的圣诞惊喜

```typescript
// src/config/presets.ts

export const PRESET_PHOTOS = [
  '/photos/mmexport1763192902490.jpg',  // 我们第一次约会
  '/photos/mmexport1763104949422.jpg',  // 一起看电影
  '/photos/mmexport1763104929138.jpg',  // 海边旅行
  '/photos/mmexport1763104915063.jpg',  // 生日快乐
  '/photos/mmexport1763104785012.jpg',  // 一起做饭
  '/photos/mmexport1763104760623.jpg',  // 游乐园
  '/photos/mmexport1763104734971.jpg',  // 看日出
  '/photos/mmexport1761217411225.jpg',  // 情人节
  '/photos/mmexport1761217407120.jpg',  // 周年纪念
  '/photos/mmexport1760882403479.jpg',  // 最近的自拍
];

export const PRESET_BLESSING = '宝贝，圣诞快乐！愿我们永远幸福 💝';

export const FEATURES = {
  showPhotoUpload: false,
  showTextEdit: false,
  usePresetPhotos: true,
  usePresetBlessing: true,
};
```

---

## 🔄 修改后的步骤

1. **编辑配置文件**
   ```bash
   # 打开配置文件
   code src/config/presets.ts
   ```

2. **修改照片路径**
   - 确保照片在 `public/photos` 目录
   - 更新 `PRESET_PHOTOS` 数组

3. **修改祝福语**
   - 更新 `PRESET_BLESSING` 字符串

4. **调整功能开关**
   - 根据需求修改 `FEATURES` 对象

5. **重新构建**
   ```bash
   npm run build
   ```

6. **本地预览**
   ```bash
   npm run preview
   ```

7. **部署**
   - 提交代码到 GitHub
   - Vercel 会自动重新部署

---

## ⚠️ 注意事项

### 照片大小

- 建议每张照片不超过 500KB
- 如果照片太大，可以使用在线压缩工具：
  - [TinyPNG](https://tinypng.com/)
  - [Squoosh](https://squoosh.app/)

### 照片格式

支持的格式：
- ✅ JPG/JPEG
- ✅ PNG
- ✅ WebP
- ❌ GIF（不推荐，文件太大）

### 路径注意

- 路径必须以 `/photos/` 开头
- 文件名区分大小写
- 不要有中文文件名（可能导致问题）

### 祝福语长度

- 推荐：10-20 个字符
- 最大：50 个字符
- 太长会显示不全或换行

---

## 🎁 快速开始

如果你现在就想配置，按照这个流程：

1. **准备照片**（已完成 ✅）
   - 照片已经在 `public/photos` 目录

2. **编辑配置**
   ```bash
   code src/config/presets.ts
   ```

3. **修改祝福语**
   ```typescript
   export const PRESET_BLESSING = '你的祝福语';
   ```

4. **隐藏按钮**
   ```typescript
   export const FEATURES = {
     showPhotoUpload: false,
     showTextEdit: false,
     usePresetPhotos: true,
     usePresetBlessing: true,
   };
   ```

5. **构建并预览**
   ```bash
   npm run build
   npm run preview
   ```

6. **测试**
   - 打开浏览器访问
   - 检查照片是否正确显示
   - 检查祝福语是否正确
   - 确认没有上传和编辑按钮

7. **部署**
   ```bash
   git add .
   git commit -m "配置预设照片和祝福语"
   git push
   ```

---

## 🆘 常见问题

### Q: 照片不显示？

**A**: 检查以下几点：
1. 照片是否在 `public/photos` 目录
2. 路径是否正确（以 `/photos/` 开头）
3. 文件名是否匹配（区分大小写）
4. 重新构建项目 `npm run build`

### Q: 祝福语没有更新？

**A**: 
1. 检查 `usePresetBlessing` 是否为 `true`
2. 清除浏览器缓存
3. 重新构建项目

### Q: 按钮还是显示？

**A**:
1. 检查 `showPhotoUpload` 和 `showTextEdit` 是否为 `false`
2. 重新构建项目
3. 刷新浏览器（Ctrl+Shift+R 强制刷新）

### Q: 想临时测试不同配置？

**A**:
```bash
# 修改配置后
npm run dev

# 在浏览器中测试
# 满意后再构建部署
npm run build
```

---

## 🎉 完成！

现在你已经知道如何配置预设照片和祝福语了！

记得：
- 照片放在 `public/photos`
- 配置在 `src/config/presets.ts`
- 修改后要重新构建
- 部署前先本地测试

祝你配置顺利！🎄✨

