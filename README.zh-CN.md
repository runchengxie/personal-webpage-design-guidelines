# 个人网页设计指南

[浏览指南](https://runchengxie.com/personal-webpage-design-guidelines/zh/) · [下载四套模板](https://runchengxie.com/personal-webpage-design-guidelines/downloads/all.zip)

[English](README.md) · [中文示例](example/zh-CN.html) · [英文示例](example/index.html) · [样式表](example/editorial.css)

头版先讲一件最值得读的事。读者看完标题和导语，应该知道研究发现了什么，依据有多少，哪些问题还答不了。这套风格供双语研究网站和个人主页按需采用。

![用虚构的图书馆座位数据演示头版](example/front-page.zh-CN.png)

下载仓库，直接用浏览器打开 `example/zh-CN.html` 或 `example/index.html`。示例可以离线阅读，无需构建，也不依赖 JavaScript。图书馆数据均为虚构。

## 先编稿，再排版

1. 选一篇头条。用读者会问的话写标题，导语第一句就回答。证据不足时，具体写清现有观察能说明什么。
2. 把最有解释力的图放在导语下面。标明时间、单位、样本量和比较对象。即使读者不展开明细，也能看到最重要的限制。
3. 给边栏安排明确的用途。可以放相关报道、时间线或短目录。如果只会重复头条，就删掉边栏。手机上先让读者看完问题、答案和依据，再显示边栏。
4. 让读者能查到原始记录。链接指向具体表格、原文页码或固定版本。把观察日期和复核日期分开写。模拟和虚构数据要在使用处标明。

例如，“周四更忙”没写清比较对象。改成“晚上八点，40 个座位里，周四坐了 34 人，周二坐了 28 人”，读者就知道差多少。只数了两晚，还看不出每周的规律。

## 按页面用途选择版式

| 页面 | 开篇 | 后续安排 |
| --- | --- | --- |
| 研究头版 | 一篇主稿配一张图，宽屏主栏约为边栏的两倍 | 用细线分隔目录，引向其他研究 |
| 专题长文 | 开头简答研究问题，正文栏宽度上限 45rem | 图表可以更宽，注释放在对应论断旁 |
| 个人主页 | 介绍姓名、研究方向和少量代表作 | 让人容易找到个人介绍、文章和联系方式 |
| 交互工具 | 当前状态和主要操作放在一起 | 控件靠近结果，必要时提高信息密度 |

大栏目之间用粗线，同一栏目里的条目用细线。需要一起操作的内容可以加边框。满屏文章看起来一样重要时，先决定哪篇值得当头条。

## 留白与阅读节奏

图注紧跟图表，栏与栏之间留得宽一些。换到下一个栏目时，再多留一段空白。宽屏上可以先试试左右各留 7.5%，栏间距取内容宽度的 4%。手机上优先改成单栏、收窄页边，保留正文字号。

## 字体和颜色

| 用途 | 浅色 | 深色 |
| --- | --- | --- |
| 纸张 | `#faf9f5` | `#1c1c1a` |
| 正文 | `#201f1c` | `#f2efe7` |
| 次要文字 | `#5c5a54` | `#bdbab2` |
| 强调 | `#992f1d` | `#ff9a7f` |
| 分隔线 | `#ccc9bf` | `#4a4a43` |

英文标题用 Georgia 或本机衬线字体，中文标题用直立宋体。导航和数据标签用无衬线字体。正文从约 17px 试起，中英文分别调整行高。检查系统替代字体下的实际换行。

朱红少量用于栏目名、链接或一处关键对比。金融图表的涨跌色按图例与读者偏好设置，保留正负号和数值。没有涨跌含义的指标用中性色。

## 主题切换按钮

研究网站每页都在语言链接旁放一个按钮，按「跟随系统 → 浅色 → 深色 → 跟随系统」循环切换。按钮显示当前选择。即使系统正在使用深色，也要让读者看得出自己选了「跟随系统」还是「深色」。键盘焦点要清晰，读屏提示说明下一步。切换时保留阅读位置和筛选条件。

首次打开跟随系统。手动选择后，换页、切换语言都沿用该选择。切回跟随系统时清除手动偏好。复用[主题脚本](example/theme.js)和[样式表](example/editorial.css)时，每个独立项目使用自己的存储键。在页头尽早加载脚本，避免首屏闪烁。根元素的 `data-theme-mode` 记录读者的选择，`data-theme` 表示图表和导出文件实际使用的配色。

验收时用回车和空格操作按钮，在三种模式下分别改变系统配色。浏览器禁止存储时，当页仍能切换。离线文件能否跨页记忆取决于浏览器。关闭脚本后隐藏按钮，由样式表跟随系统。

## 图表里的手绘排线

横条和竖柱参考 [Filing Atlas](https://runchengxie.com/quant-alternative-data/#zh) 的钢笔排线。从零起算，在数值范围内用 .ink-fill 填充，旁边标出数值。折线和散点按原始坐标绘制，缺测处断开，用线型或点形区分组别。表格对齐小数点，单位写进表头。

[图表集](https://runchengxie.com/personal-webpage-design-guidelines/zh/charts/) · [下载离线图表包](https://runchengxie.com/personal-webpage-design-guidelines/downloads/charts.zip)

七张 SVG 图和一份财务表均使用虚构数据。可切换明暗配色、预览手机布局，展开数据或下载单张 SVG。离线包解压后直接打开 zh.html。复用时先替换 [figures.ts](src/figures.ts) 中的数据，再核对[坐标和标注](src/components/Chart.astro)以及[图注](src/pages/%5B...lang%5D/charts.astro)，最后重新构建。

## 发布前怎么检查

- 在 320px、390px 和桌面宽度下检查标题、控件和页面横向溢出。宽表只在表格区域内横向滚动。
- 分别看浅色、深色和中英文。普通正文的对比度目标至少为 4.5:1。检查键盘焦点、缩放和减少动态效果设置。
- 关闭脚本后仍能读到主要发现。交互图表提供可见数值或表格，键盘也能查到相同信息。
- 打开来源链接，用同一份材料核对标题、图表、单位和分母。切换语言后，读者应留在对应文章。

## 参考页面

头版主次和配图以 [Filing Atlas](https://runchengxie.com/quant-alternative-data/#zh) 为首要参考。长文阅读和图表操作参考 [A Study in Small Caps](https://runchengxie.com/a-study-in-small-caps/) 及其[视觉设计说明](https://github.com/runchengxie/a-study-in-small-caps/blob/main/docs/visual-design.zh-CN.md)。身份展示与导航参考[个人主页](https://runchengxie.com/zh/)。排版和对比度可查 [USWDS 排版指南](https://designsystem.digital.gov/components/typography/) 和 [WCAG 对比度说明](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)。

## 构建指南站

指南站使用 Astro 和 TypeScript。下载包只含静态文件，解压后可以离线打开。个人主页包附带两篇示例文章，确保链接可用。

安装 Node.js 24、Python 3 和 unzip。运行 `npm ci` 和 `npm run dev` 预览。提交前依次运行 `npm run check`、`npm run build` 和 `npm test`。合并到 main 后，GitHub Actions 只发布 dist 目录。修改模板后，重启开发服务器以更新下载包。

目前只在 SVGO 下固定 css-select 和 css-what 版本。上游兼容修复版本后，先移除覆盖，再运行审计和 SVG 测试。
