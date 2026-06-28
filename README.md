# 🎂 关于 XXX 的一切

> 一份特别的前端生日礼物 —— 数字纪念册网页项目。
>
> *有些故事值得被重新讲一遍。*

---

## ✨ 功能

| 页面 | 内容 |
|------|------|
| 🏠 **首页** | 星空背景 + 标题 + "开始冒险" 按钮 |
| 💫 **Chapter 1 · 初遇** | 互动问答 + 温柔旁白 |
| 📸 **回忆馆** | 照片墙 + Modal 查看 + 上一张/下一张 |
| 🌟 **未来愿望馆** | 可展开的愿望卡片 |
| 💌 **时光信件** | 信封翻开动画 + 手写信件 |
| 🎆 **结尾** | 烟花动画 + 逐字文字 + 再看一次按钮 |

### 视觉风格

- 温柔 · 极简 · 高级感
- 深蓝 & 米白 & 金色点缀
- Framer Motion 动画贯穿全站
- 响应式设计，手机 / 平板 / 桌面均可

---

## 🛠 技术栈

- **Next.js 15** — App Router
- **TypeScript** — 完整类型
- **Tailwind CSS 3** — 样式
- **Framer Motion 11** — 动画
- **Node.js** — 照片数据生成脚本
- **Canvas API** — 星空 & 烟花粒子系统

---

## 📁 项目结构

```
birthday-ai/
├── app/                        # Next.js App Router 页面
│   ├── layout.tsx              # 全局布局（星空背景 + 导航）
│   ├── page.tsx                # 🏠 首页
│   ├── globals.css             # 全局样式
│   ├── chapter1/page.tsx       # 💫 初遇
│   ├── memories/page.tsx       # 📸 回忆馆
│   ├── future/page.tsx         # 🌟 未来愿望馆
│   ├── letter/
│   │   ├── page.tsx            # 💌 信件服务端组件
│   │   └── LetterClient.tsx    # 💌 信件客户端组件
│   └── ending/page.tsx         # 🎆 结尾
├── components/                 # 可复用组件
│   ├── StarBackground.tsx      # 星空粒子动画
│   ├── PhotoModal.tsx          # 照片查看 Modal
│   ├── Fireworks.tsx           # 烟花粒子系统
│   ├── Envelope.tsx            # 信封翻开动画
│   ├── AnimatedText.tsx        # 逐字出现文字
│   └── Navigation.tsx          # 顶部导航栏
├── generated/                  # 自动生成的数据（请勿手动编辑）
│   ├── memories.json           # 回忆照片数据
│   └── letter.txt              # 生日信件内容
├── memories/                   # 放入你的照片到这里！
├── public/                     # 静态资源
│   ├── photos/                 # 照片（memories.json 引用）
│   ├── music/                  # 背景音乐（可选）
│   └── videos/                 # 视频（可选，结尾页显示）
├── scripts/
│   └── generateMemories.ts     # 照片扫描 + 数据生成脚本
├── openclaw/
│   └── workflow.yaml           # OpenClaw 自动化流水线
├── package.json
├── tsconfig.json
├── next.config.ts
├── tailwind.config.ts
├── postcss.config.js
└── .env.example
```

---

## 🚀 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 替换内容

所有需要自定义的内容：

| 内容 | 位置 | 说明 |
|------|------|------|
| 她的名字 | `.env` → `NEXT_PUBLIC_HER_NAME` | 替换所有页面的 "XXX" |
| 照片 | `memories/` 和 `public/photos/` | 放入照片文件 |
| 信件内容 | `generated/letter.txt` | 编辑生日信 |
| 背景音乐 | `public/music/bg.mp3` | 可选，需自行添加播放器 |
| 结尾视频 | `public/videos/final.mp4` | 可选，有则自动显示 |
| 愿望内容 | `app/future/page.tsx` | 编辑 `wishes` 数组 |

### 3. 生成回忆数据

```bash
npm run generate
```

脚本会做以下事情：

- 扫描 `memories/` 文件夹中的图片
- 如果配置了 `OPENAI_API_KEY` → 调用 GPT-4o 自动生成 title 和 caption
- 否则 → 使用默认占位文案
- 输出到 `generated/memories.json`

### 4. 本地开发

```bash
npm run dev
```

访问 http://localhost:3000

### 5. 构建

```bash
npm run build
```

---

## 🌐 部署到 Vercel

### 方式一：Vercel CLI（推荐）

```bash
# 安装 Vercel CLI
npm i -g vercel

# 登录
vercel login

# 部署
vercel --prod
```

### 方式二：Vercel Dashboard

1. 将项目推送到 GitHub
2. 访问 [vercel.com/new](https://vercel.com/new)
3. 导入你的 GitHub 仓库
4. 环境变量中设置：
   - `NEXT_PUBLIC_HER_NAME` → 她的名字
   - `OPENAI_API_KEY` → （可选）GPT-4o 密钥
5. 部署

### Vercel 配置说明

`next.config.ts` 中已设置 `output: "export"`，如果使用 Vercel 部署，建议移除该配置以使用 Vercel 的 Serverless 特性。如果是静态导出到其他平台，保留该配置。

---

## 📸 如何替换照片

```
1. 将照片放入 memories/ 文件夹
   └─ 支持的格式: .jpg .jpeg .png .webp .gif .heic

2. 执行:
   npm run generate

3. 同时将照片放入 public/photos/
   └─ 确保文件名与 memories.json 中的 image 字段一致

4. 重新构建:
   npm run build
```

> **💡 提示：** 可以将 `memories/` 和 `public/photos/` 通过符号链接或复制命令同步，
> 简化操作。或者修改 `scripts/generateMemories.ts` 中的扫描目录。

---

## 💌 如何修改信件

编辑 `generated/letter.txt`，换行符会被保留为段落。

**格式提示：**

- 用 `\n\n` 分隔段落
- 信件开头建议以 "亲爱的 XXX：" 或 "致 XXX：" 开头
- 信的末尾可留空签名行

---

## 🎵 如何替换背景音乐和视频

### 背景音乐

将音乐文件放入 `public/music/`，然后在任意页面添加 `<audio>` 标签。
例如，在 `app/layout.tsx` 中添加：

```tsx
<audio src="/music/bg.mp3" autoPlay loop muted />
```

> 注意：多数浏览器要求用户交互后才能播放音频，
> 建议添加一个播放/暂停按钮。

### 结尾视频

将 `final.mp4` 放入 `public/videos/`。
结尾页面会自动检测视频是否存在，如果存在则以半透明方式播放。

---

## ⚙️ 配置 OpenAI（可选）

如果希望 AI 根据照片文件名自动生成 title 和 caption：

1. 复制 `.env.example` 为 `.env`
2. 填入你的 OpenAI API Key：

```
OPENAI_API_KEY=sk-your-key-here
NEXT_PUBLIC_HER_NAME=小美
```

3. 执行 `npm run generate`

脚本会调用 GPT-4o，根据照片文件名生成贴切的回忆文案。

> 如果没有 API Key，脚本会使用统一的占位文案。

---

## 🎨 自定义样式

- **主色调：** 在 `tailwind.config.ts` 的 `colors` 中修改
- **字体：** 在 `tailwind.config.ts` 的 `fontFamily` 中修改
- **全局样式：** `app/globals.css`
- **动画参数：** 在各组件中修改 Framer Motion 的 `transition` 属性

---

## 🧩 扩展想法

- [ ] 添加背景音乐播放器（带播放/暂停）
- [ ] 添加页面过渡动画（使用 Next.js 的 layout animations）
- [ ] 添加倒计时组件（距离下次生日）
- [ ] 添加 Photo Grid 的 Masonry 布局
- [ ] 添加 dark mode 切换（已默认深色）
- [ ] 接入 Notion API / Google Photos 自动拉取照片

---

## 📝 License

MIT — 随意使用、修改、分享。

如果这份代码帮你制造了一份温暖的惊喜，我会很开心 ✨

---

*Made with ❤️ and lots of `npm install`*
