# PromptHub — Git 驱动的跨端提示词管理台 (PWA)

专为「手机 + Windows + Codex / Gemini + 微信输入法」设计的零后端提示词编辑与管理中心。

- 零后端：所有数据就是仓库里的 `prompts/**/*.md`，frontmatter 存元信息，没有需要手工维护的索引文件
- 单请求首屏：Tailwind CSS 与图标已内联进 `index.html`，首屏只有 1 个请求（跨境链路上一次往返 3~6 秒，少一个请求就少几秒）
- 多端同步：手机 PWA 与 Windows 上的 Codex / Gemini 读同一份 Markdown
- 开源协议：MIT

**在线使用：<https://wsk0303212.github.io/prompthub/>**（手机浏览器打开后「添加到主屏幕」即可当 App 用）

## 功能一览

| 功能 | 说明 |
| --- | --- |
| 填空后复制 | 带 `{{变量}}` 的提示词点「复制正文」先弹输入框，填完直接得到成品；填过的值按条目记住 |
| 只读模式 | 公开仓库不填 Token 也能浏览，状态栏显示「只读 · 仓库名」 |
| 标签筛选 + 收藏 | 标签可点选筛选，星标收藏自动置顶 |
| 常用排序 | 右上角在「最近更新 / 最常用」之间切换，按复制次数排序 |
| 版本回滚 | 读 Git 提交记录，载入前先看逐行 diff（+/- 着色） |
| 常用语导出 | 一次性导出「短码 + 正文」清单，代替逐条粘贴进微信输入法 |
| 条件同步 | 带 ETag 的增量请求，未变更的文件命中 304 不消耗 API 额度 |

## 架构

一个仓库搞定全部：代码、提示词数据都在 `main`，GitHub Pages 直接从这个分支发布静态站点。

| 层 | 位置 | 说明 |
| --- | --- | --- |
| 前端外壳 | `index.html` + `manifest.json` + `sw.js` + `icon.svg` | 纯静态，无后端、无构建 |
| 数据 | `prompts/<folder>/*.md` | Markdown 即数据，frontmatter 存元信息，Git 即数据库 |
| 部署 | GitHub Pages（`main` 分支根目录） | 推送即上线，约 30 秒生效 |

页面不保存任何密钥；只有你想在手机上编辑时，才需要把 GitHub Token 存进本机浏览器。**没有 `index.json` 这类需要手工维护的索引文件**——列表每次由 Git Tree 现场扫描生成。

## 使用

### 1. 安装到手机
浏览器打开 <https://wsk0303212.github.io/prompthub/> → 分享菜单「添加到主屏幕」。

### 2. 连接仓库（只读免 Token）
右上角「仓库设置」→ Owner `wsk0303212`、Repo `prompthub`、Branch `main` →「保存配置并拉取仓库」。

仓库是公开的，**Token 留空即可只读浏览**，状态栏会显示「只读 · prompthub」。新建 / 编辑 / 删除才需要写权限。

### 3. 需要写入时再生成 Token
1. 打开 <https://github.com/settings/personal-access-tokens/new>（Token name 填 `prompthub-pwa`）
2. Expiration 选 **Custom** 填一年（默认只有 30 天）
3. Repository access → **Only select repositories** → 只勾 `prompthub`
4. Permissions → Repository permissions → **Contents** 设为 **Read and write**，其余留空
5. Generate token，复制 `github_pat_...`（只显示一次），粘回「仓库设置」

### 4. Windows 侧
```bash
git clone https://github.com/wsk0303212/prompthub.git
```
Codex / Gemini 可直接读取 `prompts/` 下的 `.md`。电脑端新增或修改 `.md` 并 push 后，手机端打开就能看到，也可以点「同步」或「重新扫描仓库」手动拉取。

## 提示词怎么组织

正文 Markdown + frontmatter 存元信息，新增一条就是新建一个文件：

```
prompts/
├── codex/      给 Codex 用的
├── gemini/     给 Gemini 用的
└── common/     跨平台通用
```

带 `{{变量}}` 的提示词，点「复制正文」会先弹输入框让你填值，填完直接得到成品并复制；常用填法会按条目记住，下次自动带出。

## 目录结构

```
index.html          单文件 PWA（列表 / 编辑 / 设置 / 样式 / 图标，全部内联）
prompts/<folder>/*.md   提示词正文 + frontmatter 元信息
manifest.json sw.js icon.svg    PWA 安装与离线所需
vendor/tailwind.css  Tailwind 3.4.17 预编译产物（源文件，build 时内联进 index.html）
vendor/icons.js      Lucide 精简版，只含用到的 18 个图标（4KB，替代 356KB 全量库）
vendor/pinyin-initials.js  20992 字拼音首字母表（21KB，首次用拼音搜索才加载）
scripts/build.mjs    把上面两个文件内联回 index.html
.nojekyll           让 Pages 跳过 Jekyll 处理
```

改了 `index.html` 里的 class 后，需要重新生成 CSS 并内联：

```bash
npx tailwindcss -c tailwind.config.js -i in.css -o vendor/tailwind.css --minify
node scripts/build.mjs
```

## 本地预览

直接双击 `index.html` 即可（Service Worker 在 `file://` 下不生效，属正常）。要完整测 PWA，在仓库根目录起个静态服务：

```bash
python -m http.server 8080
```

## 开源协议

[MIT](LICENSE)。提示词内容可自由取用、改写、二次分发，保留版权声明即可。
