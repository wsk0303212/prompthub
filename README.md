# PromptHub — Git 驱动的跨端提示词管理台 (PWA)

专为「手机 + Windows + Codex / Gemini + 微信输入法」设计的零后端提示词编辑与管理中心。

## 5 分钟上线步骤

### 1. 创建 GitHub 私有仓库（存提示词数据）
1. 在 GitHub 新建一个 **Private（私有）** 仓库，例如 `my-prompts`。
2. 将本压缩包里的全部文件推送到该仓库的 `main` 分支：
   ```bash
   git init
   git add .
   git commit -m "init: prompthub pwa and starter prompts"
   git branch -M main
   git remote add origin https://github.com/<你的用户名>/my-prompts.git
   git push -u origin main
   ```

### 2. 部署前端 PWA（二选一，均免费）
- **方案 A（推荐，私有仓库也能免费托管）：Cloudflare Pages / Vercel**
  - 导入 `my-prompts` 仓库，Build command 留空，Output directory 填 `.`，部署完成后即获得专属 HTTPS 网址。
- **方案 B（GitHub Pages）**：
  - 将 `index.html`、`manifest.json`、`sw.js`、`icon.svg` 单独放到一个公开静态仓库开启 Pages（页面本身不含任何私有数据，数据通过下方 Token 从你的私有仓库拉取）。

### 3. 生成最小权限 GitHub Token (Fine-grained PAT)
1. 打开 GitHub → Settings → Developer settings → Personal access tokens → **Fine-grained tokens** → Generate new token。
2. Repository access 选择 **Only select repositories** → 选中 `my-prompts`。
3. Permissions → Repository permissions → **Contents** 设为 **Read and write**，其余全留空。
4. 复制生成的 `github_pat_...` Token。

### 4. 手机与 Windows 接入
1. 在手机浏览器打开部署好的 HTTPS 网址 → 点「添加到主屏幕」。
2. 点右上角「仓库设置」，填入 `Owner`、`Repo`、`main` 和刚才生成的 PAT，点「保存配置并拉取仓库」。
3. Windows 上执行 `git clone https://github.com/<你的用户名>/my-prompts.git`，Codex 可直接读取 `prompts/` 下的所有 `.md` 文件；若在电脑端新增了 `.md` 文件并 push，在手机端「仓库设置」点一下 **「扫描重建 index.json」** 即可同步。
