# PromptHub — Git 驱动的跨端提示词管理台 (PWA)

专为「手机 + Windows + Codex / Gemini + 微信输入法」设计的零后端提示词编辑与管理中心。

- 零后端：所有数据就是仓库里的 `prompts/**/*.md`，`index.json` 只存元信息
- 零构建：`index.html` 单文件跑起来，不需要 npm install
- 多端同步：手机 PWA 与 Windows 上的 Codex / Gemini 读同一份 Markdown
- 开源协议：MIT

**在线使用：<https://wsk0303212.github.io/prompthub/>**（手机浏览器打开后「添加到主屏幕」即可当 App 用）

## 架构

一个仓库搞定全部：代码、提示词数据都在 `main`，GitHub Pages 直接从这个分支发布静态站点。

| 层 | 位置 | 说明 |
| --- | --- | --- |
| 前端外壳 | `index.html` + `manifest.json` + `sw.js` + `icon.svg` | 纯静态，无后端、无构建 |
| 数据 | `prompts/<folder>/*.md` + `index.json` | Markdown 即数据，Git 即数据库 |
| 部署 | GitHub Pages（`main` 分支根目录） | 推送即上线，约 30 秒生效 |

页面本身不保存任何密钥，GitHub Token 只存在你自己浏览器的 `localStorage` 里。

## 使用

### 1. 安装到手机
浏览器打开 <https://wsk0303212.github.io/prompthub/> → 分享菜单「添加到主屏幕」。

### 2. 生成最小权限 Token（写入用）
1. 打开 <https://github.com/settings/personal-access-tokens/new>（Token name 填 `prompthub-pwa`，Expiration 建议 90 天）
2. Repository access → **Only select repositories** → 只勾 `prompthub`
3. Permissions → Repository permissions → **Contents** 设为 **Read and write**，其余留空
4. Generate token，复制 `github_pat_...`（只显示一次）

### 3. 连接仓库
右上角「仓库设置」→ Owner `wsk0303212`、Repo `prompthub`、Branch `main`、粘贴 Token →「保存配置并拉取仓库」。

不填 Token 也可以只读浏览（仓库已公开）；只有新建 / 编辑 / 删除提示词才需要写权限。

### 4. Windows 侧
```bash
git clone https://github.com/wsk0303212/prompthub.git
```
Codex / Gemini 可直接读取 `prompts/` 下的 `.md`。电脑端新增 `.md` 并 push 后，手机端「仓库设置」点 **「扫描重建 index.json」** 即可同步。

## 提示词怎么组织

正文 Markdown + frontmatter 存元信息，新增一条就是新建一个文件：

```
prompts/
├── codex/      给 Codex 用的
├── gemini/     给 Gemini 用的
└── common/     跨平台通用
```

`index.json` 记录 id、标题、快捷指令、标签、适用平台和更新时间，供列表和搜索使用；改动正文后建议点一次「扫描重建」保持一致。

## 目录结构

```
index.html          单文件 PWA（列表 / 编辑 / 设置，全部内联）
index.json          提示词索引（id、标题、快捷指令、标签、平台）
prompts/<folder>/*.md   提示词正文
manifest.json sw.js icon.svg    PWA 安装与离线所需
.nojekyll           让 Pages 跳过 Jekyll 处理
```

## 本地预览

直接双击 `index.html` 即可（Service Worker 在 `file://` 下不生效，属正常）。要完整测 PWA，在仓库根目录起个静态服务：

```bash
python -m http.server 8080
```

## 开源协议

[MIT](LICENSE)。提示词内容可自由取用、改写、二次分发，保留版权声明即可。
