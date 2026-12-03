# PromptHub — Git 驱动的跨端提示词管理台 (PWA)

专为「手机 + Windows + Codex / Gemini + 微信输入法」设计的零后端提示词编辑与管理中心。

- 零后端：所有数据就是仓库里的 `prompts/**/*.md`，`index.json` 只存元信息
- 零构建：`index.html` 单文件跑起来，不需要 npm install
- 多端同步：手机 PWA 与 Windows 上的 Codex / Gemini 读同一份 Markdown
- 开源协议：MIT

## 当前部署状态（已完成）

| 用途 | 地址 | 可见性 |
| --- | --- | --- |
| 提示词数据 + 源码（主仓库） | https://github.com/wsk0303212/prompthub | Public · MIT |
| 前端外壳托管站点（PWA） | https://wsk0303212.github.io/prompthub-web/ | Public |

主仓库公开后，前端文件也已公开，站点托管只是把 `index.html` 等四个外壳文件镜像到 Pages 仓库，便于独立部署与缓存。

前端改完后同步上线：在仓库根目录执行

```powershell
pwsh -File .\scripts\deploy-web.ps1 -Message "feat: 你的改动"
```

脚本只推送 `index.html`、`manifest.json`、`sw.js`、`icon.svg` 四个外壳文件。

## 从零复现的步骤

### 1. 创建 GitHub 仓库（存提示词数据）
1. 在 GitHub 新建一个仓库（公开即可，本仓库不含隐私数据；若想放私有内容则建 Private），例如 `prompthub`。
2. 将本目录全部文件推送到该仓库的 `main` 分支：
   ```bash
   git init
   git add .
   git commit -m "init: prompthub pwa and starter prompts"
   git branch -M main
   git remote add origin https://github.com/<你的用户名>/prompthub.git
   git push -u origin main
   ```

### 2. 部署前端 PWA（二选一，均免费）
- **方案 A：Cloudflare Pages / Vercel**
  - 导入该仓库，Build command 留空，Output directory 填 `.`，部署完成后即获得专属 HTTPS 网址；仓库公开时会把 `prompts/` 一起发布，页面本身不直接展示它们。
- **方案 B（当前采用，GitHub Pages）**：
  - 只把 `index.html`、`manifest.json`、`sw.js`、`icon.svg` 复制到一个独立静态仓库（`prompthub-web`）并开启 Pages。私有仓库无法直接开 Pages（需 GitHub Pro），单独建外壳仓库是最省事的免费方案。

### 3. 生成最小权限 GitHub Token (Fine-grained PAT)
1. 打开 https://github.com/settings/personal-access-tokens/new （Token name 填 `prompthub-pwa`，Expiration 建议 90 天）。
2. Repository access 选择 **Only select repositories** → 只勾选 `prompthub`。
3. Permissions → Repository permissions → **Contents** 设为 **Read and write**，其余全留空（Metadata 会自动带上只读）。
4. 点 Generate token，复制 `github_pat_...`（只显示一次）。

### 4. 手机与 Windows 接入
1. 手机浏览器打开 https://wsk0303212.github.io/prompthub-web/ → 分享菜单「添加到主屏幕」。
2. 右上角「仓库设置」→ Owner `wsk0303212`、Repo `prompthub`、Branch `main`、粘贴 PAT → 「保存配置并拉取仓库」。
3. Windows 上 `git clone https://github.com/wsk0303212/prompthub.git`，Codex 可直接读取 `prompts/` 下的 `.md`；电脑端新增 `.md` 并 push 后，手机端「仓库设置」点 **「扫描重建 index.json」** 即可同步。

## 目录结构

```
index.html          单文件 PWA（列表 / 编辑 / 设置，全部内联）
index.json          提示词索引（id、标题、快捷键、标签、平台）
prompts/<folder>/*.md   提示词正文，frontmatter 存元信息
manifest.json sw.js icon.svg    PWA 安装与离线所需
scripts/deploy-web.ps1         把外壳同步到 Pages 托管仓库
```

## 开源协议

[MIT](LICENSE)。提示词内容可自由取用、改写、二次分发，保留版权声明即可。
