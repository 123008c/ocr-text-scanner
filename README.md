# 文字扫描王 (OCR Text Scanner)

**一款功能强大的 AI 驱动的文档扫描和文字识别应用**

[English](#english-version) | [中文](#中文版本)

---

## 中文版本

### 📱 应用简介

**文字扫描王**是一款专业的移动应用，集成了先进的文档扫描、图像处理和 AI 文字识别功能。用户可以快速扫描纸质文档、照片或任何包含文字的图像，应用会自动识别并提取文字内容。

### 🌟 核心功能

#### 1. **智能扫描**
- 📷 相机实时拍照扫描
- 🖼️ 从相册选择照片
- 🎯 自动文档边界检测
- ⚡ 快速处理和预览

#### 2. **图像编辑**
- 🎨 **6 种滤镜效果**
  - 原始色彩
  - 黑白模式
  - 灰度模式
  - 增强对比度
  - 暖色调
  - 冷色调
- 🔆 亮度调整（0-100%）
- 🔄 旋转功能（90°、180°、270°）
- 📐 **四角拖动调整** - 精确调整文档边界

#### 3. **AI 文字识别**
- 🤖 基于 AI 的 OCR 识别
- 🌍 多语言支持
- ✏️ 识别结果可编辑
- 📊 显示字符数、行数、单词数统计

#### 4. **文档管理**
- 📚 文档库 - 查看所有扫描文档
- 🔍 搜索功能 - 快速查找文档
- 📝 文档详情 - 查看和管理扫描页面
- 🗑️ 删除功能 - 长按删除不需要的文档

#### 5. **文本操作**
- 📋 复制到剪贴板
- 📤 分享文本内容
- 💾 导出为文件

### 🎯 使用场景

- 📄 扫描合同、发票、收据
- 📚 数字化书籍和笔记
- 🎓 扫描考试试卷和教材
- 💼 办公文档管理
- 📸 照片中的文字提取

### 🚀 快速开始

#### Web 预览
打开以下链接在浏览器中预览应用：
**https://8081-i4vvow2oolp6u7pnfz4xx-a1b1e440.sg1.manus.computer**

#### 本地开发

```bash
# 克隆仓库
git clone https://github.com/123008c/ocr-text-scanner.git
cd ocr-text-scanner

# 安装依赖
pnpm install

# 启动开发服务器
pnpm dev

# 启动 Metro 服务器（仅前端）
pnpm dev:metro

# 在 iOS 模拟器上运行
pnpm ios

# 在 Android 模拟器上运行
pnpm android

# 在浏览器中运行
pnpm dev
```

### 📋 系统要求

- **iOS**: 13.0 或更高版本
- **Android**: 5.0 或更高版本
- **Web**: 现代浏览器（Chrome、Safari、Firefox）

### 🛠️ 技术栈

| 技术 | 版本 | 用途 |
|------|------|------|
| React Native | 0.81.5 | 跨平台移动开发 |
| Expo | 54.0 | 快速开发和部署 |
| TypeScript | 5.9 | 类型安全 |
| NativeWind | 4.2 | Tailwind CSS 支持 |
| Expo Router | 6.0 | 路由管理 |
| React Query | 5.90 | 数据管理 |
| tRPC | 11.7 | 类型安全的 API |

### 📸 应用截图

#### 主屏幕
![主屏幕](/screenshots/home-screen.png)
- 大按钮快速开始扫描
- 最近文档列表
- 文档管理快捷方式

#### 相机屏幕
![相机屏幕](/screenshots/camera-screen.png)
- 实时相机预览
- 拍照和相册选择按钮
- 闪光灯控制

#### 预览屏幕
![预览屏幕](/screenshots/preview-screen.png)
- 图像预览
- 识别文字按钮
- 裁剪编辑选项
- 直接保存功能

#### 编辑屏幕
![编辑屏幕](/screenshots/edit-screen.png)
- 6 种滤镜效果
- 亮度调整滑块
- 旋转功能
- 四角拖动调整

#### 识别结果屏幕
![识别结果](/screenshots/ocr-result-screen.png)
- 识别的文字内容
- 文本统计信息
- 复制、分享、导出功能
- 编辑识别结果

#### 文档库屏幕
![文档库](/screenshots/library-screen.png)
- 所有扫描文档网格视图
- 文档搜索功能
- 长按删除文档

### ⚙️ 配置说明

#### app.config.ts
```typescript
const env = {
  appName: "文字扫描王",
  appSlug: "ocr-text-scanner",
  logoUrl: "https://...", // S3 URL
  scheme: "manus20251230083651",
  iosBundleId: "space.manus.ocr.text.scanner.t20251230083651",
  androidPackage: "space.manus.ocr.text.scanner.t20251230083651",
};
```

#### 主题配置 (theme.config.js)
```javascript
const themeColors = {
  primary: { light: '#0a7ea4', dark: '#0a7ea4' },
  background: { light: '#ffffff', dark: '#151718' },
  surface: { light: '#f5f5f5', dark: '#1e2022' },
  foreground: { light: '#11181C', dark: '#ECEDEE' },
  muted: { light: '#687076', dark: '#9BA1A6' },
  border: { light: '#E5E7EB', dark: '#334155' },
  success: { light: '#22C55E', dark: '#4ADE80' },
  warning: { light: '#F59E0B', dark: '#FBBF24' },
  error: { light: '#EF4444', dark: '#F87171' },
};
```

### 🔐 权限要求

#### iOS
- **相机权限** - 用于拍照扫描
- **相册权限** - 用于选择照片
- **照片库访问** - 用于保存扫描文档

#### Android
- `android.permission.CAMERA` - 相机访问
- `android.permission.READ_EXTERNAL_STORAGE` - 读取相册
- `android.permission.WRITE_EXTERNAL_STORAGE` - 保存文件

### 📊 项目结构

```
ocr-text-scanner/
├── app/                          # Expo Router 应用
│   ├── (tabs)/
│   │   ├── _layout.tsx          # Tab 导航布局
│   │   ├── index.tsx            # 主屏幕
│   │   └── settings.tsx         # 设置屏幕
│   ├── _layout.tsx              # 根路由
│   ├── camera.tsx               # 相机屏幕
│   ├── preview.tsx              # 预览屏幕
│   ├── edit.tsx                 # 编辑屏幕
│   ├── ocr-result.tsx           # OCR 结果屏幕
│   ├── library.tsx              # 文档库屏幕
│   └── document.tsx             # 文档详情屏幕
├── components/
│   ├── screen-container.tsx     # SafeArea 容器
│   ├── themed-view.tsx          # 主题视图
│   └── ui/
│       └── icon-symbol.tsx      # 图标映射
├── lib/
│   ├── image-processor.ts       # 图像处理工具
│   ├── scanner-storage.ts       # 本地存储服务
│   ├── ocr-api.ts               # OCR API 客户端
│   ├── trpc.ts                  # tRPC 客户端
│   └── utils.ts                 # 工具函数
├── types/
│   └── scanner.ts               # TypeScript 类型定义
├── server/
│   ├── routers.ts               # tRPC 路由
│   └── _core/
│       ├── index.ts             # 服务器入口
│       ├── llm.ts               # LLM 集成
│       └── trpc.ts              # tRPC 配置
├── constants/
│   ├── theme.ts                 # 主题常量
│   └── oauth.ts                 # OAuth 配置
├── hooks/
│   ├── use-colors.ts            # 主题颜色 Hook
│   ├── use-color-scheme.ts      # 深色模式 Hook
│   └── use-auth.ts              # 认证 Hook
├── assets/
│   └── images/
│       ├── icon.png             # 应用图标
│       ├── splash-icon.png      # 启动屏幕
│       └── favicon.png          # 网站图标
├── app.config.ts                # Expo 配置
├── tailwind.config.js           # Tailwind 配置
├── theme.config.js              # 主题配置
├── package.json                 # 项目依赖
└── README.md                    # 本文件
```

### 🎨 设计特点

- **现代化 UI** - 遵循 iOS Human Interface Guidelines
- **响应式设计** - 完美适配各种屏幕尺寸
- **深色模式支持** - 自动适配系统主题
- **流畅动画** - 使用 React Native Reanimated
- **触觉反馈** - 提供丰富的用户交互反馈

### 🔄 工作流程

```
1. 打开应用
   ↓
2. 点击"开始扫描"
   ↓
3. 选择拍照或从相册选择
   ↓
4. 进入预览屏幕
   ↓
5. 选择"识别文字"或"裁剪编辑"
   ↓
6. 编辑图像（可选）
   ↓
7. 进行 OCR 识别
   ↓
8. 查看、编辑、复制或分享结果
   ↓
9. 文档自动保存到库
```

### 🚀 部署说明

#### 上传到 Apple App Store

1. **准备工作**
   - 注册 Apple Developer 账户
   - 创建 App ID
   - 配置证书和配置文件

2. **构建应用**
   ```bash
   eas build --platform ios
   ```

3. **上传到 App Store**
   ```bash
   eas submit --platform ios
   ```

#### 上传到 Google Play

1. **准备工作**
   - 注册 Google Play Developer 账户
   - 创建应用
   - 配置签名密钥

2. **构建应用**
   ```bash
   eas build --platform android
   ```

3. **上传到 Play Store**
   ```bash
   eas submit --platform android
   ```

### 📝 许可证

MIT License - 详见 LICENSE 文件

### 🤝 贡献指南

欢迎提交 Issue 和 Pull Request！

### 📞 联系方式

- 📧 Email: dev@manus.app
- 🐛 Bug 报告: GitHub Issues
- 💡 功能建议: GitHub Discussions

### 🔮 未来计划

- [ ] 自动文档边界检测（AI 智能识别）
- [ ] PDF 多页合并导出
- [ ] 云同步和分享功能
- [ ] 离线识别支持
- [ ] 批量扫描功能
- [ ] 手写文字识别
- [ ] 表格识别和提取
- [ ] 条形码识别

---

## English Version

### 📱 App Overview

**OCR Text Scanner** is a professional mobile application that integrates advanced document scanning, image processing, and AI-powered text recognition. Users can quickly scan paper documents, photos, or any images containing text, and the app will automatically recognize and extract the text content.

### 🌟 Core Features

#### 1. **Smart Scanning**
- 📷 Real-time camera scanning
- 🖼️ Photo selection from gallery
- 🎯 Automatic document boundary detection
- ⚡ Fast processing and preview

#### 2. **Image Editing**
- 🎨 **6 Filter Effects**
  - Original colors
  - Black & white mode
  - Grayscale mode
  - Enhanced contrast
  - Warm tone
  - Cool tone
- 🔆 Brightness adjustment (0-100%)
- 🔄 Rotation (90°, 180°, 270°)
- 📐 **Corner Dragging** - Precise document boundary adjustment

#### 3. **AI Text Recognition**
- 🤖 AI-powered OCR recognition
- 🌍 Multi-language support
- ✏️ Editable recognition results
- 📊 Character count, line count, word count statistics

#### 4. **Document Management**
- 📚 Document Library - View all scanned documents
- 🔍 Search - Quick document lookup
- 📝 Document Details - View and manage scanned pages
- 🗑️ Delete - Remove unwanted documents

#### 5. **Text Operations**
- 📋 Copy to clipboard
- 📤 Share text content
- 💾 Export to file

### 🎯 Use Cases

- 📄 Scan contracts, invoices, receipts
- 📚 Digitize books and notes
- 🎓 Scan exam papers and teaching materials
- 💼 Office document management
- 📸 Extract text from photos

### 🚀 Quick Start

#### Web Preview
Open the link below to preview the app in your browser:
**https://8081-i4vvow2oolp6u7pnfz4xx-a1b1e440.sg1.manus.computer**

#### Local Development

```bash
# Clone repository
git clone https://github.com/123008c/ocr-text-scanner.git
cd ocr-text-scanner

# Install dependencies
pnpm install

# Start development server
pnpm dev

# Start Metro server (frontend only)
pnpm dev:metro

# Run on iOS simulator
pnpm ios

# Run on Android emulator
pnpm android

# Run in browser
pnpm dev
```

### 📋 System Requirements

- **iOS**: 13.0 or higher
- **Android**: 5.0 or higher
- **Web**: Modern browser (Chrome, Safari, Firefox)

### 🛠️ Tech Stack

| Technology | Version | Purpose |
|-----------|---------|---------|
| React Native | 0.81.5 | Cross-platform mobile development |
| Expo | 54.0 | Fast development and deployment |
| TypeScript | 5.9 | Type safety |
| NativeWind | 4.2 | Tailwind CSS support |
| Expo Router | 6.0 | Routing management |
| React Query | 5.90 | Data management |
| tRPC | 11.7 | Type-safe API |

### 📸 App Screenshots

#### Home Screen
![Home Screen](/screenshots/home-screen.png)
- Quick start button
- Recent documents list
- Document management shortcuts

#### Camera Screen
![Camera Screen](/screenshots/camera-screen.png)
- Real-time camera preview
- Take photo and gallery selection buttons
- Flashlight control

#### Preview Screen
![Preview Screen](/screenshots/preview-screen.png)
- Image preview
- Text recognition button
- Crop and edit options
- Direct save functionality

#### Edit Screen
![Edit Screen](/screenshots/edit-screen.png)
- 6 filter effects
- Brightness adjustment slider
- Rotation functionality
- Corner dragging adjustment

#### OCR Result Screen
![OCR Result](/screenshots/ocr-result-screen.png)
- Recognized text content
- Text statistics
- Copy, share, export functions
- Edit recognition results

#### Document Library Screen
![Document Library](/screenshots/library-screen.png)
- All scanned documents grid view
- Document search functionality
- Long-press to delete documents

### ⚙️ Configuration

#### app.config.ts
```typescript
const env = {
  appName: "OCR Text Scanner",
  appSlug: "ocr-text-scanner",
  logoUrl: "https://...", // S3 URL
  scheme: "manus20251230083651",
  iosBundleId: "space.manus.ocr.text.scanner.t20251230083651",
  androidPackage: "space.manus.ocr.text.scanner.t20251230083651",
};
```

#### Theme Configuration (theme.config.js)
```javascript
const themeColors = {
  primary: { light: '#0a7ea4', dark: '#0a7ea4' },
  background: { light: '#ffffff', dark: '#151718' },
  surface: { light: '#f5f5f5', dark: '#1e2022' },
  foreground: { light: '#11181C', dark: '#ECEDEE' },
  muted: { light: '#687076', dark: '#9BA1A6' },
  border: { light: '#E5E7EB', dark: '#334155' },
  success: { light: '#22C55E', dark: '#4ADE80' },
  warning: { light: '#F59E0B', dark: '#FBBF24' },
  error: { light: '#EF4444', dark: '#F87171' },
};
```

### 🔐 Permissions Required

#### iOS
- **Camera Permission** - For photo scanning
- **Photo Library Permission** - For selecting photos
- **Photo Library Access** - For saving scanned documents

#### Android
- `android.permission.CAMERA` - Camera access
- `android.permission.READ_EXTERNAL_STORAGE` - Read gallery
- `android.permission.WRITE_EXTERNAL_STORAGE` - Save files

### 📊 Project Structure

```
ocr-text-scanner/
├── app/                          # Expo Router application
│   ├── (tabs)/
│   │   ├── _layout.tsx          # Tab navigation layout
│   │   ├── index.tsx            # Home screen
│   │   └── settings.tsx         # Settings screen
│   ├── _layout.tsx              # Root router
│   ├── camera.tsx               # Camera screen
│   ├── preview.tsx              # Preview screen
│   ├── edit.tsx                 # Edit screen
│   ├── ocr-result.tsx           # OCR result screen
│   ├── library.tsx              # Document library screen
│   └── document.tsx             # Document detail screen
├── components/
│   ├── screen-container.tsx     # SafeArea container
│   ├── themed-view.tsx          # Themed view
│   └── ui/
│       └── icon-symbol.tsx      # Icon mapping
├── lib/
│   ├── image-processor.ts       # Image processing utilities
│   ├── scanner-storage.ts       # Local storage service
│   ├── ocr-api.ts               # OCR API client
│   ├── trpc.ts                  # tRPC client
│   └── utils.ts                 # Utility functions
├── types/
│   └── scanner.ts               # TypeScript type definitions
├── server/
│   ├── routers.ts               # tRPC routers
│   └── _core/
│       ├── index.ts             # Server entry point
│       ├── llm.ts               # LLM integration
│       └── trpc.ts              # tRPC configuration
├── constants/
│   ├── theme.ts                 # Theme constants
│   └── oauth.ts                 # OAuth configuration
├── hooks/
│   ├── use-colors.ts            # Theme colors hook
│   ├── use-color-scheme.ts      # Dark mode hook
│   └── use-auth.ts              # Authentication hook
├── assets/
│   └── images/
│       ├── icon.png             # App icon
│       ├── splash-icon.png      # Splash screen
│       └── favicon.png          # Website favicon
├── app.config.ts                # Expo configuration
├── tailwind.config.js           # Tailwind configuration
├── theme.config.js              # Theme configuration
├── package.json                 # Project dependencies
└── README.md                    # This file
```

### 🎨 Design Features

- **Modern UI** - Follows iOS Human Interface Guidelines
- **Responsive Design** - Perfect fit for various screen sizes
- **Dark Mode Support** - Automatically adapts to system theme
- **Smooth Animations** - Uses React Native Reanimated
- **Haptic Feedback** - Rich user interaction feedback

### 🔄 Workflow

```
1. Open app
   ↓
2. Click "Start Scanning"
   ↓
3. Choose take photo or select from gallery
   ↓
4. Enter preview screen
   ↓
5. Choose "Recognize Text" or "Crop & Edit"
   ↓
6. Edit image (optional)
   ↓
7. Perform OCR recognition
   ↓
8. View, edit, copy or share results
   ↓
9. Document automatically saved to library
```

### 🚀 Deployment Guide

#### Upload to Apple App Store

1. **Preparation**
   - Register Apple Developer account
   - Create App ID
   - Configure certificates and provisioning profiles

2. **Build App**
   ```bash
   eas build --platform ios
   ```

3. **Upload to App Store**
   ```bash
   eas submit --platform ios
   ```

#### Upload to Google Play

1. **Preparation**
   - Register Google Play Developer account
   - Create application
   - Configure signing key

2. **Build App**
   ```bash
   eas build --platform android
   ```

3. **Upload to Play Store**
   ```bash
   eas submit --platform android
   ```

### 📝 License

MIT License - See LICENSE file for details

### 🤝 Contributing

Welcome to submit Issues and Pull Requests!

### 📞 Contact

- 📧 Email: dev@manus.app
- 🐛 Bug Reports: GitHub Issues
- 💡 Feature Requests: GitHub Discussions

### 🔮 Future Plans

- [ ] Automatic document boundary detection (AI-powered)
- [ ] PDF multi-page merge and export
- [ ] Cloud sync and sharing functionality
- [ ] Offline recognition support
- [ ] Batch scanning functionality
- [ ] Handwriting text recognition
- [ ] Table recognition and extraction
- [ ] Barcode recognition

---

**Made with ❤️ by Manus Team**
