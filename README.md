# Zhengyan Lu 游戏作品集网站

纯静态网站（HTML + CSS + 原生 JS，无需构建），可以直接放到 GitHub Pages。

## 文件结构
- `index.html`：页面结构、样式和渲染脚本
- `data/games.js`：**所有内容都在这里**（个人简介、技能、链接、每个游戏）
- `assets/games/<游戏id>/`：每个游戏的图片

## 加一个新游戏
1. 新建 `assets/games/<新id>/`，放入 `cover.jpg`（建议 1280px 宽、16:10 左右）和其他截图。
2. 在 `data/games.js` 的 `games` 数组里复制一个已有对象，修改 `id`、标题、时间、角色、简介、贡献、链接、`accent`（主题色）。
3. 文字字段写成 `{ en: "...", zh: "..." }` 就会跟随右上角语言切换。
4. 数组顺序就是页面显示顺序。

## 本地预览
`python3 -m http.server` 然后打开 http://localhost:8000

## 发布到 GitHub Pages
建一个仓库（例如 `moonchaserlu.github.io`），把这个文件夹内容推上去，在仓库 Settings → Pages 选择 main 分支根目录即可。
