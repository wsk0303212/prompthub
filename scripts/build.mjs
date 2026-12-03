// 把 vendor/tailwind.css 与 vendor/icons.js 内联进 index.html 的标记区间，
// 让首屏只需 1 个请求（跨境链路上一次往返 3~6 秒，少一个请求就是少几秒）。
// 用法：node scripts/build.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const START = '<!-- INLINE_ASSETS_START -->';
const END = '<!-- INLINE_ASSETS_END -->';

const css = readFileSync(join(ROOT, 'vendor', 'tailwind.css'), 'utf8').trim();
const icons = readFileSync(join(ROOT, 'vendor', 'icons.js'), 'utf8').trim();

const file = join(ROOT, 'index.html');
const html = readFileSync(file, 'utf8');
const a = html.indexOf(START);
const b = html.indexOf(END);
if (a < 0 || b < 0) throw new Error('index.html 里找不到内联标记');

const block = [
  START,
  `  <style>${css}</style>`,
  `  <script>${icons}</script>`,
  `  ${END}`,
].join('\n');

writeFileSync(file, html.slice(0, a) + block + html.slice(b + END.length), 'utf8');
console.log('[build] 已内联 CSS %d KB + 图标 %d KB → index.html',
  Math.round(css.length / 1024), Math.round(icons.length / 1024));
