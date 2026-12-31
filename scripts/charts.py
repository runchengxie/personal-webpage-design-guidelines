"""Bundle the rendered charts and their editable sources for offline use."""
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile
import re

root = Path(__file__).resolve().parents[1]
dist = root / "dist"
base = "/personal-webpage-design-guidelines/"
with ZipFile(dist / "downloads/charts.zip", "w", ZIP_DEFLATED) as archive:
    for file in ["charts.css", "editorial.css", "theme.js", "charts.js"]:
        archive.write(dist / "templates" / file, file)
    archive.write(dist / "mark.svg", "mark.svg")
    for lang, page, other in [("", "index.html", "zh.html"), ("zh/", "zh.html", "index.html")]:
        html = (dist / lang / "charts/index.html").read_text(encoding="utf-8")
        html = re.sub(r'<a class="download"[^>]*>.*?</a>', "", html)
        html = html.replace(base + "templates/", "").replace(base + "mark.svg", "mark.svg")
        html = html.replace(base + ("charts/" if lang else "zh/charts/"), other)
        html = html.replace(f'href="{base}{lang}"', 'href="#top"')
        if base in html or other not in html:
            raise ValueError("offline chart links changed")
        archive.writestr(page, html)
    for file in ["statistics.ts", "figures.ts", "components/Chart.astro", "components/Theme.astro", "pages/[...lang]/charts.astro"]:
        archive.write(root / "src" / file, "src/" + file)
    archive.writestr("README.txt", """Open index.html or zh.html offline. All data are fictional.
SVG downloads preserve the current theme. To reuse the charts in Astro, see src/.
Edit figures.ts and adjust scales, captions and labels in the Astro files together.
The offline HTML is pre-rendered. Editing the TypeScript alone does not rebuild it.

离线打开 zh.html 或 index.html。数据均为虚构。下载的 SVG 保留当前配色。
在 Astro 中复用时参考 src/。替换 figures.ts 的数据后同步调整坐标范围、标注和图注。
离线 HTML 已预先生成，修改 TypeScript 后需要重新构建。""")
