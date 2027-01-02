# Consting Xue · The Unknown. · 个人网站 V2.0

网站地址为 [xuezhicheng2006-maker.github.io](https://xuezhicheng2006-maker.github.io/)。网站使用 HTML、CSS 和原生 JavaScript，直接从本仓库根目录运行，无需安装项目依赖或构建。

## 第一次更新网站

1. 在 GitHub 打开这个仓库，点进 `content` 文件夹。按下表选择要改的文件，点右上角的铅笔。
2. 第一次可以只改一段引号里的文字。例如，真的开始读书时，在 `books.json` 把 `"planned"` 改为 `"reading"`。
3. 点 **Commit changes**，写一句改动说明，选择 **Create a new branch for this commit and start a pull request**，让本次改动留在新分支。
4. 点 **Propose changes** 和 **Create pull request**。在 **Files changed** 逐行检查新旧内容。需要继续改时，先从分支菜单选中刚才的新分支，再编辑。
5. 确认内容和预览都没问题后，才在 Pull Request 中合并到 `main`。如果网站已配置从该分支发布，GitHub Pages 会自动更新。可在 **Actions** 查看进度。

**这个仓库是公开的。** 分支和历史提交中的内容也可能被看到。请只上传可公开的文字或图片，私人草稿、联系方式和密钥不要放入仓库。

| 想更新的内容 | 打开这个文件 | 首页如何显示 |
| --- | --- | --- |
| 作品和开发过程 | [projects.json](content/projects.json) | 前两个作品 |
| 文章 | [articles.json](content/articles.json) | 按日期显示最新一篇 |
| 书籍和笔记 | [books.json](content/books.json) | 第一条记录 |
| 成长轨迹 | [journey.json](content/journey.json) | 在轨迹页按文件顺序显示 |

## 修改内容时的几个小规则

- 一份文件最外面是 `[ ]`。每一条记录放在 `{ }` 里。新增记录可以复制完整的一条，两条之间加一个英文逗号，最后一条后面不加逗号。
- 键名和文字用英文双引号。文字内部可以直接用中文引号“”。英文双引号需写成 `\"`，换行可用 `\n`。不要在 JSON 里加注释。
- `zh` 填中文，`en` 填英文。记录编号 `id` 用小写英文字母、数字和短横线，同一文件内不能重复。发布后保留原编号，以免旧链接失效。
- `null` 表示暂未提供，`[]` 表示空列表。日期用 `年-月-日`，月份和日期都用两位数字。
- 上传图片时，先切到正在编辑的分支，在 `assets` 里选 **Add file → Upload files**。文件名用英文小写，建议 WebP 或 JPG。保存后在数据中填入类似 `assets/book.webp` 的路径。注意大小写。

## 发布第一篇文章

[articles.json](content/articles.json) 起初只有 `[]`。将它替换为下面的结构，**先换成自己的文章、实际日期和阅读时间**。文件里所有文章都会公开显示。

```json
[
  {
    "id": "replace-with-your-slug",
    "original": "zh",
    "category": "personal",
    "date": "YYYY-MM-DD",
    "minutes": 3,
    "zh": {
      "title": "在这里填标题",
      "summary": "在这里填一两句摘要",
      "body": [
        "第一段正文",
        "## 小标题",
        "下一段正文"
      ]
    }
  }
]
```

- `minutes` 用整数，单位是分钟。每段正文单独写成一行字符串。以 `## ` 开头的段落会显示为小标题。正文按纯文本显示。
- `category` 可填 `ai`（人工智能）、`web3`（区块链与 Web3）、`computing`（去中心化算力）、`business`（商业与战略）或 `personal`（个人思考）。
- 只有中文时，保留 `"original": "zh"`，无需填英文。英文界面会提示读者正文是中文原文。英文原作则把 `original` 的值和下方的 `zh` 键都改成 `en`。
- 有真实译文时，在同一条记录里复制整个语言块，用逗号隔开，换成另一种语言的键和内容。保留原文语言标记。
- 文章链接形如 `article.html?id=replace-with-your-slug`。搜索会检查当前展示版本的标题、摘要和正文。筛选条件可以随网址分享。

## 更新作品、书房和时间轴

**作品**　复制 [projects.json](content/projects.json) 里的一条，修改编号、标题、状态和介绍。`motivation` 可从 `null` 改为 `{"zh":"创作动机","en":"Motivation"}`。`process` 是按段落排列的开发记录，例如 `[{"zh":"实际进展","en":"Progress"}]`。这些示例词请换成自己的内容。

`images` 至少保留一张图，第一张兼作封面，推荐宽高比 8∶5。每张图有文件路径 `src`、供屏幕阅读器使用的描述 `alt` 和图片说明 `caption`。当前两个项目各有一张新封面和一张原有概念插画，详情页会显示两张图及其说明。提供真实演示后将 `demo` 由 `null` 改成带双引号的完整 HTTPS 网址，按钮才会出现。

**书房**　`status` 可选 `planned`（准备阅读）、`reading`（在读）或 `finished`（已读）。`cover` 填图片路径或保留 `null` 使用文字封面。`date` 填真实阅读日期或 `null`。`review` 和 `notes` 分别沿用作品中创作动机和开发记录的格式。书名英文为界面译名。

**轨迹**　把新记录放在 [journey.json](content/journey.json) 开头。`type` 可选 `learning`、`project`、`reading` 或 `creative`。`date` 为 `null` 时显示“进行中”。有对应作品时，`project` 填该作品编号，没有对应作品时填 `null`。

## 预览和发布

- 在电脑上可用 VS Code 打开下载并解压后的分支文件夹，安装 Live Server 扩展，右键 `index.html` 选择 **Open with Live Server**。直接双击 HTML 可能会被浏览器阻止读取内容文件。
- 已安装 Python 3 时，也可以在项目根目录运行 `python3 -m http.server 3000`，访问 [本地首页](http://localhost:3000/)。Windows 可用 `py -m http.server 3000`。
- 预览时检查两种语言、深浅主题、窄屏菜单、图片与详情链接。若某一栏加载失败，优先检查对应 JSON 的逗号、括号、引号和日期。已合并的错误可在原 Pull Request 使用 **Revert** 创建回退请求，再检查和合并。
- 正式发布前，仓库所有者可在 **Settings → Pages** 核对发布源。如果采用分支发布，设置为 **Deploy from a branch → main → / (root)**。保留根目录中的 `.nojekyll` 和 `404.html`。若已使用其他发布流程，先核对原配置。
- 这个站点面向 GitHub 用户主页根域名。改域名时同步更新各 HTML 中的 canonical、社交分享地址和 `404.html` 的基准路径。只读取静态 HTML 的分享平台会使用详情页的通用分享卡片。

## 版面与资源

首页与自我介绍分别在 `index.html`、`about.html`。中文在正文中，英文在同一行的 `data-en` 属性里。默认深色，访客原先选择的浅色模式和语言偏好仍从浏览器本地读取。通用样式在 `css/site.css`，导航和语言切换在 `js/site.js`，内容展示逻辑在 `js/content.js`。

首页场景由 `css/sky.css` 和 `js/sky.js` 控制。横屏、竖屏分别使用 `horizon.webp` 和 `horizon-portrait.webp`，按屏幕比例加载一种。云层复用同一张纹理。视差仅用于支持悬停的精细指针设备。首页离开视口或页面隐藏时暂停动画，开启系统减少动态效果后使用静态构图。

行星纹理和两张作品新封面（`classroom.webp`、`layers.webp`）均为本次设计生成的原创素材。分享卡片使用首页渲染图。旧版 `world.webp` 保留在仓库，陆地轮廓源自 [Natural Earth](https://www.naturalearthdata.com/) 公共领域地图数据。

Montserrat 拉丁字符与 Noto Sans SC 界面中文子集来自 Fontsource，授权见 [Montserrat OFL](assets/fonts/montserrat-OFL.txt) 与 [Noto Sans SC OFL](assets/fonts/noto-sans-sc-OFL.txt)。新增文字缺少的字形由系统字体补足。图片、字体、图标和脚本都由本站提供，无需远程服务。
